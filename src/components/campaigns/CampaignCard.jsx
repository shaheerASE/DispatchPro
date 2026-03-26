import { Play, Pause, Square, Calendar } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { CAMPAIGN_STATUSES } from '../../lib/constants';
import { formatDateShort } from '../../lib/utils';

export default function CampaignCard({ campaign, onClick }) {
  const status = CAMPAIGN_STATUSES[campaign.status] || CAMPAIGN_STATUSES.draft;
  const progress =
    campaign.total_leads > 0
      ? Math.round((campaign.calls_completed / campaign.total_leads) * 100)
      : 0;
  const conversionRate =
    campaign.calls_completed > 0
      ? ((campaign.interested_count || 0) / campaign.calls_completed * 100).toFixed(1)
      : '0.0';

  return (
    <Card hover className="card-hover" onClick={onClick}>
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-base font-semibold text-text-primary truncate pr-3">
          {campaign.name}
        </h3>
        <Badge className={`${status.bg} ${status.color} shrink-0`}>
          {status.label}
        </Badge>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
          <span>Progress</span>
          <span className="font-mono">{campaign.calls_completed || 0} / {campaign.total_leads || 0}</span>
        </div>
        <div className="h-2 rounded-full bg-bg-tertiary overflow-hidden">
          <div
            className="h-full rounded-full bg-accent-blue transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Meta row */}
      <div className="flex items-center justify-between text-xs text-text-secondary">
        <div className="flex items-center gap-1.5">
          <Calendar size={13} />
          <span>{formatDateShort(campaign.created_at)}</span>
        </div>
        <span className="font-mono">{conversionRate}% conv.</span>
      </div>

      {/* Quick actions */}
      <div className="flex items-center gap-1 mt-3 pt-3 border-t border-border-primary">
        {(campaign.status === 'draft' || campaign.status === 'paused') && (
          <button
            onClick={(e) => { e.stopPropagation(); }}
            className="p-1.5 rounded-lg text-accent-green hover:bg-accent-green/15 transition-colors"
            aria-label="Play campaign"
          >
            <Play size={15} />
          </button>
        )}
        {campaign.status === 'active' && (
          <button
            onClick={(e) => { e.stopPropagation(); }}
            className="p-1.5 rounded-lg text-accent-yellow hover:bg-accent-yellow/15 transition-colors"
            aria-label="Pause campaign"
          >
            <Pause size={15} />
          </button>
        )}
        {(campaign.status === 'active' || campaign.status === 'paused') && (
          <button
            onClick={(e) => { e.stopPropagation(); }}
            className="p-1.5 rounded-lg text-accent-red hover:bg-accent-red/15 transition-colors"
            aria-label="Stop campaign"
          >
            <Square size={15} />
          </button>
        )}
      </div>
    </Card>
  );
}
