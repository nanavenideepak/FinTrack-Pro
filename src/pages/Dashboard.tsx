import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Wallet, TrendingUp, TrendingDown, PiggyBank, ArrowRight } from "lucide-react";
import { useFinanceStore } from "@/store/financeStore";
import { Navbar } from "@/components/layout/Navbar";
import { StatCard } from "@/components/ui/StatCard";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { BalanceTrendChart } from "@/components/charts/BalanceTrendChart";
import { SpendingDonutChart } from "@/components/charts/SpendingDonutChart";
import { formatCurrency, formatDate, getMonthlyData, getCategoryBreakdown } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { staggerContainer, fadeSlideUp } from "@/hooks/useInViewAnimation";

export default function Dashboard() {
  const transactions = useFinanceStore((s) => s.transactions);

  const stats = useMemo(() => {
    const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const balance = income - expense;
    const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;

    const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));
    const thisMonth = sorted[0]?.date.substring(0, 7);
    const lastMonth = thisMonth ? new Date(new Date(thisMonth + "-01").getTime() - 86400000 * 30).toISOString().substring(0, 7) : "";
    const thisMonthExp = transactions.filter((t) => t.type === "expense" && t.date.startsWith(thisMonth || "")).reduce((s, t) => s + t.amount, 0);
    const lastMonthExp = transactions.filter((t) => t.type === "expense" && t.date.startsWith(lastMonth)).reduce((s, t) => s + t.amount, 0);
    const expChange = lastMonthExp > 0 ? ((thisMonthExp - lastMonthExp) / lastMonthExp) * 100 : 0;

    return { income, expense, balance, savingsRate, expChange };
  }, [transactions]);

  const monthlyData = useMemo(() => getMonthlyData(transactions), [transactions]);
  const categoryData = useMemo(() => getCategoryBreakdown(transactions), [transactions]);
  const recentTransactions = useMemo(() =>
    [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [transactions]
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Navbar title="Dashboard" />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex-1 p-4 sm:p-6 space-y-6"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <StatCard label="Total Balance" value={stats.balance} icon={Wallet} variant="primary" change={3.2} index={0} />
          <StatCard label="Total Income" value={stats.income} icon={TrendingUp} variant="success" change={5.1} index={1} />
          <StatCard label="Total Expenses" value={stats.expense} icon={TrendingDown} variant="danger" change={stats.expChange} index={2} />
          <StatCard label="Savings Rate" value={stats.savingsRate} icon={PiggyBank} variant="purple" isPercentage change={1.8} index={3} />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          <motion.div variants={fadeSlideUp}>
            <BalanceTrendChart data={monthlyData} />
          </motion.div>
          <motion.div variants={fadeSlideUp}>
            <SpendingDonutChart data={categoryData} />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-border bg-card p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold">Recent Transactions</h3>
            <Link to="/transactions" className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentTransactions.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.3 }}
                whileHover={{ x: 4, backgroundColor: "hsl(var(--muted) / 0.3)" }}
                className="flex items-center justify-between py-2 border-b border-border last:border-0 rounded-md px-2 -mx-2 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={cn("h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                    t.type === "income" ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400"
                  )}>
                    {t.type === "income" ? "+" : "-"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{t.description}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(t.date)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <CategoryBadge category={t.category} />
                  <span className={cn("text-sm font-semibold", t.type === "income" ? "text-emerald-500" : "text-rose-500")}>
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.main>
    </div>
  );
}
