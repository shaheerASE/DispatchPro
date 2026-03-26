import { useMemo } from 'react';
import { Flame } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../ui/Card';
import Skeleton from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';
import { useLeads } from '../../hooks/useLeads';
import { getLeadScoreColor, getLeadScoreBg, cn } from '../../lib/utils';

export default function TopLeads() {
  const { data: leads, isLoading } = useLeads();

  const topLeads = useMemo(() => {
    if (!leads) return [];
    return [...leads]
      .sort((a, b) => (b.lead_score ?? 0) - (a.lead_score ?? 0))
      .slice(0, 5);
  }, [leads]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hot Leads</CardTitle>
      </CardHeader>
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : !topLeads.length ? (
        <EmptyState
          icon={Flame}
          title="No leads yet"
          description="Leads will appear here as calls are made."
        />
      ) : (
        <div className="space-y-1">
          {topLeads.map((lead) => {
            const score = lead.lead_score ?? 0;

            return (
              <div
                key={lead.id}
                onClick={() => console.log('Open lead detail:', lead.id)}
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 cursor-pointer transition-colors hover:bg-bg-tertiary"
              >
                <div className="min-w-0">
                  <p className="text-sm text-text-primary truncate">
                    {lead.name || lead.phone || 'Unknown'}
                  </p>
                  <p className="text-xs text-text-secondary truncate">
                    {[lead.truck_type, lead.fleet_size ? `${lead.fleet_size} trucks` : null]
                      .filter(Boolean)
                      .join(' \u00b7 ') || '\u2014'}
                  </p>
                </div>
                <span
                  className={cn(
                    'inline-flex items-center justify-center h-7 w-7 rounded-full text-xs font-bold shrink-0',
                    getLeadScoreBg(score),
                    getLeadScoreColor(score)
                  )}
                >
                  {score}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
