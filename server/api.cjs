// @ts-nocheck
/* eslint-disable */
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const mockReviews = [
  {
    id: "1",
    listingId: "101",
    listingName: "Luxury Studio in Shoreditch",
    guestName: "Sarah M.",
    rating: 5,
    reviewText: "Absolutely stunning apartment! The location in Shoreditch is perfect - walking distance to amazing restaurants and the tube. The apartment was spotlessly clean and had everything we needed. Will definitely be booking again!",
    channel: "airbnb",
    reviewDate: "2024-12-15T10:00:00Z",
    categories: { cleanliness: 5, communication: 5, location: 5, value: 5 }
  },
  {
    id: "2",
    listingId: "101",
    listingName: "Luxury Studio in Shoreditch",
    guestName: "James T.",
    rating: 4,
    reviewText: "Great location and well-equipped apartment. The only minor issue was some street noise at night, but overall a fantastic stay. The check-in process was seamless.",
    channel: "booking",
    reviewDate: "2024-12-10T14:30:00Z",
    categories: { cleanliness: 5, communication: 5, location: 4, value: 4 }
  },
  {
    id: "3",
    listingId: "102",
    listingName: "Cozy 1-Bed in Canary Wharf",
    guestName: "Michael R.",
    rating: 5,
    reviewText: "Perfect for business travel! Close to the financial district with excellent transport links. The apartment was modern, clean, and had a great view of the Thames. Highly recommend!",
    channel: "airbnb",
    reviewDate: "2024-12-08T09:15:00Z",
    categories: { cleanliness: 5, communication: 5, location: 5, value: 5 }
  },
  {
    id: "4",
    listingId: "102",
    listingName: "Cozy 1-Bed in Canary Wharf",
    guestName: "Emma L.",
    rating: 4,
    reviewText: "Nice apartment with lovely views. Very well maintained and the host was responsive. Would have loved a coffee machine but otherwise no complaints!",
    channel: "vrbo",
    reviewDate: "2024-12-05T16:45:00Z",
    categories: { cleanliness: 4, communication: 5, location: 5, value: 4 }
  },
  {
    id: "5",
    listingId: "103",
    listingName: "Spacious 2-Bed in Kensington",
    guestName: "David K.",
    rating: 5,
    reviewText: "Exceeded all expectations! This apartment is beautifully decorated with high-end finishes. Walking distance to Hyde Park and museums. Perfect for our family of four.",
    channel: "booking",
    reviewDate: "2024-12-01T11:20:00Z",
    categories: { cleanliness: 5, communication: 5, location: 5, value: 5 }
  },
  {
    id: "6",
    listingId: "103",
    listingName: "Spacious 2-Bed in Kensington",
    guestName: "Sophie W.",
    rating: 3,
    reviewText: "Good location but the apartment could use some updates. The heating wasn't working properly during our stay. The host did try to resolve the issue quickly though.",
    channel: "airbnb",
    reviewDate: "2024-11-28T08:00:00Z",
    categories: { cleanliness: 3, communication: 4, location: 5, value: 3 }
  },
  {
    id: "7",
    listingId: "104",
    listingName: "Modern Loft in King's Cross",
    guestName: "Thomas H.",
    rating: 5,
    reviewText: "Incredible industrial-chic loft! The high ceilings and exposed brick give it so much character. Right next to King's Cross station - couldn't ask for better transport links.",
    channel: "direct",
    reviewDate: "2024-11-25T13:30:00Z",
    categories: { cleanliness: 5, communication: 5, location: 5, value: 5 }
  },
  {
    id: "8",
    listingId: "104",
    listingName: "Modern Loft in King's Cross",
    guestName: "Anna P.",
    rating: 4,
    reviewText: "Stylish apartment with great amenities. The neighborhood has lots of restaurants and cafes. Small kitchen but worked for our needs. Would stay again!",
    channel: "airbnb",
    reviewDate: "2024-11-20T17:00:00Z",
    categories: { cleanliness: 4, communication: 5, location: 5, value: 4 }
  },
  {
    id: "9",
    listingId: "105",
    listingName: "Riverside Apartment in Greenwich",
    guestName: "Robert J.",
    rating: 5,
    reviewText: "What a gem! Waking up to river views was incredible. The apartment is spacious, modern, and has everything you need. Greenwich itself is a wonderful area to explore.",
    channel: "booking",
    reviewDate: "2024-11-15T10:45:00Z",
    categories: { cleanliness: 5, communication: 5, location: 5, value: 5 }
  },
  {
    id: "10",
    listingId: "105",
    listingName: "Riverside Apartment in Greenwich",
    guestName: "Lisa C.",
    rating: 4,
    reviewText: "Beautiful apartment with stunning views. Loved the balcony! A bit far from central London but the DLR is just around the corner. Great value for the space you get.",
    channel: "vrbo",
    reviewDate: "2024-11-10T14:15:00Z",
    categories: { cleanliness: 5, communication: 4, location: 4, value: 5 }
  },
  {
    id: "11",
    listingId: "101",
    listingName: "Luxury Studio in Shoreditch",
    guestName: "Chris B.",
    rating: 2,
    reviewText: "Disappointing stay. The wifi was very slow and there was a leak in the bathroom that wasn't fixed during our 3-night stay. Location was the only positive.",
    channel: "airbnb",
    reviewDate: "2024-11-05T09:00:00Z",
    categories: { cleanliness: 2, communication: 3, location: 5, value: 2 }
  },
  {
    id: "12",
    listingId: "106",
    listingName: "Penthouse Suite in Mayfair",
    guestName: "Victoria A.",
    rating: 5,
    reviewText: "Absolutely luxurious! This penthouse is stunning with incredible views of London. The furnishings are top quality and the service was impeccable. Worth every penny!",
    channel: "direct",
    reviewDate: "2024-11-01T16:30:00Z",
    categories: { cleanliness: 5, communication: 5, location: 5, value: 5 }
  },
  {
    id: "13",
    listingId: "106",
    listingName: "Penthouse Suite in Mayfair",
    guestName: "Marcus F.",
    rating: 5,
    reviewText: "The most beautiful apartment I've ever stayed in. Central location, amazing views, and every detail was considered. The host went above and beyond. Truly 5-star experience!",
    channel: "booking",
    reviewDate: "2024-10-28T12:00:00Z",
    categories: { cleanliness: 5, communication: 5, location: 5, value: 4 }
  },
  {
    id: "14",
    listingId: "107",
    listingName: "Garden Flat in Notting Hill",
    guestName: "Jennifer M.",
    rating: 4,
    reviewText: "Charming apartment with a lovely private garden. The Notting Hill area is beautiful with great cafes and the famous market nearby. Cozy and comfortable!",
    channel: "airbnb",
    reviewDate: "2024-10-25T11:30:00Z",
    categories: { cleanliness: 4, communication: 5, location: 5, value: 4 }
  },
  {
    id: "15",
    listingId: "107",
    listingName: "Garden Flat in Notting Hill",
    guestName: "Peter S.",
    rating: 3,
    reviewText: "Nice enough apartment but smaller than it looked in photos. The garden access was a plus. Could benefit from some updates to the bathroom fixtures.",
    channel: "vrbo",
    reviewDate: "2024-10-20T15:00:00Z",
    categories: { cleanliness: 3, communication: 4, location: 4, value: 3 }
  }
];

const mockProperties = [
  { id: "101", name: "Luxury Studio in Shoreditch", city: "London", address: "123 Shoreditch High St, London E1 6JE", thumbnail_url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400" },
  { id: "102", name: "Cozy 1-Bed in Canary Wharf", city: "London", address: "45 Canada Square, London E14 5AB", thumbnail_url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400" },
  { id: "103", name: "Spacious 2-Bed in Kensington", city: "London", address: "78 Kensington High St, London W8 4SG", thumbnail_url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400" },
  { id: "104", name: "Modern Loft in King's Cross", city: "London", address: "12 Granary Square, London N1C 4AA", thumbnail_url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400" },
  { id: "105", name: "Riverside Apartment in Greenwich", city: "London", address: "25 Creek Road, London SE8 3BT", thumbnail_url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400" },
  { id: "106", name: "Penthouse Suite in Mayfair", city: "London", address: "1 Park Lane, London W1K 7AA", thumbnail_url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400" },
  { id: "107", name: "Garden Flat in Notting Hill", city: "London", address: "56 Portobello Road, London W11 3DB", thumbnail_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400" }
];

function normalizeReviews(reviews) {
  return reviews.map(review => ({
    hostaway_review_id: review.id,
    listing_id: review.listingId,
    listing_name: review.listingName,
    guest_name: review.guestName,
    rating: review.rating,
    review_text: review.reviewText,
    channel: (review.channel || '').toLowerCase(),
    review_date: review.reviewDate,
    categories: review.categories || {}
  }));
}

function normalizeProperties(properties) {
  return properties.map(p => ({
    hostaway_id: p.id,
    name: p.name,
    city: p.city,
    address: p.address,
    thumbnail_url: p.thumbnail_url
  }));
}

app.get('/api/reviews/hostaway', (req, res) => {
  const endpoint = req.query.endpoint || 'reviews';

  if (endpoint === 'reviews') {
    const normalized = normalizeReviews(mockReviews);
    return res.json({ success: true, data: normalized, meta: { total: normalized.length, source: 'mock', normalized: true } });
  }

  if (endpoint === 'properties') {
    const normalized = normalizeProperties(mockProperties);
    return res.json({ success: true, data: normalized, meta: { total: normalized.length, source: 'mock', normalized: true } });
  }

  return res.status(400).json({ success: false, error: 'Invalid endpoint' });
});

const port = process.env.PORT || 8787;
app.listen(port, () => console.log(`Mock Hostaway API listening on http://localhost:${port}`));

// --- Google Places proxy endpoints (optional) ---
// Requires environment variable GOOGLE_API_KEY to be set on the machine running this server.
const GOOGLE_KEY = process.env.GOOGLE_API_KEY || '';

// Simple file-backed cache and mappings
const fs = require('fs');
const path = require('path');
const CACHE_FILE = path.resolve(__dirname, 'google_cache.json');
let CACHE = { findCache: {}, placeDetailsCache: {}, mappings: {} };

function loadCache() {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, 'utf8');
      CACHE = JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to load google cache', e);
  }
}

function saveCache() {
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(CACHE, null, 2), 'utf8');
  } catch (e) {
    console.error('Failed to write google cache', e);
  }
}

loadCache();

// TTL for cached find results and details (seconds)
const FIND_TTL = 60 * 60 * 24; // 24 hours
const DETAILS_TTL = 60 * 60 * 24 * 7; // 7 days

async function getFetch() {
  if (typeof fetch !== 'undefined') return fetch;
  try {
    // Try to require node-fetch if running on older Node
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const nf = require('node-fetch');
    return nf;
  } catch (e) {
    return null;
  }
}

app.get('/api/google/find', async (req, res) => {
  if (!GOOGLE_KEY) return res.status(501).json({ success: false, error: 'Google API key not configured on server (GOOGLE_API_KEY).' });
  const q = req.query.q || req.query.query;
  if (!q) return res.status(400).json({ success: false, error: 'Missing query parameter `q` or `query`.' });
  const key = q.toString().trim().toLowerCase();

  // Check cache
  const cached = CACHE.findCache && CACHE.findCache[key];
  const now = Math.floor(Date.now() / 1000);
  if (cached && cached.ts && now - cached.ts < FIND_TTL) {
    return res.json({ success: true, data: cached.data, meta: { total: cached.data.length, cached: true } });
  }

  const fetchFn = await getFetch();
  if (!fetchFn) return res.status(500).json({ success: false, error: 'No fetch available on server. Install node-fetch or use Node 18+.' });

  try {
    const url = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(q)}&inputtype=textquery&fields=place_id,name,formatted_address&key=${GOOGLE_KEY}`;
    const r = await fetchFn(url);
    const body = await r.json();
    if (!body.candidates || body.candidates.length === 0) {
      CACHE.findCache = CACHE.findCache || {};
      CACHE.findCache[key] = { ts: now, data: [] };
      saveCache();
      return res.json({ success: true, data: [], meta: { total: 0 } });
    }
    const candidates = body.candidates.map(c => ({ place_id: c.place_id, name: c.name, address: c.formatted_address }));
    CACHE.findCache = CACHE.findCache || {};
    CACHE.findCache[key] = { ts: now, data: candidates };
    saveCache();
    return res.json({ success: true, data: candidates, meta: { total: candidates.length } });
  } catch (err) {
    console.error('Google find error', err);
    return res.status(500).json({ success: false, error: 'Error fetching Google Places find' });
  }
});

app.get('/api/google/reviews', async (req, res) => {
  if (!GOOGLE_KEY) return res.status(501).json({ success: false, error: 'Google API key not configured on server (GOOGLE_API_KEY).' });
  const placeId = req.query.place_id || req.query.placeId;
  if (!placeId) return res.status(400).json({ success: false, error: 'Missing `place_id` parameter.' });

  const fetchFn = await getFetch();
  if (!fetchFn) return res.status(500).json({ success: false, error: 'No fetch available on server. Install node-fetch or use Node 18+.' });

  try {
    CACHE.placeDetailsCache = CACHE.placeDetailsCache || {};
    const cached = CACHE.placeDetailsCache[placeId];
    const now = Math.floor(Date.now() / 1000);
    if (cached && cached.ts && now - cached.ts < DETAILS_TTL) {
      return res.json({ success: true, data: cached.data, meta: { source: 'google', cached: true } });
    }

    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(placeId)}&fields=name,rating,user_ratings_total,reviews&key=${GOOGLE_KEY}`;
    const r = await fetchFn(url);
    const body = await r.json();
    if (!body.result) return res.status(500).json({ success: false, error: 'No result from Google Places' });

    // Normalize reviews
    const reviews = (body.result.reviews || []).map((rev) => ({
      author_name: rev.author_name,
      rating: rev.rating,
      text: rev.text,
      time: rev.time,
      relative_time_description: rev.relative_time_description,
      profile_photo_url: rev.profile_photo_url,
    }));

    const payload = { place: { name: body.result.name, rating: body.result.rating, user_ratings_total: body.result.user_ratings_total }, reviews };
    CACHE.placeDetailsCache[placeId] = { ts: Math.floor(Date.now() / 1000), data: payload };
    saveCache();

    return res.json({ success: true, data: payload, meta: { source: 'google' } });
  } catch (err) {
    console.error('Google reviews error', err);
    return res.status(500).json({ success: false, error: 'Error fetching Google Place details' });
  }
});

// Mappings endpoints: persist mapping between property id and google place id
app.get('/api/google/mappings', (req, res) => {
  CACHE.mappings = CACHE.mappings || {};
  const data = Object.entries(CACHE.mappings).map(([propertyId, place_id]) => ({ propertyId, place_id }));
  return res.json({ success: true, data, meta: { total: data.length } });
});

app.post('/api/google/mappings', (req, res) => {
  const { propertyId, place_id, placeName } = req.body || {};
  if (!propertyId || !place_id) return res.status(400).json({ success: false, error: 'Missing propertyId or place_id in body' });
  CACHE.mappings = CACHE.mappings || {};
  CACHE.mappings[propertyId] = place_id;
  // Optionally store placeName for convenience
  CACHE.placeDetailsCache = CACHE.placeDetailsCache || {};
  if (placeName) {
    CACHE.placeDetailsCache[place_id] = CACHE.placeDetailsCache[place_id] || {};
    CACHE.placeDetailsCache[place_id].data = CACHE.placeDetailsCache[place_id].data || { place: { name: placeName }, reviews: [] };
    CACHE.placeDetailsCache[place_id].ts = Math.floor(Date.now() / 1000);
  }
  saveCache();
  return res.json({ success: true, data: { propertyId, place_id } });
});
