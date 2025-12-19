import { useState } from "react";
import { format } from "date-fns";
import { Check, X, Eye, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/ui/star-rating";
import { ChannelBadge } from "@/components/ui/channel-badge";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface Review {
  id: string;
  guest_name: string;
  rating: number;
  review_text: string | null;
  channel: string;
  review_date: string;
  is_approved: boolean;
  properties?: {
    id: string;
    name: string;
    city: string | null;
    thumbnail_url: string | null;
  } | null;
}

interface ReviewsTableProps {
  reviews: Review[];
  onToggleApproval: (reviewId: string, isApproved: boolean) => void;
  isLoading?: boolean;
}

export function ReviewsTable({
  reviews,
  onToggleApproval,
  isLoading,
}: ReviewsTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const toggleRow = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  if (reviews.length === 0) {
    return (
      <div className="stat-card flex flex-col items-center justify-center py-12">
        <p className="text-lg font-medium text-muted-foreground">No reviews found</p>
        <p className="text-sm text-muted-foreground mt-1">
          Try adjusting your filters or sync reviews from Hostaway
        </p>
      </div>
    );
  }

  return (
    <div className="stat-card overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Property
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Guest
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Rating
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Channel
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Display on Website
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {reviews.map((review, index) => (
              <>
                <tr
                  key={review.id}
                  className={cn(
                    "hover:bg-muted/20 transition-colors",
                    "animate-fade-in"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {review.properties?.thumbnail_url && (
                        <img
                          src={review.properties.thumbnail_url}
                          alt={review.properties.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                      )}
                      <div>
                        <p className="font-medium text-sm">
                          {review.properties?.name || "Unknown Property"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {review.properties?.city}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-sm">{review.guest_name}</p>
                  </td>
                  <td className="px-4 py-3">
                    <StarRating rating={Number(review.rating)} size="sm" showValue />
                  </td>
                  <td className="px-4 py-3">
                    <ChannelBadge channel={review.channel} />
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(review.review_date), "MMM d, yyyy")}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center">
                      <Switch
                        checked={review.is_approved}
                        onCheckedChange={(checked) =>
                          onToggleApproval(review.id, checked)
                        }
                        disabled={isLoading}
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleRow(review.id)}
                      >
                        {expandedRows.has(review.id) ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </td>
                </tr>
                {expandedRows.has(review.id) && (
                  <tr className="bg-muted/10">
                    <td colSpan={7} className="px-4 py-4">
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Review:</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          "{review.review_text || "No review text"}"
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
