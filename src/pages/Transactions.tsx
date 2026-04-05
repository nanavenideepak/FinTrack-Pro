import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Download, Search, Pencil, Trash2, FileX } from "lucide-react";
import { useFinanceStore } from "@/store/financeStore";
import { Navbar } from "@/components/layout/Navbar";
import { CategoryBadge, TypeBadge } from "@/components/ui/CategoryBadge";
import { TransactionFormModal } from "@/components/transactions/TransactionFormModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { CATEGORIES, type Transaction } from "@/data/mockTransactions";
import { formatCurrency, formatDate, exportToCSV, exportToJSON, cn } from "@/lib/utils";
import { toast } from "sonner";

export default function Transactions() {
  const { role, filters, sortConfig, setFilter, setSortConfig, addTransaction, editTransaction, deleteTransaction, restoreTransaction, getFilteredTransactions, transactions } = useFinanceStore();
  const filtered = getFilteredTransactions();

  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const perPage = 10;
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleAdd = (data: Omit<Transaction, "id">) => {
    addTransaction(data);
    toast.success("Transaction added");
  };

  const handleEdit = (data: Omit<Transaction, "id">) => {
    if (editing) {
      editTransaction(editing.id, data);
      toast.success("Transaction updated");
      setEditing(null);
    }
  };

  const handleDelete = () => {
    if (deleteId) {
      const deletedItem = transactions.find(t => t.id === deleteId);
      deleteTransaction(deleteId);
      setDeleteId(null);
      if (deletedItem) {
        toast("Transaction deleted", {
          action: {
            label: "Undo",
            onClick: () => {
              restoreTransaction(deletedItem);
              toast.success("Transaction restored");
            }
          },
          duration: 5000,
        });
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Navbar title="Transactions" />
      <motion.main initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="flex-1 p-4 sm:p-6 space-y-4">
        {/* Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex flex-wrap gap-3 items-center"
        >
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => { setFilter("search", e.target.value); setPage(1); }}
              className="w-full rounded-lg border border-input bg-background pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200"
            />
          </div>
          <select value={filters.type} onChange={(e) => { setFilter("type", e.target.value); setPage(1); }} className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200">
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select value={filters.category} onChange={(e) => { setFilter("category", e.target.value); setPage(1); }} className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200">
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={`${sortConfig.field}-${sortConfig.direction}`} onChange={(e) => { const [f, d] = e.target.value.split("-"); setSortConfig(f as "date" | "amount", d as "asc" | "desc"); }} className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200">
            <option value="date-desc">Date ↓</option>
            <option value="date-asc">Date ↑</option>
            <option value="amount-desc">Amount ↓</option>
            <option value="amount-asc">Amount ↑</option>
          </select>
          {role === "admin" && (
            <>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => { setEditing(null); setFormOpen(true); }}
                className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Plus className="h-4 w-4" /> Add
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => exportToCSV(filtered)}
                className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                aria-label="Export as CSV"
              >
                <Download className="h-4 w-4" /> CSV
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => exportToJSON(filtered)}
                className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                aria-label="Export as JSON"
              >
                <Download className="h-4 w-4" /> JSON
              </motion.button>
            </>
          )}
        </motion.div>

        {/* Table */}
        <AnimatePresence mode="wait">
          {paginated.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-20 text-muted-foreground"
            >
              <FileX className="h-16 w-16 mb-4 opacity-30" />
              <p className="text-lg font-medium">No transactions found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </motion.div>
          ) : (
            <motion.div
              key="table"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl border border-border bg-card shadow-sm overflow-x-auto"
            >
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Description</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Category</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Type</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Amount</th>
                    {role === "admin" && <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((t, i) => (
                    <motion.tr
                      key={t.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.25 }}
                      className="border-b border-border last:border-0 hover:bg-muted/40 transition-all duration-200 group"
                    >
                      <td className="px-4 py-3 whitespace-nowrap">{formatDate(t.date)}</td>
                      <td className="px-4 py-3 font-medium">{t.description}</td>
                      <td className="px-4 py-3"><CategoryBadge category={t.category} /></td>
                      <td className="px-4 py-3"><TypeBadge type={t.type} /></td>
                      <td className={cn("px-4 py-3 text-right font-semibold tabular-nums", t.type === "income" ? "text-emerald-500" : "text-rose-500")}>
                        {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                      </td>
                      {role === "admin" && (
                        <td className="px-4 py-3 text-right">
                          <div className="flex justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity duration-200">
                            <motion.button
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => { setEditing(t); setFormOpen(true); }}
                              className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => setDeleteId(t.id)}
                              className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </motion.button>
                          </div>
                        </td>
                      )}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-between text-sm text-muted-foreground"
          >
            <span>Showing {(page - 1) * perPage + 1} to {Math.min(page * perPage, filtered.length)} of {filtered.length}</span>
            <div className="flex gap-2">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} disabled={page === 1} onClick={() => setPage(page - 1)} className="rounded-lg border border-border px-3 py-1.5 text-sm disabled:opacity-40 hover:bg-muted transition-colors">Previous</motion.button>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} disabled={page === totalPages} onClick={() => setPage(page + 1)} className="rounded-lg border border-border px-3 py-1.5 text-sm disabled:opacity-40 hover:bg-muted transition-colors">Next</motion.button>
            </div>
          </motion.div>
        )}
      </motion.main>

      <TransactionFormModal
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditing(null); }}
        onSubmit={editing ? handleEdit : handleAdd}
        initial={editing}
      />
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} />
    </div>
  );
}
