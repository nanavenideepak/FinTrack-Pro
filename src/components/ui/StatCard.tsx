import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  variant: "primary" | "success" | "danger" | "purple";
  isPercentage?: boolean;
  change?: number;
  index?: number;
}

const variantStyles = {
  primary: "bg-primary/10 text-primary",
  success: "bg-emerald-500/10 text-emerald-500",
  danger: "bg-rose-500/10 text-rose-500",
  purple: "bg-violet-500/10 text-violet-500",
};

const variantGlow = {
  primary: "shadow-primary/10",
  success: "shadow-emerald-500/10",
  danger: "shadow-rose-500/10",
  purple: "shadow-violet-500/10",
};

export function StatCard({ label, value, icon: Icon, variant, isPercentage, change, index = 0 }: StatCardProps) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const duration = 800;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      // Ease-out curve
      const progress = 1 - Math.pow(1 - step / steps, 3);
      current = value * progress;
      if (step >= steps) {
        setDisplayed(value);
        clearInterval(timer);
      } else {
        setDisplayed(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow duration-300 cursor-default",
        `hover:shadow-lg hover:${variantGlow[variant]}`
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <motion.div
          className={cn("flex h-9 w-9 items-center justify-center rounded-lg", variantStyles[variant])}
          whileHover={{ rotate: 8 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Icon className="h-4.5 w-4.5" />
        </motion.div>
      </div>
      <p className="mt-2 text-2xl font-bold tabular-nums">
        {isPercentage ? `${displayed.toFixed(1)}%` : formatCurrency(displayed)}
      </p>
      {change !== undefined && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 + index * 0.1 }}
          className={cn("mt-1 text-xs font-medium transition-colors duration-300", change >= 0 ? "text-emerald-500" : "text-rose-500")}
        >
          {change >= 0 ? "↑" : "↓"} {Math.abs(change).toFixed(1)}% vs last month
        </motion.p>
      )}
    </motion.div>
  );
}
