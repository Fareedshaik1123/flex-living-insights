import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface ChannelBreakdownChartProps {
  breakdown: Record<string, number>;
}

const channelColors: Record<string, string> = {
  airbnb: "hsl(356 100% 66%)",
  booking: "hsl(224 76% 48%)",
  vrbo: "hsl(220 60% 20%)",
  direct: "hsl(142 76% 36%)",
  google: "hsl(217 89% 61%)",
};

const channelLabels: Record<string, string> = {
  airbnb: "Airbnb",
  booking: "Booking.com",
  vrbo: "VRBO",
  direct: "Direct",
  google: "Google",
};

export function ChannelBreakdownChart({ breakdown }: ChannelBreakdownChartProps) {
  const data = Object.entries(breakdown).map(([channel, count]) => ({
    name: channelLabels[channel] || channel,
    value: count,
    color: channelColors[channel] || "hsl(var(--muted))",
  }));

  const total = Object.values(breakdown).reduce((a, b) => a + b, 0);

  if (data.length === 0) {
    return (
      <div className="stat-card flex items-center justify-center h-[300px]">
        <p className="text-muted-foreground">No channel data available</p>
      </div>
    );
  }

  return (
    <div className="stat-card">
      <h3 className="text-lg font-semibold font-display mb-4">Reviews by Channel</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value: string) => (
                <span className="text-xs text-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 text-center">
        <p className="text-2xl font-bold font-display">{total}</p>
        <p className="text-xs text-muted-foreground">Total Reviews</p>
      </div>
    </div>
  );
}
