import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const COLORS = ["#f59e0b", "#3b82f6", "#ec4899", "#8b5cf6", "#14b8a6", "#64748b", "#10b981", "#6366f1", "#06b6d4"];

interface SpendingDonutChartProps {
  data: { category: string; total: number; percentage: number }[];
}

export function SpendingDonutChart({ data }: SpendingDonutChartProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h3 className="text-sm font-semibold mb-4">Spending Breakdown</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={3}
              dataKey="total"
              nameKey="category"
              label={({ percentage }) => `${percentage.toFixed(0)}%`}
              isAnimationActive
              animationDuration={800}
              animationEasing="ease-out"
            >
              {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip
              contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "0.5rem", fontSize: "0.875rem" }}
              formatter={(value: number) => [`₹${value.toLocaleString("en-IN")}`, ""]}
              animationDuration={200}
            />
            <Legend wrapperStyle={{ fontSize: "0.75rem" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
