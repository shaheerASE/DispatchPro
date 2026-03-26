import { useState, useCallback } from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';
import { useAppStore } from '../lib/store';
import { useLeads } from '../hooks/useLeads';
import { cn } from '../lib/utils';
import LeadKanban from '../components/leads/LeadKanban';
import LeadTable from '../components/leads/LeadTable';
import LeadDetailModal from '../components/leads/LeadDetailModal';

export default function LeadsPage() {
  const leadsView = useAppStore((s) => s.leadsView);
  const setLeadsView = useAppStore((s) => s.setLeadsView);
  const [search, setSearch] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);

  const { data: leads = [] } = useLeads(search ? { search } : {});

  const handleCardClick = useCallback((lead) => {
    setSelectedLead(lead);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedLead(null);
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border-primary shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold text-text-primary">Lead Pipeline</h1>
          <span className="inline-flex items-center rounded-full bg-bg-tertiary px-2.5 py-0.5 text-xs font-medium text-text-secondary">
            {leads.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads..."
              className="rounded-lg border border-border-primary bg-bg-tertiary pl-9 pr-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-accent-blue w-64"
            />
          </div>

          {/* View Toggle */}
          <div className="flex items-center rounded-lg border border-border-primary bg-bg-tertiary p-0.5">
            <button
              onClick={() => setLeadsView('kanban')}
              className={cn(
                'rounded-md p-1.5 transition-colors',
                leadsView === 'kanban'
                  ? 'bg-bg-secondary text-text-primary shadow-sm'
                  : 'text-text-tertiary hover:text-text-secondary'
              )}
              aria-label="Kanban view"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setLeadsView('table')}
              className={cn(
                'rounded-md p-1.5 transition-colors',
                leadsView === 'table'
                  ? 'bg-bg-secondary text-text-primary shadow-sm'
                  : 'text-text-tertiary hover:text-text-secondary'
              )}
              aria-label="Table view"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden p-6">
        {leadsView === 'kanban' ? (
          <LeadKanban onCardClick={handleCardClick} search={search} />
        ) : (
          <LeadTable onRowClick={handleCardClick} search={search} />
        )}
      </div>

      {/* Detail Modal */}
      <LeadDetailModal
        lead={selectedLead}
        open={!!selectedLead}
        onClose={handleCloseModal}
      />
    </div>
  );
}
