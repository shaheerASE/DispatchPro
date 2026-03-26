import { useNavigate } from 'react-router-dom';
import { Phone } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../ui/Card';
import Badge from '../ui/Badge';
import Skeleton from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';
import { useCalls } from '../../hooks/useCalls';
import { maskPhone, formatDuration, timeAgo, cn } from '../../lib/utils';
import { CALL_OUTCOMES } from '../../lib/constants';

export default function RecentCallsList() {
  const { data: calls, isLoading } = useCalls({ limit: 10 });
  const navigate = useNavigate();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Calls</CardTitle>
      </CardHeader>
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      ) : !calls?.length ? (
        <EmptyState
          icon={Phone}
          title="No calls yet"
          description="Calls will appear here once a campaign is running."
        />
      ) : (
        <div className="space-y-1">
          {calls.map((call) => {
            const outcome = CALL_OUTCOMES[call.outcome];

            return (
              <div
                key={call.id}
                onClick={() => navigate('/calls')}
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 cursor-pointer transition-colors hover:bg-bg-tertiary"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs text-text-secondary whitespace-nowrap">
                    {timeAgo(call.created_at)}
                  </span>
                  <span className="text-sm text-text-primary font-mono truncate">
                    {maskPhone(call.customer_phone)}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-text-secondary">
                    {formatDuration(call.duration_seconds)}
                  </span>
                  {outcome && (
                    <Badge className={cn(outcome.bg, outcome.color)}>
                      {outcome.label}
                    </Badge>
                  )}
                  {call.lead_score != null && (
                    <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-bg-tertiary text-xs font-medium text-text-secondary">
                      {call.lead_score}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
