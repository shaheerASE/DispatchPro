import { useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCalls } from '../hooks/useCalls';
import { useCampaigns } from '../hooks/useCampaigns';
import CallFilters from '../components/calls/CallFilters';
import CallsTable from '../components/calls/CallsTable';
import CallDetailDrawer from '../components/calls/CallDetailDrawer';
import { SkeletonTable } from '../components/ui/Skeleton';

function parseFiltersFromParams(searchParams) {
  return {
    dateFrom: searchParams.get('dateFrom') || '',
    dateTo: searchParams.get('dateTo') || '',
    outcomes: searchParams.get('outcomes')
      ? searchParams.get('outcomes').split(',').filter(Boolean)
      : [],
    truckType: searchParams.get('truckType') || '',
    campaignId: searchParams.get('campaignId') || '',
    search: searchParams.get('search') || '',
  };
}

function filtersToParams(filters) {
  const params = {};
  if (filters.dateFrom) params.dateFrom = filters.dateFrom;
  if (filters.dateTo) params.dateTo = filters.dateTo;
  if (filters.outcomes?.length) params.outcomes = filters.outcomes.join(',');
  if (filters.truckType) params.truckType = filters.truckType;
  if (filters.campaignId) params.campaignId = filters.campaignId;
  if (filters.search) params.search = filters.search;
  return params;
}

export default function CallsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCall, setSelectedCall] = useState(null);

  const filters = useMemo(() => parseFiltersFromParams(searchParams), [searchParams]);

  const setFilters = useCallback(
    (newFilters) => {
      setSearchParams(filtersToParams(newFilters), { replace: true });
    },
    [setSearchParams]
  );

  const queryFilters = useMemo(() => {
    const qf = {};
    if (filters.dateFrom) qf.dateFrom = filters.dateFrom;
    if (filters.dateTo) qf.dateTo = filters.dateTo;
    if (filters.outcomes?.length) qf.outcomes = filters.outcomes;
    if (filters.truckType) qf.truckType = filters.truckType;
    if (filters.campaignId) qf.campaignId = filters.campaignId;
    if (filters.search) qf.search = filters.search;
    return qf;
  }, [filters]);

  const { data: calls, isLoading: callsLoading } = useCalls(queryFilters);
  const { data: campaigns } = useCampaigns();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Call Log</h1>
          <p className="mt-1 text-sm text-text-secondary">
            {callsLoading
              ? 'Loading calls...'
              : `${calls?.length || 0} total calls`}
          </p>
        </div>
      </div>

      {/* Filters */}
      <CallFilters
        filters={filters}
        setFilters={setFilters}
        campaigns={campaigns || []}
      />

      {/* Table */}
      {callsLoading ? (
        <div className="rounded-xl border border-border-primary bg-bg-secondary p-4">
          <SkeletonTable rows={8} cols={9} />
        </div>
      ) : (
        <CallsTable data={calls || []} onRowClick={setSelectedCall} />
      )}

      {/* Detail Drawer */}
      <CallDetailDrawer
        call={selectedCall}
        open={!!selectedCall}
        onClose={() => setSelectedCall(null)}
      />
    </div>
  );
}
