import { Pencil, Trash2 } from "lucide-react";
import { formatCurrency, formatDate } from "../../utils/helpers";
import { categoryColors } from "../../data/mockData";
import { useRole } from "../../context/RoleContext";

export default function TransactionList({ transactions, onEdit, onDelete }) {
  const { role } = useRole();

  if (transactions.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <span className="text-2xl">📭</span>
        </div>
        <p className="text-gray-500 dark:text-gray-400 font-medium">No transactions found</p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      {/* Desktop table */}
      <table className="w-full hidden md:table">
        <thead>
          <tr className="border-b border-gray-100 dark:border-gray-800">
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Description</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
            <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
            {role === "admin" && (
              <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => (
            <tr key={txn.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ backgroundColor: categoryColors[txn.category] || "#94a3b8" }}
                  >
                    {txn.category.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{txn.description}</span>
                </div>
              </td>
              <td className="py-3 px-4 text-sm text-gray-500 dark:text-gray-400">{formatDate(txn.date)}</td>
              <td className="py-3 px-4">
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: (categoryColors[txn.category] || "#94a3b8") + "20",
                    color: categoryColors[txn.category] || "#94a3b8",
                  }}
                >
                  {txn.category}
                </span>
              </td>
              <td className="py-3 px-4">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  txn.type === "income"
                    ? "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : "bg-rose-100 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400"
                }`}>
                  {txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                </span>
              </td>
              <td className={`py-3 px-4 text-sm font-semibold text-right ${
                txn.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
              }`}>
                {txn.type === "income" ? "+" : "-"}{formatCurrency(txn.amount)}
              </td>
              {role === "admin" && (
                <td className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(txn)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => onDelete(txn.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {transactions.map((txn) => (
          <div key={txn.id} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: categoryColors[txn.category] || "#94a3b8" }}
                >
                  {txn.category.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{txn.description}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(txn.date)} · {txn.category}</p>
                </div>
              </div>
              <span className={`text-sm font-semibold whitespace-nowrap ${
                txn.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
              }`}>
                {txn.type === "income" ? "+" : "-"}{formatCurrency(txn.amount)}
              </span>
            </div>
            {role === "admin" && (
              <div className="flex justify-end gap-2 mt-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                <button onClick={() => onEdit(txn)} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">Edit</button>
                <button onClick={() => onDelete(txn.id)} className="text-xs text-rose-600 dark:text-rose-400 hover:underline">Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
