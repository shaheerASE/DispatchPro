import { useMemo } from 'react';
import { Megaphone } from 'lucide-react';
import StatsGrid from '../components/dashboard/StatsGrid';
import CallVolumeChart from '../components/dashboard/CallVolumeChart';
import OutcomeBreakdown from '../components/dashboard/OutcomeBreakdown';
import RecentCallsList from '../components/dashboard/RecentCallsList';
import TopLeads from '../components/dashboard/TopLeads';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { useCampaigns } from '../hooks/useCampaigns';
import { CAMPAIGN_STATUSES } from '../lib/constants';
import { cn } from '../lib/utils';

export default function DashboardPage() {
  const { data: campaigns, isLoading: campaignsLoading } = useCampaigns();

  const activeCampaigns = useMemo(() => {
    if (!campaigns) return [];
    return campaigns.filter((c) => c.status === 'active');
  }, [campaigns]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-sm text-text-secondary mt-1">
          Real-time overview of your AI cold calling operations.
        </p>
      </div>

      {/* KPI Stats */}
      <StatsGrid />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <CallVolumeChart />
        </div>
        <div className="lg:col-span-2">
          <OutcomeBreakdown />
        </div>
      </div>

      {/* Lists Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentCallsList />
        <TopLeads />
      </div>

      {/* Active Campaigns */}
      <Card>
        <CardHeader>
          <CardTitle>Active Campaigns</CardTitle>
        </CardHeader>
        {campaignsLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : !activeCampaigns.length ? (
          <EmptyState
            icon={Megaphone}
            title="No active campaigns"
            description="Create and start a campaign to see it here."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeCampaigns.map((campaign) => {
              const statusInfo = CAMPAIGN_STATUSES[campaign.status] || CAMPAIGN_STATUSES.draft;
              const total = campaign.total_leads || 0;
              const called = campaign.calls_made || 0;
              const progress = total > 0 ? Math.round((called / total) * 100) : 0;

              return (
                <div
                  key={campaign.id}
                  className="rounded-lg border border-border-primary bg-bg-tertiary p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {campaign.name}
                    </p>
                    <Badge className={cn(statusInfo.bg, statusInfo.color)}>
                      {statusInfo.label}
                    </Badge>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
                      <span>{called} / {total} leads called</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-bg-primary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-accent-blue transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
