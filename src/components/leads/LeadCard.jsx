import { forwardRef } from 'react';
import { Calendar, User } from 'lucide-react';
import { cn, getLeadScoreColor, getLeadScoreBg, timeAgo, formatPhone } from '../../lib/utils';

const LeadCard = forwardRef(function LeadCard(
  { lead, onClick, style, attributes, listeners, isDragging },
  ref
) {
  const displayName = lead.name || formatPhone(lead.phone);
  const hasCallback = !!lead.callback_date;
  const assignee = lead.profiles;

  return (
    <div
      ref={ref}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onClick?.(lead)}
      className={cn(
        'relative rounded-lg border border-border-primary bg-bg-tertiary p-3 cursor-pointer transition-all hover:border-border-secondary',
        isDragging && 'shadow-xl shadow-black/40 opacity-90'
      )}
    >
      {/* Lead score badge - top right */}
      {lead.lead_score != null && (
        <span
          className={cn(
            'absolute top-2 right-2 inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-bold',
            getLeadScoreColor(lead.lead_score),
            getLeadScoreBg(lead.lead_score)
          )}
        >
          {lead.lead_score}
        </span>
      )}

      {/* Name / Phone */}
      <p className="font-semibold text-sm text-text-primary pr-8 truncate">
        {displayName}
      </p>

      {/* Truck type + fleet size */}
      {(lead.truck_type || lead.fleet_size) && (
        <p className="mt-1 text-xs text-text-secondary truncate">
          {[lead.truck_type, lead.fleet_size ? `${lead.fleet_size} trucks` : null]
            .filter(Boolean)
            .join(' \u00b7 ')}
        </p>
      )}

      {/* Bottom row: assignee, callback, time */}
      <div className="mt-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Assigned closer avatar */}
          {assignee && (
            <div className="flex items-center gap-1" title={assignee.full_name}>
              {assignee.avatar_url ? (
                <img
                  src={assignee.avatar_url}
                  alt={assignee.full_name}
                  className="h-5 w-5 rounded-full object-cover border border-border-primary"
                />
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-blue/20 text-accent-blue text-[10px] font-bold">
                  <User size={12} />
                </span>
              )}
            </div>
          )}

          {/* Callback indicator */}
          {hasCallback && (
            <span className="flex items-center gap-0.5 text-accent-purple text-xs" title="Callback scheduled">
              <Calendar size={12} />
            </span>
          )}
        </div>

        {/* Time in stage */}
        {lead.updated_at && (
          <span className="text-[11px] text-text-tertiary">
            {timeAgo(lead.updated_at)}
          </span>
        )}
      </div>
    </div>
  );
});

export default LeadCard;
