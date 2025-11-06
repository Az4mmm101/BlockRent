import { AnalyticsCards } from '@/components/dashboard/analytics-cards';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { RentOverviewChart } from '@/components/dashboard/rent-overview-chart';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <AnalyticsCards />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <RentOverviewChart />
        </div>
        <div className="lg:col-span-3">
          <RecentTransactions />
        </div>
      </div>
    </div>
  );
}
