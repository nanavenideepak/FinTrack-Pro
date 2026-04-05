import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Transaction } from "@/data/mockTransactions";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function getMonthYear(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

export function getMonthlyData(transactions: Transaction[]) {
  const monthMap = new Map<string, { income: number; expense: number }>();
  transactions.forEach((t) => {
    const key = t.date.substring(0, 7);
    const existing = monthMap.get(key) || { income: 0, expense: 0 };
    if (t.type === "income") existing.income += t.amount;
    else existing.expense += t.amount;
    monthMap.set(key, existing);
  });
  return Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month: new Date(month + "-01").toLocaleDateString("en-IN", { month: "short", year: "2-digit" }),
      income: data.income,
      expense: data.expense,
      balance: data.income - data.expense,
    }));
}

export function getCategoryBreakdown(transactions: Transaction[]) {
  const catMap = new Map<string, { total: number; count: number }>();
  const expenses = transactions.filter((t) => t.type === "expense");
  const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);
  expenses.forEach((t) => {
    const existing = catMap.get(t.category) || { total: 0, count: 0 };
    existing.total += t.amount;
    existing.count += 1;
    catMap.set(t.category, existing);
  });
  return Array.from(catMap.entries())
    .map(([category, data]) => ({
      category,
      total: data.total,
      count: data.count,
      percentage: totalExpenses > 0 ? (data.total / totalExpenses) * 100 : 0,
    }))
    .sort((a, b) => b.total - a.total);
}

export function exportToCSV(transactions: Transaction[], filename = "transactions.csv") {
  const headers = ["Date", "Description", "Category", "Type", "Amount"];
  const rows = transactions.map((t) => [t.date, t.description, t.category, t.type, t.amount.toString()]);
  const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportToJSON(transactions: Transaction[], filename = "transactions.json") {
  const json = JSON.stringify(transactions, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

