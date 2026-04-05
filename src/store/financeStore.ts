import { create } from "zustand";
import { mockTransactions, type Transaction } from "@/data/mockTransactions";

interface Filters {
  type: "all" | "income" | "expense";
  category: string;
  search: string;
}

interface SortConfig {
  field: "date" | "amount";
  direction: "asc" | "desc";
}

interface FinanceStore {
  transactions: Transaction[];
  role: "viewer" | "admin";
  filters: Filters;
  sortConfig: SortConfig;
  darkMode: boolean;
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  budgetGoals: Record<string, number>;

  addTransaction: (t: Omit<Transaction, "id">) => void;
  editTransaction: (id: string, data: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  restoreTransaction: (t: Transaction) => void;
  setBudgetGoal: (category: string, amount: number) => void;
  setRole: (role: "viewer" | "admin") => void;
  setFilter: (key: keyof Filters, value: string) => void;
  setSortConfig: (field: "date" | "amount", direction: "asc" | "desc") => void;
  toggleDarkMode: () => void;
  toggleSidebar: () => void;
  toggleSidebarCollapsed: () => void;
  getFilteredTransactions: () => Transaction[];
}

function loadFromStorage(): { transactions?: Transaction[]; darkMode?: boolean; budgetGoals?: Record<string, number> } {
  try {
    const stored = localStorage.getItem("fintrack-data");
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveToStorage(transactions: Transaction[], darkMode: boolean, budgetGoals: Record<string, number>) {
  localStorage.setItem("fintrack-data", JSON.stringify({ transactions, darkMode, budgetGoals }));
}

const stored = loadFromStorage();

export const useFinanceStore = create<FinanceStore>((set, get) => ({
  transactions: stored.transactions || [...mockTransactions],
  role: "viewer",
  filters: { type: "all", category: "all", search: "" },
  sortConfig: { field: "date", direction: "desc" },
  darkMode: stored.darkMode || false,
  sidebarOpen: false,
  sidebarCollapsed: false,
  budgetGoals: stored.budgetGoals || {},

  addTransaction: (t) => {
    const newT: Transaction = { ...t, id: `t-${Date.now()}` };
    set((s) => {
      const transactions = [...s.transactions, newT];
      saveToStorage(transactions, s.darkMode, s.budgetGoals);
      return { transactions };
    });
  },

  editTransaction: (id, data) => {
    set((s) => {
      const transactions = s.transactions.map((t) => (t.id === id ? { ...t, ...data } : t));
      saveToStorage(transactions, s.darkMode, s.budgetGoals);
      return { transactions };
    });
  },

  deleteTransaction: (id) => {
    set((s) => {
      const transactions = s.transactions.filter((t) => t.id !== id);
      saveToStorage(transactions, s.darkMode, s.budgetGoals);
      return { transactions };
    });
  },

  restoreTransaction: (t) => {
    set((s) => {
      const transactions = [...s.transactions, t];
      saveToStorage(transactions, s.darkMode, s.budgetGoals);
      return { transactions };
    });
  },

  setBudgetGoal: (category, amount) => {
    set((s) => {
      const budgetGoals = { ...s.budgetGoals, [category]: amount };
      saveToStorage(s.transactions, s.darkMode, budgetGoals);
      return { budgetGoals };
    });
  },

  setRole: (role) => set({ role }),
  setFilter: (key, value) => set((s) => ({ filters: { ...s.filters, [key]: value } })),
  setSortConfig: (field, direction) => set({ sortConfig: { field, direction } }),

  toggleDarkMode: () => {
    set((s) => {
      const darkMode = !s.darkMode;
      saveToStorage(s.transactions, darkMode, s.budgetGoals);
      if (darkMode) document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
      return { darkMode };
    });
  },

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleSidebarCollapsed: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  getFilteredTransactions: () => {
    const { transactions, filters, sortConfig } = get();
    let filtered = [...transactions];

    if (filters.type !== "all") filtered = filtered.filter((t) => t.type === filters.type);
    if (filters.category !== "all") filtered = filtered.filter((t) => t.category === filters.category);
    if (filters.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(
        (t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
    }

    filtered.sort((a, b) => {
      const mult = sortConfig.direction === "asc" ? 1 : -1;
      if (sortConfig.field === "date") return mult * a.date.localeCompare(b.date);
      return mult * (a.amount - b.amount);
    });

    return filtered;
  },
}));

// Initialize dark mode on load
if (stored.darkMode) document.documentElement.classList.add("dark");
