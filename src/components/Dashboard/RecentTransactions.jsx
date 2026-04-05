import { useTransactions } from "../../context/TransactionContext";
import { formatCurrency, formatDate } from "../../utils/helpers";
import { categoryColors } from "../../data/mockData";

export default function RecentTransactions() {
  const { transactions } = useTransactions();
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  if (recent.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Recent Transactions</h3>
        <p className="text-gray-400 dark:text-gray-500 text-sm text-center py-8">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
      <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Recent Transactions</h3>
      <div className="space-y-3">
        {recent.map((txn) => (
          <div key={txn.id} className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0"
                style={{ backgroundColor: categoryColors[txn.category] || "#94a3b8" }}
              >
                {txn.category.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{txn.description}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(txn.date)}</p>
              </div>
            </div>
            <span
              className={`text-sm font-semibold whitespace-nowrap ${
                txn.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {txn.type === "income" ? "+" : "-"}{formatCurrency(txn.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
