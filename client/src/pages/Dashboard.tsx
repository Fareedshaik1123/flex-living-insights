import { useState, useEffect, useMemo, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import HeaderContext from "@/lib/headerContext";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { RatingDistributionChart } from "@/components/dashboard/RatingDistributionChart";
import { ChannelBreakdownChart } from "@/components/dashboard/ChannelBreakdownChart";
import { PropertyPerformanceTable } from "@/components/dashboard/PropertyPerformanceTable";
import { ReviewsTable } from "@/components/dashboard/ReviewsTable";
import { FilterBar } from "@/components/dashboard/FilterBar";
import {
  getReviews,
  getProperties,
  getReviewStats,
  syncReviewsFromHostaway,
  toggleReviewApproval,
} from "@/lib/api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Dashboard() {
  const queryClient = useQueryClient();
  const [lastSynced, setLastSynced] = useState<Date | undefined>();

  // Filters
  const [selectedProperty, setSelectedProperty] = useState("all");
  const [selectedChannel, setSelectedChannel] = useState("all");
  const [selectedRating, setSelectedRating] = useState("all");
  const [selectedApproval, setSelectedApproval] = useState("all");

  // Queries
  const { data: reviews = [], isLoading: reviewsLoading } = useQuery({
    queryKey: ["reviews", selectedProperty, selectedChannel, selectedRating, selectedApproval],
    queryFn: () =>
      getReviews({
        propertyId: selectedProperty !== "all" ? selectedProperty : undefined,
        channel: selectedChannel !== "all" ? selectedChannel : undefined,
        minRating: selectedRating !== "all" ? parseInt(selectedRating) : undefined,
        isApproved:
          selectedApproval === "approved"
            ? true
            : selectedApproval === "pending"
            ? false
            : undefined,
      }),
  });

  const { data: properties = [] } = useQuery({
    queryKey: ["properties"],
    queryFn: getProperties,
  });

  const { data: stats } = useQuery({
    queryKey: ["reviewStats"],
    queryFn: getReviewStats,
  });

  // Sync mutation
  const syncMutation = useMutation({
    mutationFn: syncReviewsFromHostaway,
    onSuccess: (data) => {
      toast.success(`Synced ${data.synced} reviews from Hostaway`);
      setLastSynced(new Date());
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      queryClient.invalidateQueries({ queryKey: ["reviewStats"] });
    },
    onError: (error) => {
      toast.error("Failed to sync reviews");
      console.error(error);
    },
  });

  // Toggle approval mutation
  const toggleApprovalMutation = useMutation({
    mutationFn: ({ reviewId, isApproved }: { reviewId: string; isApproved: boolean }) =>
      toggleReviewApproval(reviewId, isApproved),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      queryClient.invalidateQueries({ queryKey: ["reviewStats"] });
      toast.success("Review status updated");
    },
    onError: () => {
      toast.error("Failed to update review status");
    },
  });

  // Auto-sync on first load if no reviews
  useEffect(() => {
    if (reviews.length === 0 && !reviewsLoading && !syncMutation.isPending) {
      syncMutation.mutate();
    }
  }, [reviews.length, reviewsLoading]);

  // Calculate property performance stats
  const propertyStats = useMemo(() => {
    const statsMap = new Map<
      string,
      { totalReviews: number; totalRating: number; approvedCount: number }
    >();

    reviews.forEach((review: any) => {
      if (!review.property_id) return;
      const current = statsMap.get(review.property_id) || {
        totalReviews: 0,
        totalRating: 0,
        approvedCount: 0,
      };
      statsMap.set(review.property_id, {
        totalReviews: current.totalReviews + 1,
        totalRating: current.totalRating + Number(review.rating),
        approvedCount: current.approvedCount + (review.is_approved ? 1 : 0),
      });
    });

    return properties.map((property: any) => {
      const propStats = statsMap.get(property.id) || {
        totalReviews: 0,
        totalRating: 0,
        approvedCount: 0,
      };
      return {
        id: property.id,
        name: property.name,
        city: property.city,
        thumbnail_url: property.thumbnail_url,
        totalReviews: propStats.totalReviews,
        avgRating:
          propStats.totalReviews > 0
            ? Math.round((propStats.totalRating / propStats.totalReviews) * 10) / 10
            : 0,
        approvedCount: propStats.approvedCount,
      };
    });
  }, [reviews, properties]);

  const clearFilters = () => {
    setSelectedProperty("all");
    setSelectedChannel("all");
    setSelectedRating("all");
    setSelectedApproval("all");
  };

  const { setHeader } = useContext(HeaderContext);

  useEffect(() => {
    setHeader({
      onSync: () => syncMutation.mutate(),
      isSyncing: syncMutation.isPending,
      lastSynced,
    });
    return () => setHeader({});
  }, [syncMutation.isPending, lastSynced]);

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 space-y-6">
        {/* Stats Cards */}
        <StatsCards
          totalReviews={stats?.totalReviews || 0}
          avgRating={stats?.avgRating || 0}
          approvedCount={stats?.approvedCount || 0}
          pendingCount={stats?.pendingCount || 0}
        />

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RatingDistributionChart
            distribution={stats?.ratingDistribution || {}}
          />
          <ChannelBreakdownChart breakdown={stats?.channelBreakdown || {}} />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="reviews" className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="reviews">All Reviews</TabsTrigger>
            <TabsTrigger value="properties">Property Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="reviews" className="space-y-6">
            <FilterBar
              properties={properties}
              selectedProperty={selectedProperty}
              selectedChannel={selectedChannel}
              selectedRating={selectedRating}
              selectedApproval={selectedApproval}
              onPropertyChange={setSelectedProperty}
              onChannelChange={setSelectedChannel}
              onRatingChange={setSelectedRating}
              onApprovalChange={setSelectedApproval}
              onClearFilters={clearFilters}
            />

            <ReviewsTable
              reviews={reviews}
              onToggleApproval={(reviewId, isApproved) =>
                toggleApprovalMutation.mutate({ reviewId, isApproved })
              }
              isLoading={toggleApprovalMutation.isPending}
            />
          </TabsContent>

          <TabsContent value="properties">
            <PropertyPerformanceTable properties={propertyStats} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
