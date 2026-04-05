import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { useTransactions } from "../context/TransactionContext";
import { useRole } from "../context/RoleContext";
import TransactionFilters from "../components/Transactions/TransactionFilters";
import TransactionList from "../components/Transactions/TransactionList";
import TransactionForm from "../components/Transactions/TransactionForm";

export default function TransactionsPage() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const { role } = useRole();
  const [filters, setFilters] = useState({ search: "", type: "", category: "", sortBy: "date-desc" });
  const [showForm, setShowForm] = useState(false);
  const [editingTxn, setEditingTxn] = useState(null);

  const filtered = useMemo(() => {
    let result = [...transactions];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
    }
    if (filters.type) result = result.filter((t) => t.type === filters.type);
    if (filters.category) result = result.filter((t) => t.category === filters.category);

    const [field, dir] = filters.sortBy.split("-");
    result.sort((a, b) => {
      const aVal = field === "date" ? a.date : a.amount;
      const bVal = field === "date" ? b.date : b.amount;
      if (aVal < bVal) return dir === "asc" ? -1 : 1;
      if (aVal > bVal) return dir === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [transactions, filters]);

  const handleSubmit = (data) => {
    if (editingTxn) {
      updateTransaction(data);
    } else {
      addTransaction(data);
    }
    setShowForm(false);
    setEditingTxn(null);
  };

  const handleEdit = (txn) => {
    setEditingTxn(txn);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    deleteTransaction(id);
  };

  const handleExport = () => {
    const csvHeader = "Date,Description,Amount,Category,Type\n";
    const csvBody = filtered
      .map((t) => `${t.date},"${t.description}",${t.amount},${t.category},${t.type}`)
      .join("\n");
    const blob = new Blob([csvHeader + csvBody], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Transactions</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {filtered.length} of {transactions.length} transactions
          </p>
        </div>
        {role === "admin" && (
          <button
            onClick={() => { setEditingTxn(null); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Add Transaction</span>
          </button>
        )}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 sm:p-6">
        <TransactionFilters filters={filters} setFilters={setFilters} onExport={handleExport} />
        <div className="mt-4">
          <TransactionList transactions={filtered} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
      </div>

      {showForm && (
        <TransactionForm
          onSubmit={handleSubmit}
          onCancel={() => { setShowForm(false); setEditingTxn(null); }}
          initialData={editingTxn}
        />
      )}
    </div>
  );
}
