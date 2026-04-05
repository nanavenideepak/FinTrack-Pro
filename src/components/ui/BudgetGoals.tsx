import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Target, Pencil, Check, X, AlertTriangle } from "lucide-react";
import { useFinanceStore } from "@/store/financeStore";
import { formatCurrency, cn } from "@/lib/utils";

export function BudgetGoals() {
  const { transactions, budgetGoals, role, setBudgetGoal } = useFinanceStore();
  const [editingCat, setEditingCat] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const { spending, monthLabel } = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    if (expenses.length === 0) return { spending: {} as Record<string, number>, monthLabel: "—" };

    const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date));
    const latestMonth = sorted[0].date.substring(0, 7);
    const label = new Date(latestMonth + "-01").toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
    });

    const monthSpending: Record<string, number> = {};
    expenses
      .filter((t) => t.date.startsWith(latestMonth))
      .forEach((t) => {
        monthSpending[t.category] = (monthSpending[t.category] || 0) + t.amount;
      });

    return { spending: monthSpending, monthLabel: label };
  }, [transactions]);

  const categories = Object.keys(budgetGoals);

  const handleSave = (category: string) => {
    const val = parseFloat(editValue);
    if (val > 0) setBudgetGoal(category, val);
    setEditingCat(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, category: string) => {
    if (e.key === "Enter") handleSave(category);
    if (e.key === "Escape") setEditingCat(null);
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">Monthly Budget Goals</h3>
        </div>
        <span className="text-xs text-muted-foreground">{monthLabel}</span>
      </div>
      <div className="space-y-3.5">
        {categories.map((cat, i) => {
          const budget = budgetGoals[cat];
          const spent = spending[cat] || 0;
          const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
          const overBudget = spent > budget;
          const barColor =
            pct >= 90 ? "bg-rose-500" : pct >= 70 ? "bg-amber-500" : "bg-emerald-500";

          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">{cat}</span>
                <div className="flex items-center gap-2">
                  {editingCat === cat ? (
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-muted-foreground">₹</span>
                      <input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, cat)}
                        className="w-20 rounded border border-input bg-background px-2 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
                        autoFocus
                        aria-label={`Budget for ${cat}`}
                      />
                      <button
                        onClick={() => handleSave(cat)}
                        className="text-emerald-500 hover:text-emerald-600 transition-colors"
                        aria-label="Save budget"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setEditingCat(null)}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Cancel editing"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span
                        className={cn(
                          "text-xs tabular-nums",
                          overBudget ? "text-rose-500 font-semibold" : "text-muted-foreground"
                        )}
                      >
                        {formatCurrency(spent)} / {formatCurrency(budget)}
                      </span>
                      {role === "admin" && (
                        <button
                          onClick={() => {
                            setEditingCat(cat);
                            setEditValue(budget.toString());
                          }}
                          className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label={`Edit ${cat} budget`}
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className={cn("h-full rounded-full", barColor)}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 + i * 0.06 }}
                />
              </div>
              {overBudget && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-1 text-xs text-rose-500 mt-0.5"
                >
                  <AlertTriangle className="h-3 w-3" />
                  Over budget by {formatCurrency(spent - budget)}
                </motion.p>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
