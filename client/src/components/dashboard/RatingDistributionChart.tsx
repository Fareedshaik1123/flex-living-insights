import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface RatingDistributionChartProps {
  distribution: Record<number, number>;
}

const ratingColors = {
  5: "hsl(142 76% 36%)",
  4: "hsl(84 85% 42%)",
  3: "hsl(38 92% 50%)",
  2: "hsl(25 95% 53%)",
  1: "hsl(0 72% 51%)",
};

export function RatingDistributionChart({
  distribution,
}: RatingDistributionChartProps) {
  const data = [5, 4, 3, 2, 1].map((rating) => ({
    rating: `${rating} ★`,
    count: distribution[rating] || 0,
    fill: ratingColors[rating as keyof typeof ratingColors],
  }));

  const totalReviews = Object.values(distribution).reduce((a, b) => a + b, 0);

  return (
    <div className="stat-card">
      <h3 className="text-lg font-semibold font-display mb-4">Rating Distribution</h3>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" barSize={20}>
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="rating"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              width={40}
            />
            <Bar dataKey="count" radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-2 text-center">
        {data.map((item) => (
          <div key={item.rating}>
            <p className="text-lg font-semibold">{item.count}</p>
            <p className="text-xs text-muted-foreground">
              {totalReviews > 0
                ? `${Math.round((item.count / totalReviews) * 100)}%`
                : "0%"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
