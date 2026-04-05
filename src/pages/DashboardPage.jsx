import SummaryCards from "../components/Dashboard/SummaryCards";
import BalanceTrendChart from "../components/Dashboard/BalanceTrendChart";
import SpendingBreakdownChart from "../components/Dashboard/SpendingBreakdownChart";
import RecentTransactions from "../components/Dashboard/RecentTransactions";

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
      <RecentTransactions />
    </div>
  );
}
