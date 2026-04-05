import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useTransactions } from "../../context/TransactionContext";
import { groupByCategory, formatCurrency } from "../../utils/helpers";
import { categoryColors } from "../../data/mockData";

export default function SpendingBreakdownChart() {
  const { transactions } = useTransactions();
  const expenses = transactions.filter((t) => t.type === "expense");
  const grouped = groupByCategory(expenses);

  const data = Object.entries(grouped)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value);

  const total = data.reduce((s, d) => s + d.value, 0);

  if (data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Spending Breakdown</h3>
        <div className="h-64 flex items-center justify-center text-gray-400 dark:text-gray-500">
          No expense data
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const item = payload[0];
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-3">
        <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {formatCurrency(item.value)} ({((item.value / total) * 100).toFixed(1)}%)
        </p>
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
      <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Spending Breakdown</h3>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={categoryColors[entry.name] || "#94a3b8"} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-2">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: categoryColors[item.name] || "#94a3b8" }}
              />
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{item.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(item.value)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
