import { useState } from 'react';
import DNCManager from '../components/settings/DNCManager';
import CallingHoursForm from '../components/settings/CallingHoursForm';
import AgentScriptEditor from '../components/settings/AgentScriptEditor';
import CostCalculator from '../components/settings/CostCalculator';
import TeamManagement from '../components/settings/TeamManagement';
import SeedDatabasePanel from '../components/settings/SeedDatabasePanel';

const TABS = [
  { key: 'dnc', label: 'DNC Manager' },
  { key: 'hours', label: 'Calling Hours' },
  { key: 'script', label: 'AI Agent Script' },
  { key: 'cost', label: 'Cost Calculator' },
  { key: 'team', label: 'Team Management' },
  { key: 'seed', label: 'Dev Tools' },
];

const TAB_COMPONENTS = {
  dnc: DNCManager,
  hours: CallingHoursForm,
  script: AgentScriptEditor,
  cost: CostCalculator,
  team: TeamManagement,
  seed: SeedDatabasePanel,
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('dnc');

  const ActiveComponent = TAB_COMPONENTS[activeTab];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-sm text-text-secondary mt-1">
          Manage your calling configuration, scripts, and team.
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-border-primary">
        <div className="flex gap-0 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.key
                  ? 'text-accent-blue'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-blue rounded-t" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        <ActiveComponent />
      </div>
    </div>
  );
}
