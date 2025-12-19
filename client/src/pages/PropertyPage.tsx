import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import {
  MapPin,
  Star,
  Wifi,
  Car,
  Utensils,
  Tv,
  Wind,
  ChevronLeft,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/ui/star-rating";
import { ChannelBadge } from "@/components/ui/channel-badge";
import { supabase } from "../integrations/supabase/client";

// Fetch property with approved reviews
async function getPropertyWithReviews(propertyId: string) {
  // Get property by hostaway_id
  const { data: property, error: propError } = await supabase
    .from("properties")
    .select("*")
    .eq("hostaway_id", propertyId)
    .maybeSingle();

  if (propError) throw propError;
  if (!property) return null;

  // Get approved reviews
  const { data: reviews, error: reviewsError } = await supabase
    .from("reviews")
    .select("*")
    .eq("property_id", property.id)
    .eq("is_approved", true)
    .order("review_date", { ascending: false });

  if (reviewsError) throw reviewsError;

  return { property, reviews: reviews || [] };
}

const amenities = [
  { icon: Wifi, label: "High-Speed WiFi" },
  { icon: Tv, label: "Smart TV" },
  { icon: Utensils, label: "Fully Equipped Kitchen" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Car, label: "Parking Available" },
];

export default function PropertyPage() {
  const { propertyId } = useParams<{ propertyId: string }>();

  const { data, isLoading } = useQuery({
    queryKey: ["property", propertyId],
    queryFn: () => getPropertyWithReviews(propertyId!),
    enabled: !!propertyId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!data?.property) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <p className="text-xl text-muted-foreground">Property not found</p>
        <Link to="/">
          <Button variant="outline">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    );
  }

  const { property, reviews } = data;
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((acc, r) => acc + Number(r.rating), 0) / reviews.length
      : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Image */}
      <div className="relative h-[300px] md:h-[400px] overflow-hidden">
        <img
          src={property.thumbnail_url || "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200"}
          alt={property.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
              {property.name}
            </h1>
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{property.address || property.city}</span>
              </div>
              {reviews.length > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="font-medium">{avgRating.toFixed(1)}</span>
                  <span className="text-sm">({reviews.length} reviews)</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section className="stat-card">
              <h2 className="text-2xl font-bold font-display mb-4">
                About This Property
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Experience luxury living in the heart of London. This beautifully
                designed apartment offers modern amenities, stunning views, and
                exceptional comfort. Perfect for business travelers and tourists
                alike, you'll find everything you need for a memorable stay.
              </p>
            </section>

            {/* Amenities */}
            <section className="stat-card">
              <h2 className="text-2xl font-bold font-display mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {amenities.map((amenity) => (
                  <div
                    key={amenity.label}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                  >
                    <amenity.icon className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Guest Reviews */}
            <section className="stat-card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold font-display">
                    Guest Reviews
                  </h2>
                  {reviews.length > 0 && (
                    <div className="flex items-center gap-2 mt-1">
                      <StarRating rating={avgRating} size="md" />
                      <span className="text-muted-foreground">
                        {avgRating.toFixed(1)} · {reviews.length} reviews
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {reviews.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Quote className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p>No reviews yet for this property.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {reviews.map((review, index) => (
                    <div
                      key={review.id}
                      className="border-b border-border last:border-0 pb-6 last:pb-0 animate-fade-in"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-semibold">
                              {review.guest_name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{review.guest_name}</p>
                            <p className="text-xs text-muted-foreground">
                              {format(new Date(review.review_date), "MMMM yyyy")}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <StarRating rating={Number(review.rating)} size="sm" />
                          <ChannelBadge channel={review.channel} />
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        "{review.review_text}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="stat-card sticky top-6">
              <h3 className="text-lg font-semibold font-display mb-4">
                Book Your Stay
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">From</span>
                  <span className="text-2xl font-bold font-display">
                    £150<span className="text-sm font-normal">/night</span>
                  </span>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Check Availability
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Minimum 2 nights · Flexible cancellation
                </p>
              </div>
            </div>

            {/* Rating Summary */}
            {reviews.length > 0 && (
              <div className="stat-card">
                <h3 className="text-lg font-semibold font-display mb-4">
                  Rating Summary
                </h3>
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold font-display text-primary">
                    {avgRating.toFixed(1)}
                  </div>
                  <StarRating
                    rating={avgRating}
                    size="lg"
                    className="justify-center mt-2"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Based on {reviews.length} reviews
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="font-display text-2xl font-bold mb-2">Flex Living</div>
          <p className="text-primary-foreground/70 text-sm">
            Premium serviced apartments across London
          </p>
        </div>
      </footer>
    </div>
  );
}
