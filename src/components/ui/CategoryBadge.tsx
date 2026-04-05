import { cn } from "@/lib/utils";

const categoryColors: Record<string, string> = {
  Food: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Transport: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Shopping: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  Entertainment: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Healthcare: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
  Utilities: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
  Salary: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Freelance: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  Investment: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
};

export function CategoryBadge({ category }: { category: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", categoryColors[category] || "bg-muted text-muted-foreground")}>
      {category}
    </span>
  );
}

export function TypeBadge({ type }: { type: "income" | "expense" }) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
      type === "income" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
    )}>
      {type === "income" ? "Income" : "Expense"}
    </span>
  );
}
