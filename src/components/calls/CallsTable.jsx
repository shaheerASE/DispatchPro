import { createColumnHelper } from '@tanstack/react-table';
import DataTable from '../ui/DataTable';
import Badge from '../ui/Badge';
import { formatDate, formatPhone, formatDuration, getLeadScoreColor } from '../../lib/utils';
import { CALL_OUTCOMES } from '../../lib/constants';

const columnHelper = createColumnHelper();

const OUTCOME_VARIANT_MAP = {
  interested: 'success',
  not_interested: 'default',
  callback_requested: 'info',
  dnc_requested: 'danger',
  voicemail_left: 'warning',
  no_answer: 'yellow',
  wrong_number: 'default',
};

const columns = [
  columnHelper.accessor('created_at', {
    header: 'Date/Time',
    cell: (info) => (
      <span className="text-text-primary">{formatDate(info.getValue())}</span>
    ),
  }),
  columnHelper.accessor('customer_phone', {
    header: 'Phone',
    cell: (info) => (
      <span className="font-mono text-text-primary">{formatPhone(info.getValue())}</span>
    ),
  }),
  columnHelper.accessor('customer_name', {
    header: 'Name',
    cell: (info) => (
      <span className="text-text-primary">{info.getValue() || '\u2014'}</span>
    ),
  }),
  columnHelper.accessor('duration_seconds', {
    header: 'Duration',
    cell: (info) => (
      <span className="text-text-secondary">{formatDuration(info.getValue())}</span>
    ),
  }),
  columnHelper.accessor('outcome', {
    header: 'Outcome',
    cell: (info) => {
      const value = info.getValue();
      const outcome = CALL_OUTCOMES[value];
      if (!outcome) return <span className="text-text-tertiary">{'\u2014'}</span>;
      return (
        <Badge variant={OUTCOME_VARIANT_MAP[value] || 'default'}>
          {outcome.label}
        </Badge>
      );
    },
  }),
  columnHelper.accessor('lead_score', {
    header: 'Lead Score',
    cell: (info) => {
      const score = info.getValue();
      if (score == null) return <span className="text-text-tertiary">{'\u2014'}</span>;
      return (
        <span className={`font-semibold ${getLeadScoreColor(score)}`}>
          {score}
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
  columnHelper.accessor('campaigns', {
    header: 'Campaign',
    cell: (info) => {
      const campaign = info.getValue();
      return (
        <span className="text-text-secondary">{campaign?.name || '\u2014'}</span>
      );
    },
    enableSorting: false,
  }),
  columnHelper.display({
    id: 'actions',
    header: '',
    cell: () => (
      <button className="rounded-lg px-2 py-1 text-xs text-text-tertiary hover:bg-bg-tertiary hover:text-text-primary transition-colors">
        View
      </button>
    ),
  }),
];

export default function CallsTable({ data, onRowClick }) {
  return (
    <div className="rounded-xl border border-border-primary bg-bg-secondary overflow-hidden">
      <DataTable
        data={data}
        columns={columns}
        onRowClick={onRowClick}
        emptyTitle="No calls found"
        emptyDescription="No calls match your current filters."
      />
    </div>
  );
}
