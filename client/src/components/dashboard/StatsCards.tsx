import { Star, MessageSquare, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardsProps {
  totalReviews: number;
  avgRating: number;
  approvedCount: number;
  pendingCount: number;
}

export function StatsCards({
  totalReviews,
  avgRating,
  approvedCount,
  pendingCount,
}: StatsCardsProps) {
  const stats = [
    {
      title: "Total Reviews",
      value: totalReviews.toString(),
      icon: MessageSquare,
      trend: "+12% this month",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Average Rating",
      value: avgRating.toFixed(1),
      icon: Star,
      trend: "From 5.0 scale",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Approved",
      value: approvedCount.toString(),
      icon: CheckCircle2,
      trend: `${totalReviews > 0 ? Math.round((approvedCount / totalReviews) * 100) : 0}% of total`,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Pending Review",
      value: pendingCount.toString(),
      icon: Clock,
      trend: "Awaiting approval",
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <div
          key={stat.title}
          className="stat-card animate-slide-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight font-display">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.trend}</p>
            </div>
            <div className={cn("rounded-lg p-2.5", stat.bgColor)}>
              <stat.icon className={cn("h-5 w-5", stat.color)} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
