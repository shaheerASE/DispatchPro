import { Phone, UserCheck, Clock, DollarSign } from 'lucide-react';
import StatCard from '../ui/StatCard';
import { SkeletonCard } from '../ui/Skeleton';
import { useDashboardStats } from '../../hooks/useDashboardStats';
import { formatDuration, formatCurrency, percentChange } from '../../lib/utils';

export default function StatsGrid() {
  const { data: stats, isLoading } = useDashboardStats();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  const delta = stats ? percentChange(stats.totalToday, stats.totalYesterday) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        label="Total Calls Today"
        value={stats?.totalToday ?? 0}
        icon={Phone}
        delta={delta}
      />
      <StatCard
        label="Interested Leads"
        value={stats?.interestedCount ?? 0}
        icon={UserCheck}
        subtext={`${stats?.conversionRate ?? '0.0'}% conversion rate`}
      />
      <StatCard
        label="Avg Call Duration"
        value={formatDuration(stats?.avgDuration ?? 0)}
        icon={Clock}
        format="string"
        subtext={`${stats?.completedCount ?? 0} completed calls`}
      />
      <StatCard
        label="Est. Cost Today"
        value={formatCurrency(stats?.totalCost ?? 0)}
        icon={DollarSign}
        format="string"
      />
    </div>
  );
}
