import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ReviewsTable } from "@/components/dashboard/ReviewsTable";
import { FilterBar } from "@/components/dashboard/FilterBar";
import { getReviews, getProperties, toggleReviewApproval } from "@/lib/api";
import { toast } from "sonner";

export default function Reviews() {
  const queryClient = useQueryClient();
  const [selectedProperty, setSelectedProperty] = useState("all");
  const [selectedChannel, setSelectedChannel] = useState("all");
  const [selectedRating, setSelectedRating] = useState("all");
  const [selectedApproval, setSelectedApproval] = useState("all");

  const { data: properties = [] } = useQuery({ queryKey: ["properties"], queryFn: getProperties });

  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews", selectedProperty, selectedChannel, selectedRating, selectedApproval],
    queryFn: () =>
      getReviews({
        propertyId: selectedProperty !== "all" ? selectedProperty : undefined,
        channel: selectedChannel !== "all" ? selectedChannel : undefined,
        minRating: selectedRating !== "all" ? parseInt(selectedRating) : undefined,
        isApproved:
          selectedApproval === "approved" ? true : selectedApproval === "pending" ? false : undefined,
      }),
  });

  const toggleApprovalMutation = useMutation({
    mutationFn: ({ reviewId, isApproved }: any) => toggleReviewApproval(reviewId, isApproved),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      toast.success("Review status updated");
    },
    onError: () => toast.error("Failed to update review status"),
  });

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Reviews</h1>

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
          onClearFilters={() => {
            setSelectedProperty("all");
            setSelectedChannel("all");
            setSelectedRating("all");
            setSelectedApproval("all");
          }}
        />

        <ReviewsTable
          reviews={reviews}
          onToggleApproval={(id: string, approved: boolean) => toggleApprovalMutation.mutate({ reviewId: id, isApproved: approved })}
        />
      </div>
    </main>
  );
}
