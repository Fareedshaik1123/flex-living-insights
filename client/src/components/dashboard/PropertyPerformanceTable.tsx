import { StarRating } from "@/components/ui/star-rating";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyStats {
  id: string;
  name: string;
  city: string | null;
  thumbnail_url: string | null;
  totalReviews: number;
  avgRating: number;
  approvedCount: number;
}

interface PropertyPerformanceTableProps {
  properties: PropertyStats[];
}

export function PropertyPerformanceTable({
  properties,
}: PropertyPerformanceTableProps) {
  const sortedProperties = [...properties].sort((a, b) => b.avgRating - a.avgRating);

  const getTrendIcon = (rating: number) => {
    if (rating >= 4.5) return <TrendingUp className="h-4 w-4 text-success" />;
    if (rating >= 3.5) return <Minus className="h-4 w-4 text-warning" />;
    return <TrendingDown className="h-4 w-4 text-destructive" />;
  };

  if (properties.length === 0) {
    return (
      <div className="stat-card flex items-center justify-center py-8">
        <p className="text-muted-foreground">No property data available</p>
      </div>
    );
  }

  return (
    <div className="stat-card overflow-hidden p-0">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold font-display">Property Performance</h3>
        <p className="text-sm text-muted-foreground">
          Ranked by average rating
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Rank
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Property
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Rating
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Reviews
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Approved
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Trend
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedProperties.map((property, index) => (
              <tr
                key={property.id}
                className="hover:bg-muted/20 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold",
                      index === 0 && "bg-accent text-accent-foreground",
                      index === 1 && "bg-muted text-muted-foreground",
                      index === 2 && "bg-secondary text-secondary-foreground",
                      index > 2 && "text-muted-foreground"
                    )}
                  >
                    {index + 1}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {property.thumbnail_url && (
                      <img
                        src={property.thumbnail_url}
                        alt={property.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium text-sm">{property.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {property.city}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <StarRating
                    rating={property.avgRating}
                    size="sm"
                    showValue
                  />
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-medium">
                    {property.totalReviews}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-muted-foreground">
                    {property.approvedCount} / {property.totalReviews}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {getTrendIcon(property.avgRating)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
