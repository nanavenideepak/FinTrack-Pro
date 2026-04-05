import { Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Line, ComposedChart } from "recharts";

interface IncomeExpenseBarChartProps {
  data: { month: string; income: number; expense: number; balance: number }[];
}

export function IncomeExpenseBarChart({ data }: IncomeExpenseBarChartProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h3 className="text-sm font-semibold mb-4">Monthly Income vs Expenses</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "0.5rem", fontSize: "0.875rem" }}
              formatter={(value: number, name: string) => [`₹${value.toLocaleString("en-IN")}`, name]}
              animationDuration={200}
            />
            <Legend wrapperStyle={{ fontSize: "0.75rem" }} />
            <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={24} isAnimationActive animationDuration={800} animationEasing="ease-out" />
            <Bar dataKey="expense" name="Expense" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={24} isAnimationActive animationDuration={800} animationEasing="ease-out" animationBegin={200} />
            <Line type="monotone" dataKey="balance" name="Net Balance" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} isAnimationActive animationDuration={800} animationEasing="ease-out" animationBegin={400} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
