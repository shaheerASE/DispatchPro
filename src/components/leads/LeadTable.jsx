import { useMemo } from 'react';
import { createColumnHelper } from '@tanstack/react-table';
import DataTable from '../ui/DataTable';
import Badge from '../ui/Badge';
import { LEAD_STAGES } from '../../lib/constants';
import { formatPhone, formatDate, getLeadScoreColor, getLeadScoreBg } from '../../lib/utils';
import { useLeads } from '../../hooks/useLeads';

const columnHelper = createColumnHelper();

export default function LeadTable({ onRowClick, search }) {
  const { data: leads = [] } = useLeads(search ? { search } : {});

  const columns = useMemo(
    () => [
      columnHelper.accessor('name', {
        header: 'Name',
        cell: (info) => (
          <span className="font-medium text-text-primary">
            {info.getValue() || '\u2014'}
          </span>
        ),
      }),
      columnHelper.accessor('phone', {
        header: 'Phone',
        cell: (info) => (
          <span className="text-text-secondary">{formatPhone(info.getValue())}</span>
        ),
      }),
      columnHelper.accessor('stage', {
        header: 'Stage',
        cell: (info) => {
          const stage = LEAD_STAGES[info.getValue()];
          if (!stage) return info.getValue();
          return (
            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${stage.color} ${stage.bg}`}>
              {stage.label}
            </span>
          );
        },
      }),
      columnHelper.accessor('truck_type', {
        header: 'Truck Type',
        cell: (info) => (
          <span className="text-text-secondary">{info.getValue() || '\u2014'}</span>
        ),
      }),
      columnHelper.accessor('fleet_size', {
        header: 'Fleet Size',
        cell: (info) => (
          <span className="text-text-secondary">{info.getValue() ?? '\u2014'}</span>
        ),
      }),
      columnHelper.accessor('mc_number', {
        header: 'MC Number',
        cell: (info) => (
          <span className="text-text-secondary font-mono text-xs">
            {info.getValue() || '\u2014'}
          </span>
        ),
      }),
      columnHelper.accessor('lead_score', {
        header: 'Lead Score',
        cell: (info) => {
          const score = info.getValue();
          if (score == null) return '\u2014';
          return (
            <span
              className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-bold ${getLeadScoreColor(score)} ${getLeadScoreBg(score)}`}
            >
              {score}
            </span>
          );
        },
        sortDescFirst: true,
      }),
      columnHelper.accessor('profiles', {
        header: 'Assigned To',
        cell: (info) => {
          const profile = info.getValue();
          if (!profile) return <span className="text-text-tertiary">\u2014</span>;
          return (
            <div className="flex items-center gap-2">
              {profile.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  className="h-5 w-5 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-blue/20 text-accent-blue text-[10px] font-bold">
                  {profile.full_name?.[0] || '?'}
                </span>
              )}
              <span className="text-text-secondary text-sm">{profile.full_name}</span>
            </div>
          );
        },
        enableSorting: false,
      }),
      columnHelper.accessor('callback_date', {
        header: 'Callback Date',
        cell: (info) => (
          <span className="text-text-secondary text-sm">
            {info.getValue() ? formatDate(info.getValue()) : '\u2014'}
          </span>
        ),
      }),
      columnHelper.accessor('created_at', {
        header: 'Created',
        cell: (info) => (
          <span className="text-text-secondary text-sm">
            {formatDate(info.getValue())}
          </span>
        ),
      }),
    ],
    []
  );

  return (
    <div className="rounded-lg border border-border-primary bg-bg-secondary overflow-hidden">
      <DataTable
        data={leads}
        columns={columns}
        onRowClick={onRowClick}
        emptyTitle="No leads"
        emptyDescription="No leads match your current filters."
      />
    </div>
  );
}
