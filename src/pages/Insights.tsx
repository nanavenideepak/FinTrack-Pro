import { useMemo, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, AlertTriangle, BarChart3 } from "lucide-react";
import { useFinanceStore } from "@/store/financeStore";
import { Navbar } from "@/components/layout/Navbar";
import { IncomeExpenseBarChart } from "@/components/charts/IncomeExpenseBarChart";
import { BudgetGoals } from "@/components/ui/BudgetGoals";
import { formatCurrency, getMonthlyData, getCategoryBreakdown, cn } from "@/lib/utils";
import { staggerContainer, fadeSlideUp } from "@/hooks/useInViewAnimation";

function AnimatedProgress({ value, delay = 0 }: { value: number; delay?: number }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return (
    <div className="h-2 rounded-full bg-muted overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-primary"
        initial={{ width: 0 }}
        animate={{ width: `${width}%` }}
        transition={{ duration: 0.8, ease: "easeOut", delay: delay / 1000 }}
      />
    </div>
  );
}

function CountUp({ target, prefix = "", suffix = "", duration = 800 }: { target: number; prefix?: string; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const steps = 40;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = 1 - Math.pow(1 - step / steps, 3);
      if (step >= steps) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(target * progress);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, duration]);

  return <span className="tabular-nums">{prefix}{formatCurrency(val)}{suffix}</span>;
}

export default function Insights() {
  const transactions = useFinanceStore((s) => s.transactions);

  const monthlyData = useMemo(() => getMonthlyData(transactions), [transactions]);
  const categoryData = useMemo(() => getCategoryBreakdown(transactions), [transactions]);

  const insights = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const incomes = transactions.filter((t) => t.type === "income");
    const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);
    const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);

    const highestCategory = categoryData[0];
    const biggestExpense = expenses.sort((a, b) => b.amount - a.amount)[0];
    const avgMonthlySavings = monthlyData.length > 0
      ? monthlyData.reduce((s, m) => s + m.balance, 0) / monthlyData.length
      : 0;

    const highestMonth = monthlyData.reduce((max, m) => m.expense > max.expense ? m : max, monthlyData[0]);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

    const incomeGrowth = monthlyData.length >= 2
      ? ((monthlyData[monthlyData.length - 1].income - monthlyData[0].income) / monthlyData[0].income) * 100
      : 0;

    const topCatPct = highestCategory?.percentage || 0;

    return { highestCategory, biggestExpense, avgMonthlySavings, highestMonth, savingsRate, incomeGrowth, topCatPct, totalExpense };
  }, [transactions, categoryData, monthlyData]);

  const observations = [
    { icon: TrendingDown, color: "border-l-rose-500", text: `Your highest spending month was ${insights.highestMonth?.month} at ${formatCurrency(insights.highestMonth?.expense || 0)}` },
    { icon: AlertTriangle, color: "border-l-amber-500", text: `${insights.highestCategory?.category || "N/A"} accounts for ${insights.highestCategory?.percentage.toFixed(0) || 0}% of your total expenses` },
    { icon: TrendingUp, color: "border-l-emerald-500", text: `Your income grew by ${insights.incomeGrowth.toFixed(1)}% from ${monthlyData[0]?.month || "N/A"} to ${monthlyData[monthlyData.length - 1]?.month || "N/A"}` },
    { icon: BarChart3, color: "border-l-primary", text: `You are saving ${insights.savingsRate.toFixed(1)}% of your income on average` },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Navbar title="Insights" />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="flex-1 p-4 sm:p-6 space-y-6">
        {/* Top insight cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <motion.div variants={fadeSlideUp} whileHover={{ scale: 1.02 }} className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
            <p className="text-xs font-medium text-muted-foreground mb-1">Highest Spending Category</p>
            <p className="text-lg font-bold">{insights.highestCategory?.category || "—"}</p>
            <p className="text-sm text-muted-foreground"><CountUp target={insights.highestCategory?.total || 0} /></p>
            <div className="mt-3">
              <AnimatedProgress value={insights.highestCategory?.percentage || 0} delay={400} />
            </div>
          </motion.div>
          <motion.div variants={fadeSlideUp} whileHover={{ scale: 1.02 }} className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
            <p className="text-xs font-medium text-muted-foreground mb-1">Monthly Savings (avg)</p>
            <p className="text-lg font-bold"><CountUp target={insights.avgMonthlySavings} /></p>
            <p className={cn("text-sm flex items-center gap-1", insights.avgMonthlySavings >= 0 ? "text-emerald-500" : "text-rose-500")}>
              {insights.avgMonthlySavings >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
              {insights.avgMonthlySavings >= 0 ? "Positive trend" : "Negative trend"}
            </p>
          </motion.div>
          <motion.div variants={fadeSlideUp} whileHover={{ scale: 1.02 }} className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
            <p className="text-xs font-medium text-muted-foreground mb-1">Biggest Single Expense</p>
            <p className="text-lg font-bold"><CountUp target={insights.biggestExpense?.amount || 0} /></p>
            <p className="text-sm text-muted-foreground">{insights.biggestExpense?.description || "—"} · {insights.biggestExpense?.category || ""}</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2">
            <IncomeExpenseBarChart data={monthlyData} />
          </div>
          <div className="lg:col-span-1">
            <BudgetGoals />
          </div>
        </motion.div>

        {/* Category breakdown table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-border bg-card p-5 shadow-sm"
        >
          <h3 className="text-sm font-semibold mb-4">Category Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 font-medium text-muted-foreground">Category</th>
                  <th className="text-right py-2 font-medium text-muted-foreground">Amount</th>
                  <th className="text-right py-2 font-medium text-muted-foreground">Count</th>
                  <th className="text-right py-2 font-medium text-muted-foreground">%</th>
                  <th className="py-2 font-medium text-muted-foreground w-32"></th>
                </tr>
              </thead>
              <tbody>
                {categoryData.map((cat, i) => (
                  <motion.tr
                    key={cat.category}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="py-2.5 font-medium">{cat.category}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatCurrency(cat.total)}</td>
                    <td className="py-2.5 text-right text-muted-foreground">{cat.count}</td>
                    <td className="py-2.5 text-right text-muted-foreground">{cat.percentage.toFixed(1)}%</td>
                    <td className="py-2.5 pl-4">
                      <AnimatedProgress value={cat.percentage} delay={200 + i * 100} />
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Observations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
        >
          <h3 className="text-sm font-semibold mb-3">Smart Observations</h3>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {observations.map((obs, i) => (
              <motion.div
                key={i}
                variants={fadeSlideUp}
                whileHover={{ scale: 1.01, x: 4 }}
                className={cn("rounded-xl border border-border bg-card p-4 shadow-sm border-l-4 transition-shadow hover:shadow-md", obs.color)}
              >
                <div className="flex items-start gap-3">
                  <obs.icon className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">{obs.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.main>
    </div>
  );
}
