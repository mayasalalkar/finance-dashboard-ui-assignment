export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getMonthName(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short" });
}

export function getMonthYear(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function groupByMonth(transactions) {
  const groups = {};
  transactions.forEach((t) => {
    const key = t.date.substring(0, 7);
    if (!groups[key]) groups[key] = [];
    groups[key].push(t);
  });
  return groups;
}

export function groupByCategory(transactions) {
  const groups = {};
  transactions.forEach((t) => {
    if (!groups[t.category]) groups[t.category] = 0;
    groups[t.category] += t.amount;
  });
  return groups;
}

export function getTotals(transactions) {
  let income = 0;
  let expenses = 0;
  transactions.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else expenses += t.amount;
  });
  return { income, expenses, balance: income - expenses };
}

export function generateId(transactions) {
  return transactions.length > 0 ? Math.max(...transactions.map((t) => t.id)) + 1 : 1;
}
