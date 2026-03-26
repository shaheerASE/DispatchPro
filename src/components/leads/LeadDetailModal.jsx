import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Phone, Trash2 } from 'lucide-react';
import Modal from '../ui/Modal';
import Badge from '../ui/Badge';
import { LEAD_STAGES, LEAD_STAGE_ORDER } from '../../lib/constants';
import { formatPhone, formatDate, getLeadScoreColor, cn } from '../../lib/utils';
import { useUpdateLead } from '../../hooks/useLeads';
import { useProfiles } from '../../hooks/useProfiles';

export default function LeadDetailModal({ lead, open, onClose }) {
  const updateLead = useUpdateLead();
  const { data: profiles = [] } = useProfiles();

  const { register, handleSubmit, reset } = useForm();

  // Reset form when lead changes
  useEffect(() => {
    if (lead) {
      reset({
        stage: lead.stage || 'new',
        assigned_to: lead.assigned_to || '',
        notes: lead.notes || '',
        callback_date: lead.callback_date
          ? lead.callback_date.slice(0, 16)
          : '',
        tags: lead.tags?.join(', ') || '',
      });
    }
  }, [lead, reset]);

  if (!lead) return null;

  const stage = LEAD_STAGES[lead.stage] || LEAD_STAGES.new;

  function onSave(data) {
    const payload = {
      id: lead.id,
      stage: data.stage,
      assigned_to: data.assigned_to || null,
      notes: data.notes || null,
      callback_date: data.callback_date || null,
      tags: data.tags
        ? data.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [],
    };
    updateLead.mutate(payload, { onSuccess: onClose });
  }

  function handleMarkLost() {
    updateLead.mutate({ id: lead.id, stage: 'closed_lost' }, { onSuccess: onClose });
  }

  const scorePercent = lead.lead_score != null ? (lead.lead_score / 10) * 100 : 0;

  return (
    <Modal open={open} onClose={onClose} title="Lead Details" size="lg">
      {/* ── Header ── */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {lead.name || formatPhone(lead.phone)}
          </h3>
          {lead.name && (
            <p className="text-sm text-text-secondary mt-0.5">{formatPhone(lead.phone)}</p>
          )}
        </div>
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${stage.color} ${stage.bg}`}>
          {stage.label}
        </span>
      </div>

      {/* ── Info Grid ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <InfoItem label="Company" value={lead.company_name} />
        <InfoItem label="MC Number" value={lead.mc_number} mono />
        <InfoItem label="DOT Number" value={lead.dot_number} mono />
        <InfoItem label="Truck Type" value={lead.truck_type} />
        <InfoItem label="Fleet Size" value={lead.fleet_size} />
        <InfoItem label="Preferred Lanes" value={lead.preferred_lanes} />
        <InfoItem label="Source" value={lead.source} />
      </div>

      {/* ── Score Indicator ── */}
      {lead.lead_score != null && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-text-secondary">Lead Score</span>
            <span className={cn('text-sm font-bold', getLeadScoreColor(lead.lead_score))}>
              {lead.lead_score}/10
            </span>
          </div>
          <div className="h-2 rounded-full bg-bg-tertiary overflow-hidden">
            <div
              className={cn(
                'h-full rounded-full transition-all',
                lead.lead_score >= 8
                  ? 'bg-accent-red'
                  : lead.lead_score >= 6
                  ? 'bg-accent-orange'
                  : 'bg-text-secondary'
              )}
              style={{ width: `${scorePercent}%` }}
            />
          </div>
        </div>
      )}

      {/* ── Edit Form ── */}
      <form onSubmit={handleSubmit(onSave)} className="space-y-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Stage */}
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Stage</label>
            <select
              {...register('stage')}
              className="w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue"
            >
              {LEAD_STAGE_ORDER.map((key) => (
                <option key={key} value={key}>
                  {LEAD_STAGES[key].label}
                </option>
              ))}
            </select>
          </div>

          {/* Assigned To */}
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Assigned To</label>
            <select
              {...register('assigned_to')}
              className="w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue"
            >
              <option value="">Unassigned</option>
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.full_name}
                </option>
              ))}
            </select>
          </div>

          {/* Callback Date */}
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Callback Date</label>
            <input
              type="datetime-local"
              {...register('callback_date')}
              className="w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-blue"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Tags (comma separated)</label>
            <input
              type="text"
              {...register('tags')}
              placeholder="hot, priority, follow-up"
              className="w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-accent-blue"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1">Notes</label>
          <textarea
            {...register('notes')}
            rows={3}
            className="w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-accent-blue resize-none"
            placeholder="Add notes about this lead..."
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={updateLead.isPending}
            className="rounded-lg bg-accent-blue px-4 py-2 text-sm font-medium text-white hover:bg-accent-blue/90 transition-colors disabled:opacity-50"
          >
            {updateLead.isPending ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-accent-green/15 px-4 py-2 text-sm font-medium text-accent-green hover:bg-accent-green/25 transition-colors"
          >
            <Phone size={14} />
            Call Now
          </button>
          <button
            type="button"
            onClick={handleMarkLost}
            className="flex items-center gap-1.5 rounded-lg bg-accent-red/15 px-4 py-2 text-sm font-medium text-accent-red hover:bg-accent-red/25 transition-colors ml-auto"
          >
            <Trash2 size={14} />
            Mark as Lost
          </button>
        </div>
      </form>

      {/* ── Linked Call Info ── */}
      {lead.calls && (
        <div className="border-t border-border-primary pt-4">
          <h4 className="text-sm font-medium text-text-secondary mb-2">Linked Call</h4>
          <div className="rounded-lg bg-bg-tertiary p-3 text-sm text-text-secondary">
            <p>
              <span className="text-text-tertiary">Outcome:</span>{' '}
              <span className="text-text-primary">{lead.calls.outcome || 'N/A'}</span>
            </p>
            {lead.calls.duration_seconds != null && (
              <p className="mt-1">
                <span className="text-text-tertiary">Duration:</span>{' '}
                <span className="text-text-primary">{lead.calls.duration_seconds}s</span>
              </p>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

function InfoItem({ label, value, mono }) {
  return (
    <div>
      <span className="block text-xs text-text-tertiary">{label}</span>
      <span className={cn('text-sm text-text-primary', mono && 'font-mono', !value && 'text-text-tertiary')}>
        {value || '\u2014'}
      </span>
    </div>
  );
}
