export default function CampaignProgress({ campaign }) {
  const completed = campaign.calls_completed || 0;
  const total = campaign.total_leads || 0;
  const progress = total > 0 ? (completed / total) * 100 : 0;
  const remaining = total - completed;

  // Estimate time remaining based on calls_per_hour
  const callsPerHour = campaign.calls_per_hour || 60;
  const hoursRemaining = remaining > 0 ? remaining / callsPerHour : 0;
  const minutesRemaining = Math.round(hoursRemaining * 60);

  const formatEta = () => {
    if (remaining <= 0) return 'Complete';
    if (minutesRemaining < 60) return `~${minutesRemaining}m remaining`;
    const h = Math.floor(minutesRemaining / 60);
    const m = minutesRemaining % 60;
    return `~${h}h ${m}m remaining`;
  };

  return (
    <div className="space-y-3">
      {/* Linear progress bar */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm text-text-secondary">Calls Progress</span>
          <span className="text-sm font-mono text-text-primary">
            {progress.toFixed(1)}%
          </span>
        </div>
        <div className="h-3 rounded-full bg-bg-tertiary overflow-hidden">
          <div
            className="h-full rounded-full bg-accent-blue transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-text-secondary">Completed </span>
            <span className="font-mono text-text-primary">{completed}</span>
          </div>
          <div>
            <span className="text-text-secondary">Total </span>
            <span className="font-mono text-text-primary">{total}</span>
          </div>
          <div>
            <span className="text-text-secondary">Remaining </span>
            <span className="font-mono text-text-primary">{remaining}</span>
          </div>
        </div>
        <span className="text-xs text-text-secondary">{formatEta()}</span>
      </div>
    </div>
  );
}
