import { useMemo, useState } from 'react';
import { Users, PhoneCall, ThumbsUp, Percent } from 'lucide-react';
import Badge from '../ui/Badge';
import StatCard from '../ui/StatCard';
import DataTable from '../ui/DataTable';
import Button from '../ui/Button';
import CampaignProgress from './CampaignProgress';
import { CAMPAIGN_STATUSES } from '../../lib/constants';
import { formatDateShort } from '../../lib/utils';
import { useUpdateCampaign } from '../../hooks/useCampaigns';

export default function CampaignDetail({ campaign, campaignLeads }) {
  const status = CAMPAIGN_STATUSES[campaign.status] || CAMPAIGN_STATUSES.draft;
  const updateCampaign = useUpdateCampaign();
  const [editingSettings, setEditingSettings] = useState(false);
  const [settings, setSettings] = useState({
    calls_per_hour: campaign.calls_per_hour || 60,
    max_concurrent_calls: campaign.max_concurrent_calls || 5,
    calling_window_start: campaign.calling_window_start || '09:00',
    calling_window_end: campaign.calling_window_end || '17:00',
  });

  const interestedCount = useMemo(() => {
    if (!campaignLeads) return 0;
    return campaignLeads.filter((l) => l.calls?.outcome === 'interested').length;
  }, [campaignLeads]);

  const conversionRate = useMemo(() => {
    const completed = campaign.calls_completed || 0;
    return completed > 0 ? ((interestedCount / completed) * 100).toFixed(1) : '0.0';
  }, [campaign.calls_completed, interestedCount]);

  const handleSaveSettings = async () => {
    await updateCampaign.mutateAsync({ id: campaign.id, ...settings });
    setEditingSettings(false);
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'phone',
        header: 'Phone',
        cell: ({ getValue }) => (
          <span className="font-mono text-text-primary">{getValue()}</span>
        ),
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ getValue }) => (
          <span className="text-text-primary">{getValue() || '—'}</span>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => {
          const val = getValue() || 'pending';
          const colors = {
            pending: 'bg-bg-tertiary text-text-secondary',
            called: 'bg-accent-blue/15 text-accent-blue',
            completed: 'bg-accent-green/15 text-accent-green',
            failed: 'bg-accent-red/15 text-accent-red',
            skipped: 'bg-accent-yellow/15 text-accent-yellow',
          };
          return (
            <Badge className={colors[val] || colors.pending}>
              {val.charAt(0).toUpperCase() + val.slice(1)}
            </Badge>
          );
        },
      },
      {
        id: 'outcome',
        header: 'Call Outcome',
        cell: ({ row }) => {
          const outcome = row.original.calls?.outcome;
          if (!outcome) return <span className="text-text-tertiary">—</span>;
          return <span className="text-text-primary capitalize">{outcome.replace('_', ' ')}</span>;
        },
      },
      {
        id: 'lead_score',
        header: 'Lead Score',
        cell: ({ row }) => {
          const score = row.original.calls?.lead_score;
          if (score == null) return <span className="text-text-tertiary">—</span>;
          const color =
            score >= 8 ? 'text-accent-red' : score >= 6 ? 'text-accent-orange' : 'text-text-secondary';
          return <span className={`font-mono font-bold ${color}`}>{score}</span>;
        },
      },
    ],
    []
  );

  const inputClass =
    'w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-blue/50';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-text-primary">{campaign.name}</h1>
            <Badge className={`${status.bg} ${status.color}`}>{status.label}</Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-text-secondary">
            {campaign.profiles?.full_name && <span>Created by {campaign.profiles.full_name}</span>}
            <span>{formatDateShort(campaign.created_at)}</span>
          </div>
          {campaign.description && (
            <p className="text-sm text-text-secondary mt-2">{campaign.description}</p>
          )}
        </div>
      </div>

      {/* Progress */}
      <CampaignProgress campaign={campaign} />

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Leads" value={campaign.total_leads || 0} icon={Users} format="number" />
        <StatCard label="Calls Completed" value={campaign.calls_completed || 0} icon={PhoneCall} format="number" />
        <StatCard label="Interested" value={interestedCount} icon={ThumbsUp} format="number" />
        <StatCard label="Conversion Rate" value={`${conversionRate}%`} icon={Percent} format="string" />
      </div>

      {/* Settings panel */}
      <div className="rounded-xl border border-border-primary bg-bg-secondary p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-text-primary">Campaign Settings</h2>
          {!editingSettings ? (
            <Button variant="ghost" size="sm" onClick={() => setEditingSettings(true)}>
              Edit
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setEditingSettings(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSaveSettings}
                loading={updateCampaign.isPending}
              >
                Save
              </Button>
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs text-text-secondary mb-1">Calls/Hour</label>
            {editingSettings ? (
              <input
                type="number"
                value={settings.calls_per_hour}
                onChange={(e) => setSettings((s) => ({ ...s, calls_per_hour: +e.target.value }))}
                className={inputClass}
              />
            ) : (
              <p className="text-sm font-mono text-text-primary">{settings.calls_per_hour}</p>
            )}
          </div>
          <div>
            <label className="block text-xs text-text-secondary mb-1">Max Concurrent</label>
            {editingSettings ? (
              <input
                type="number"
                value={settings.max_concurrent_calls}
                onChange={(e) => setSettings((s) => ({ ...s, max_concurrent_calls: +e.target.value }))}
                className={inputClass}
              />
            ) : (
              <p className="text-sm font-mono text-text-primary">{settings.max_concurrent_calls}</p>
            )}
          </div>
          <div>
            <label className="block text-xs text-text-secondary mb-1">Window Start</label>
            {editingSettings ? (
              <input
                type="time"
                value={settings.calling_window_start}
                onChange={(e) => setSettings((s) => ({ ...s, calling_window_start: e.target.value }))}
                className={inputClass}
              />
            ) : (
              <p className="text-sm text-text-primary">{settings.calling_window_start}</p>
            )}
          </div>
          <div>
            <label className="block text-xs text-text-secondary mb-1">Window End</label>
            {editingSettings ? (
              <input
                type="time"
                value={settings.calling_window_end}
                onChange={(e) => setSettings((s) => ({ ...s, calling_window_end: e.target.value }))}
                className={inputClass}
              />
            ) : (
              <p className="text-sm text-text-primary">{settings.calling_window_end}</p>
            )}
          </div>
        </div>
      </div>

      {/* Leads table */}
      <div className="rounded-xl border border-border-primary bg-bg-secondary p-5">
        <h2 className="text-base font-semibold text-text-primary mb-4">Campaign Leads</h2>
        <DataTable
          data={campaignLeads || []}
          columns={columns}
          emptyTitle="No leads"
          emptyDescription="Upload leads to get started."
        />
      </div>
    </div>
  );
}
