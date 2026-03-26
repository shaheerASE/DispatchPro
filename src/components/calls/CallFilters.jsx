import { useState, useRef, useEffect } from 'react';
import { Search, Filter, Calendar, X } from 'lucide-react';
import { CALL_OUTCOMES, TRUCK_TYPES } from '../../lib/constants';

const DATE_PRESETS = [
  { label: 'Today', getValue: () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    return { dateFrom: start, dateTo: now.toISOString() };
  }},
  { label: 'Last 7 Days', getValue: () => {
    const now = new Date();
    const start = new Date(now);
    start.setDate(start.getDate() - 7);
    return { dateFrom: start.toISOString(), dateTo: now.toISOString() };
  }},
  { label: 'Last 30 Days', getValue: () => {
    const now = new Date();
    const start = new Date(now);
    start.setDate(start.getDate() - 30);
    return { dateFrom: start.toISOString(), dateTo: now.toISOString() };
  }},
];

export default function CallFilters({ filters, setFilters, campaigns = [] }) {
  const [showOutcomes, setShowOutcomes] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const outcomeRef = useRef(null);
  const dateRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (outcomeRef.current && !outcomeRef.current.contains(e.target)) {
        setShowOutcomes(false);
      }
      if (dateRef.current && !dateRef.current.contains(e.target)) {
        setShowDatePicker(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOutcome = (key) => {
    const current = filters.outcomes || [];
    const next = current.includes(key)
      ? current.filter((o) => o !== key)
      : [...current, key];
    setFilters({ ...filters, outcomes: next });
  };

  const setDatePreset = (preset) => {
    const { dateFrom, dateTo } = preset.getValue();
    setFilters({ ...filters, dateFrom, dateTo });
    setShowDatePicker(false);
  };

  const clearFilters = () => {
    setFilters({
      dateFrom: '',
      dateTo: '',
      outcomes: [],
      truckType: '',
      campaignId: '',
      search: '',
    });
  };

  const hasActiveFilters =
    filters.dateFrom ||
    filters.dateTo ||
    filters.outcomes?.length > 0 ||
    filters.truckType ||
    filters.campaignId ||
    filters.search;

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border-primary bg-bg-secondary p-4">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px]">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
        <input
          type="text"
          placeholder="Search phone or name..."
          value={filters.search || ''}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="w-full rounded-lg border border-border-primary bg-bg-tertiary py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
        />
      </div>

      {/* Date Range */}
      <div className="relative" ref={dateRef}>
        <button
          onClick={() => setShowDatePicker(!showDatePicker)}
          className="flex items-center gap-2 rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          <Calendar size={16} />
          {filters.dateFrom ? 'Date Set' : 'Date Range'}
        </button>
        {showDatePicker && (
          <div className="absolute top-full left-0 z-20 mt-1 w-64 rounded-xl border border-border-primary bg-bg-secondary p-3 shadow-xl">
            <div className="space-y-1">
              {DATE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setDatePreset(preset)}
                  className="w-full rounded-lg px-3 py-2 text-left text-sm text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="mt-3 border-t border-border-primary pt-3">
              <p className="mb-2 text-xs font-medium text-text-tertiary uppercase">Custom Range</p>
              <div className="space-y-2">
                <input
                  type="date"
                  value={filters.dateFrom ? filters.dateFrom.slice(0, 10) : ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      dateFrom: e.target.value ? new Date(e.target.value).toISOString() : '',
                    })
                  }
                  className="w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-1.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
                />
                <input
                  type="date"
                  value={filters.dateTo ? filters.dateTo.slice(0, 10) : ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      dateTo: e.target.value
                        ? new Date(e.target.value + 'T23:59:59').toISOString()
                        : '',
                    })
                  }
                  className="w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-1.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Outcome Multi-select */}
      <div className="relative" ref={outcomeRef}>
        <button
          onClick={() => setShowOutcomes(!showOutcomes)}
          className="flex items-center gap-2 rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          <Filter size={16} />
          Outcome
          {filters.outcomes?.length > 0 && (
            <span className="rounded-full bg-accent-blue/20 px-1.5 py-0.5 text-xs text-accent-blue">
              {filters.outcomes.length}
            </span>
          )}
        </button>
        {showOutcomes && (
          <div className="absolute top-full left-0 z-20 mt-1 w-52 rounded-xl border border-border-primary bg-bg-secondary p-2 shadow-xl">
            {Object.entries(CALL_OUTCOMES).map(([key, outcome]) => (
              <label
                key={key}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors"
              >
                <input
                  type="checkbox"
                  checked={filters.outcomes?.includes(key) || false}
                  onChange={() => toggleOutcome(key)}
                  className="rounded border-border-primary bg-bg-tertiary text-accent-blue focus:ring-accent-blue/50"
                />
                <span className={outcome.color}>{outcome.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Truck Type */}
      <select
        value={filters.truckType || ''}
        onChange={(e) => setFilters({ ...filters, truckType: e.target.value })}
        className="rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
      >
        <option value="">All Truck Types</option>
        {TRUCK_TYPES.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      {/* Campaign */}
      <select
        value={filters.campaignId || ''}
        onChange={(e) => setFilters({ ...filters, campaignId: e.target.value })}
        className="rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
      >
        <option value="">All Campaigns</option>
        {campaigns.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {/* Clear */}
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-accent-red hover:bg-accent-red/10 transition-colors"
        >
          <X size={14} />
          Clear
        </button>
      )}
    </div>
  );
}
