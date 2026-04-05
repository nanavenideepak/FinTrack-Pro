import { useState } from "react";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

interface BalanceTrendChartProps {
  data: { month: string; balance: number }[];
}

export function BalanceTrendChart({ data }: BalanceTrendChartProps) {
  const [animate, setAnimate] = useState(true);

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h3 className="text-sm font-semibold mb-4">Balance Trend</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(239, 84%, 67%)" stopOpacity={0.3} />
                <stop offset="50%" stopColor="hsl(239, 84%, 67%)" stopOpacity={0.1} />
                <stop offset="95%" stopColor="hsl(239, 84%, 67%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} className="text-muted-foreground" />
            <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "0.5rem", fontSize: "0.875rem" }}
              formatter={(value: number) => [`₹${value.toLocaleString("en-IN")}`, "Balance"]}
              animationDuration={200}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="hsl(239, 84%, 67%)"
              fill="url(#balanceGradient)"
              strokeWidth={2.5}
              dot={{ r: 4, fill: "hsl(239, 84%, 67%)", strokeWidth: 2, stroke: "hsl(var(--card))" }}
              activeDot={{ r: 6, strokeWidth: 2, stroke: "hsl(var(--card))" }}
              isAnimationActive={animate}
              animationDuration={800}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
