import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useTransactions } from "../../context/TransactionContext";
import { getTotals, formatCurrency } from "../../utils/helpers";

export default function SummaryCards() {
  const { transactions } = useTransactions();
  const { income, expenses, balance } = getTotals(transactions);

  const cards = [
    {
      label: "Total Balance",
      value: formatCurrency(balance),
      icon: Wallet,
      trend: balance >= 0 ? "positive" : "negative",
      bg: "bg-indigo-50 dark:bg-indigo-500/10",
      iconBg: "bg-indigo-100 dark:bg-indigo-500/20",
      iconColor: "text-indigo-600 dark:text-indigo-400",
    },
    {
      label: "Total Income",
      value: formatCurrency(income),
      icon: ArrowUpRight,
      trend: "positive",
      bg: "bg-emerald-50 dark:bg-emerald-500/10",
      iconBg: "bg-emerald-100 dark:bg-emerald-500/20",
      iconColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Total Expenses",
      value: formatCurrency(expenses),
      icon: ArrowDownRight,
      trend: "negative",
      bg: "bg-rose-50 dark:bg-rose-500/10",
      iconBg: "bg-rose-100 dark:bg-rose-500/20",
      iconColor: "text-rose-600 dark:text-rose-400",
    },
    {
      label: "Transactions",
      value: transactions.length,
      icon: balance >= 0 ? TrendingUp : TrendingDown,
      trend: "neutral",
      bg: "bg-amber-50 dark:bg-amber-500/10",
      iconBg: "bg-amber-100 dark:bg-amber-500/20",
      iconColor: "text-amber-600 dark:text-amber-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{card.label}</span>
              <div className={`p-2 rounded-xl ${card.iconBg}`}>
                <Icon size={18} className={card.iconColor} />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{card.value}</p>
          </div>
        );
      })}
    </div>
  );
}
