import { supabase } from "../integrations/supabase/client";

export interface Review {
  id: string;
  property_id: string | null;
  hostaway_review_id: string | null;
  guest_name: string;
  rating: number;
  review_text: string | null;
  channel: string;
  review_date: string;
  is_approved: boolean;
  response_text: string | null;
  categories: Record<string, number> | null;
  created_at: string;
  updated_at: string;
}

export interface Property {
  id: string;
  hostaway_id: string | null;
  name: string;
  address: string | null;
  city: string | null;
  thumbnail_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface NormalizedReview {
  hostaway_review_id: string;
  listing_id: string;
  listing_name: string;
  guest_name: string;
  rating: number;
  review_text: string;
  channel: string;
  review_date: string;
  categories: Record<string, number>;
}

export interface NormalizedProperty {
  hostaway_id: string;
  name: string;
  city: string;
  address: string;
  thumbnail_url: string;
}

// Fetch reviews from Hostaway API (via edge function)
const HOSTAWAY_MOCK_BASE = import.meta.env.VITE_HOSTAWAY_MOCK_URL || 'http://localhost:8787/api/reviews/hostaway';

function hostawayUrlFor(endpoint: 'reviews' | 'properties') {
  if (import.meta.env.VITE_SUPABASE_URL) {
    return `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/hostaway-reviews?endpoint=${endpoint}`;
  }

  return `${HOSTAWAY_MOCK_BASE}?endpoint=${endpoint}`;
}

export async function fetchHostawayReviews(): Promise<NormalizedReview[]> {
  const url = hostawayUrlFor('reviews');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) {
    headers['Authorization'] = `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`;
  }

  const res = await fetch(url, { headers });
  const result = await res.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to fetch reviews');
  }

  return result.data as NormalizedReview[];
}

// Fetch properties from Hostaway API (via edge function)
export async function fetchHostawayProperties(): Promise<NormalizedProperty[]> {
  const url = hostawayUrlFor('properties');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) {
    headers['Authorization'] = `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`;
  }

  const res = await fetch(url, { headers });
  const result = await res.json();

  if (!result.success) {
    throw new Error(result.error || 'Failed to fetch properties');
  }

  return result.data as NormalizedProperty[];
}

const isUsingSupabase = Boolean(import.meta.env.VITE_SUPABASE_URL);

// Local cache + approvals for running without Supabase
let _cachedHostawayReviews: NormalizedReview[] | null = null;
let _cachedHostawayProperties: NormalizedProperty[] | null = null;

function getLocalApprovals(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem('flex_local_approvals') || '{}');
  } catch {
    return {};
  }
}

function setLocalApprovals(obj: Record<string, boolean>) {
  try {
    localStorage.setItem('flex_local_approvals', JSON.stringify(obj));
  } catch {
    // ignore
  }
}


// Sync reviews from Hostaway to database
export async function syncReviewsFromHostaway() {
  // First sync properties
  const hostawayProperties = await fetchHostawayProperties();
  
  if (isUsingSupabase) {
    for (const prop of hostawayProperties) {
      const { error } = await supabase
        .from('properties')
        .upsert({
          hostaway_id: prop.hostaway_id,
          name: prop.name,
          city: prop.city,
          address: prop.address,
          thumbnail_url: prop.thumbnail_url,
        }, { onConflict: 'hostaway_id' });

      if (error) console.error('Error syncing property:', error);
    }
  }

  // Fetch reviews from Hostaway (or local mock)
  const hostawayReviews = await fetchHostawayReviews();

  if (isUsingSupabase) {
    // Get properties to map listing_id to property_id
    const { data: properties } = await supabase
      .from('properties')
      .select('id, hostaway_id');

    const propertyMap = new Map(
      properties?.map((p: any) => [p.hostaway_id, p.id]) || []
    );

    // Sync reviews
    for (const review of hostawayReviews) {
      const property_id = propertyMap.get(review.listing_id) || null;
      
      const { error } = await supabase
        .from('reviews')
        .upsert({
          hostaway_review_id: review.hostaway_review_id,
          property_id,
          guest_name: review.guest_name,
          rating: review.rating,
          review_text: review.review_text,
          channel: review.channel,
          review_date: review.review_date,
          categories: review.categories,
        }, { onConflict: 'hostaway_review_id' });
      
      if (error) console.error('Error syncing review:', error);
    }
  }

  return { synced: hostawayReviews.length };
}

// Get all reviews from database
export async function getReviews(filters?: {
  propertyId?: string;
  channel?: string;
  minRating?: number;
  maxRating?: number;
  isApproved?: boolean;
  startDate?: string;
  endDate?: string;
}) {
  if (!isUsingSupabase) {
    // Use mock Hostaway data and local approval store
    if (!_cachedHostawayReviews) {
      _cachedHostawayReviews = await fetchHostawayReviews();
    }
    if (!_cachedHostawayProperties) {
      _cachedHostawayProperties = await fetchHostawayProperties();
    }

    const propMap = new Map(_cachedHostawayProperties.map((p) => [p.hostaway_id, p]));
    const approvals = getLocalApprovals();

    let reviews = _cachedHostawayReviews.map((r) => ({
      id: r.hostaway_review_id,
      property_id: r.listing_id,
      hostaway_review_id: r.hostaway_review_id,
      guest_name: r.guest_name,
      rating: r.rating,
      review_text: r.review_text,
      channel: r.channel,
      review_date: r.review_date,
      is_approved: Boolean(approvals[r.hostaway_review_id]),
      response_text: null,
      categories: r.categories,
      created_at: new Date(r.review_date).toISOString(),
      updated_at: new Date(r.review_date).toISOString(),
      properties: propMap.get(r.listing_id)
        ? {
            id: propMap.get(r.listing_id)!.hostaway_id,
            name: propMap.get(r.listing_id)!.name,
            city: propMap.get(r.listing_id)!.city,
            thumbnail_url: propMap.get(r.listing_id)!.thumbnail_url,
          }
        : null,
    } as any));

    // Apply filters
    if (filters?.propertyId) {
      reviews = reviews.filter((rv) => rv.property_id === filters.propertyId);
    }
    if (filters?.channel) {
      reviews = reviews.filter((rv) => rv.channel === filters.channel);
    }
    if (filters?.minRating !== undefined) {
      reviews = reviews.filter((rv) => Number(rv.rating) >= filters.minRating!);
    }
    if (filters?.maxRating !== undefined) {
      reviews = reviews.filter((rv) => Number(rv.rating) <= filters.maxRating!);
    }
    if (filters?.isApproved !== undefined) {
      reviews = reviews.filter((rv) => rv.is_approved === filters.isApproved);
    }
    if (filters?.startDate) {
      reviews = reviews.filter((rv) => new Date(rv.review_date) >= new Date(filters.startDate!));
    }
    if (filters?.endDate) {
      reviews = reviews.filter((rv) => new Date(rv.review_date) <= new Date(filters.endDate!));
    }

    // Sort by review_date desc
    reviews.sort((a, b) => +new Date(b.review_date) - +new Date(a.review_date));

    return reviews;
  }

  let query = supabase
    .from('reviews')
    .select(`
      *,
      properties (
        id,
        name,
        city,
        thumbnail_url
      )
    `)
    .order('review_date', { ascending: false });

  if (filters?.propertyId) {
    query = query.eq('property_id', filters.propertyId);
  }
  if (filters?.channel) {
    query = query.eq('channel', filters.channel);
  }
  if (filters?.minRating !== undefined) {
    query = query.gte('rating', filters.minRating);
  }
  if (filters?.maxRating !== undefined) {
    query = query.lte('rating', filters.maxRating);
  }
  if (filters?.isApproved !== undefined) {
    query = query.eq('is_approved', filters.isApproved);
  }
  if (filters?.startDate) {
    query = query.gte('review_date', filters.startDate);
  }
  if (filters?.endDate) {
    query = query.lte('review_date', filters.endDate);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }

  return data;
}

// Get all properties
export async function getProperties() {
  if (!isUsingSupabase) {
    if (!_cachedHostawayProperties) {
      _cachedHostawayProperties = await fetchHostawayProperties();
    }

    return _cachedHostawayProperties.map((p) => ({
      id: p.hostaway_id,
      hostaway_id: p.hostaway_id,
      name: p.name,
      address: p.address,
      city: p.city,
      thumbnail_url: p.thumbnail_url,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as any));
  }

  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('name');

  if (error) {
    console.error('Error fetching properties:', error);
    throw error;
  }

  return data;
}

// Toggle review approval
export async function toggleReviewApproval(reviewId: string, isApproved: boolean) {
  if (!isUsingSupabase) {
    const approvals = getLocalApprovals();
    approvals[reviewId] = isApproved;
    setLocalApprovals(approvals);

    return { id: reviewId, is_approved: isApproved } as any;
  }

  const { data, error } = await supabase
    .from('reviews')
    .update({ is_approved: isApproved })
    .eq('id', reviewId)
    .select()
    .single();

  if (error) {
    console.error('Error updating review:', error);
    throw error;
  }

  return data;
}

// Get approved reviews for public display
export async function getApprovedReviews(propertyId?: string) {
  if (!isUsingSupabase) {
    return getReviews({ propertyId, isApproved: true });
  }

  let query = supabase
    .from('reviews')
    .select(`
      *,
      properties (
        id,
        name,
        city,
        thumbnail_url
      )
    `)
    .eq('is_approved', true)
    .order('review_date', { ascending: false });

  if (propertyId) {
    query = query.eq('property_id', propertyId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching approved reviews:', error);
    throw error;
  }

  return data;
}

// Get review statistics
export async function getReviewStats() {
  if (!isUsingSupabase) {
    const reviews = await getReviews();
    const totalReviews = reviews?.length || 0;
    const avgRating = (reviews?.reduce((acc: number, r: any) => acc + Number(r.rating), 0) / totalReviews) || 0;
    const approvedCount = reviews?.filter((r: any) => r.is_approved).length || 0;

    const channelBreakdown = reviews?.reduce((acc: Record<string, number>, r: any) => {
      acc[r.channel] = (acc[r.channel] || 0) + 1;
      return acc;
    }, {}) || {};

    const ratingDistribution = reviews?.reduce((acc: Record<number, number>, r: any) => {
      const rating = Math.floor(Number(r.rating));
      acc[rating] = (acc[rating] || 0) + 1;
      return acc;
    }, {}) || {};

    return {
      totalReviews,
      avgRating: Math.round(avgRating * 10) / 10,
      approvedCount,
      pendingCount: totalReviews - approvedCount,
      channelBreakdown,
      ratingDistribution,
    };
  }

  const { data: reviews, error } = await supabase
    .from('reviews')
    .select('rating, channel, is_approved, property_id, review_date');

  if (error) {
    console.error('Error fetching review stats:', error);
    throw error;
  }

  const totalReviews = reviews?.length || 0;
  const avgRating = reviews?.reduce((acc, r) => acc + Number(r.rating), 0) / totalReviews || 0;
  const approvedCount = reviews?.filter(r => r.is_approved).length || 0;

  const channelBreakdown = reviews?.reduce((acc, r) => {
    acc[r.channel] = (acc[r.channel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  const ratingDistribution = reviews?.reduce((acc, r) => {
    const rating = Math.floor(Number(r.rating));
    acc[rating] = (acc[rating] || 0) + 1;
    return acc;
  }, {} as Record<number, number>) || {};

  return {
    totalReviews,
    avgRating: Math.round(avgRating * 10) / 10,
    approvedCount,
    pendingCount: totalReviews - approvedCount,
    channelBreakdown,
    ratingDistribution,
  };
}
