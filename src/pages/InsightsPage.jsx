import { TrendingUp, TrendingDown, Award, PiggyBank, BarChart3, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useTransactions } from "../context/TransactionContext";
import { useTheme } from "../context/ThemeContext";
import { formatCurrency, groupByMonth, groupByCategory, getMonthYear, getTotals } from "../utils/helpers";
import { categoryColors } from "../data/mockData";

export default function InsightsPage() {
  const { transactions } = useTransactions();
  const { dark } = useTheme();

  const expenses = transactions.filter((t) => t.type === "expense");
  const incomes = transactions.filter((t) => t.type === "income");
  const { income: totalIncome, expenses: totalExpenses, balance } = getTotals(transactions);

  // Highest spending category
  const catGrouped = groupByCategory(expenses);
  const topCategory = Object.entries(catGrouped).sort((a, b) => b[1] - a[1])[0];

  // Monthly data
  const monthGrouped = groupByMonth(transactions);
  const months = Object.keys(monthGrouped).sort();
  const monthlyData = months.map((m) => {
    const txns = monthGrouped[m];
    const inc = txns.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const exp = txns.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { month: getMonthYear(m + "-01"), income: inc, expenses: exp, savings: inc - exp };
  });

  // Month comparison
  let monthComparison = null;
  if (monthlyData.length >= 2) {
    const curr = monthlyData[monthlyData.length - 1];
    const prev = monthlyData[monthlyData.length - 2];
    if (prev.expenses > 0) {
      const change = ((curr.expenses - prev.expenses) / prev.expenses) * 100;
      monthComparison = {
        current: curr.month,
        previous: prev.month,
        change: Math.round(change),
        currAmount: curr.expenses,
        prevAmount: prev.expenses,
      };
    }
  }

  // Average transaction
  const avgExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;
  const avgIncome = incomes.length > 0 ? totalIncome / incomes.length : 0;

  // Savings rate
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

  // Category data for bar chart
  const catData = Object.entries(catGrouped)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload) return null;
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-3">
        <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  };

  const insights = [
    {
      icon: Award,
      title: "Highest Spending",
      value: topCategory ? topCategory[0] : "N/A",
      detail: topCategory ? formatCurrency(topCategory[1]) : "",
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50 dark:bg-amber-500/10",
    },
    {
      icon: PiggyBank,
      title: "Savings Rate",
      value: `${savingsRate.toFixed(1)}%`,
      detail: `${formatCurrency(balance)} saved`,
      color: savingsRate >= 20 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
      bg: savingsRate >= 20 ? "bg-emerald-50 dark:bg-emerald-500/10" : "bg-rose-50 dark:bg-rose-500/10",
    },
    {
      icon: BarChart3,
      title: "Avg. Expense",
      value: formatCurrency(avgExpense),
      detail: `${expenses.length} transactions`,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-500/10",
    },
    {
      icon: TrendingUp,
      title: "Avg. Income",
      value: formatCurrency(avgIncome),
      detail: `${incomes.length} transactions`,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50 dark:bg-emerald-500/10",
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Insights</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Key observations from your financial data</p>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {insights.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800">
              <div className={`inline-flex p-2 rounded-xl ${item.bg} mb-3`}>
                <Icon size={20} className={item.color} />
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{item.title}</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">{item.value}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{item.detail}</p>
            </div>
          );
        })}
      </div>

      {/* Month Comparison */}
      {monthComparison && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Monthly Comparison</h3>
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              {monthComparison.change > 0 ? (
                <TrendingUp className="text-rose-500" size={20} />
              ) : (
                <TrendingDown className="text-emerald-500" size={20} />
              )}
              <span className={`text-lg font-bold ${monthComparison.change > 0 ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"}`}>
                {monthComparison.change > 0 ? "+" : ""}{monthComparison.change}%
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You spent <strong className="text-gray-900 dark:text-white">{formatCurrency(monthComparison.currAmount)}</strong> in {monthComparison.current} vs{" "}
              <strong className="text-gray-900 dark:text-white">{formatCurrency(monthComparison.prevAmount)}</strong> in {monthComparison.previous}
            </p>
          </div>
          {monthComparison.change > 15 && (
            <div className="mt-4 flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-4 py-2 rounded-xl">
              <AlertTriangle size={16} />
              Consider reviewing your spending — it increased significantly this month.
            </div>
          )}
        </div>
      )}

      {/* Monthly Savings Chart */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Monthly Savings</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#374151" : "#f3f4f6"} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: dark ? "#9ca3af" : "#6b7280" }} />
              <YAxis tick={{ fontSize: 12, fill: dark ? "#9ca3af" : "#6b7280" }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" name="Income" fill="#22c55e" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Expense by Category</h3>
        <div className="space-y-3">
          {catData.map((cat) => {
            const pct = totalExpenses > 0 ? (cat.value / totalExpenses) * 100 : 0;
            return (
              <div key={cat.name}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: categoryColors[cat.name] || "#94a3b8" }} />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{cat.name}</span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {formatCurrency(cat.value)} ({pct.toFixed(1)}%)
                  </span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: categoryColors[cat.name] || "#94a3b8" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
