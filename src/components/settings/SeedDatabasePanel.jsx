import { useState } from 'react';
import { Database, Trash2, AlertTriangle } from 'lucide-react';
import { seedDatabase, clearDatabase } from '../../lib/seedDatabase';
import Button from '../ui/Button';

export default function SeedDatabasePanel() {
  const [seeding, setSeeding] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [log, setLog] = useState(null);

  const handleSeed = async () => {
    setSeeding(true);
    setLog(null);
    try {
      const results = await seedDatabase();
      setLog({
        type: results.errors.length > 0 ? 'warning' : 'success',
        message: `Seeded: ${results.campaigns} campaigns, ${results.calls} calls, ${results.leads} leads, ${results.campaignLeads} campaign leads, ${results.dnc} DNC entries.`,
        errors: results.errors,
      });
    } catch (err) {
      setLog({ type: 'error', message: err.message, errors: [] });
    } finally {
      setSeeding(false);
    }
  };

  const handleClear = async () => {
    if (!window.confirm('This will DELETE all data from campaigns, calls, leads, campaign_leads, and dnc_list. Are you sure?')) return;
    setClearing(true);
    setLog(null);
    try {
      const result = await clearDatabase();
      setLog({
        type: result.cleared ? 'success' : 'warning',
        message: result.cleared ? 'All data cleared successfully.' : 'Cleared with some errors.',
        errors: result.errors,
      });
    } catch (err) {
      setLog({ type: 'error', message: err.message, errors: [] });
    } finally {
      setClearing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 p-4 rounded-lg bg-accent-orange/10 border border-accent-orange/20">
        <AlertTriangle className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-accent-orange">Development Only</p>
          <p className="text-xs text-text-secondary mt-1">
            These tools insert or delete test data in your database. Only use during development and testing.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Seed Button */}
        <div className="p-5 rounded-lg border border-border-primary bg-bg-secondary">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-5 h-5 text-accent-blue" />
            <h3 className="text-sm font-semibold text-text-primary">Seed Database</h3>
          </div>
          <p className="text-xs text-text-secondary mb-4">
            Insert 3 campaigns, 60 calls, 25 leads, 15 campaign leads, and 5 DNC entries with realistic trucking industry data.
          </p>
          <Button onClick={handleSeed} loading={seeding} disabled={clearing}>
            {seeding ? 'Seeding...' : 'Seed Test Data'}
          </Button>
        </div>

        {/* Clear Button */}
        <div className="p-5 rounded-lg border border-border-primary bg-bg-secondary">
          <div className="flex items-center gap-2 mb-2">
            <Trash2 className="w-5 h-5 text-accent-red" />
            <h3 className="text-sm font-semibold text-text-primary">Clear Database</h3>
          </div>
          <p className="text-xs text-text-secondary mb-4">
            Delete all rows from campaigns, calls, leads, campaign_leads, and dnc_list. Profiles are preserved.
          </p>
          <Button variant="danger" onClick={handleClear} loading={clearing} disabled={seeding}>
            {clearing ? 'Clearing...' : 'Clear All Data'}
          </Button>
        </div>
      </div>

      {/* Log Output */}
      {log && (
        <div
          className={`p-4 rounded-lg border text-sm ${
            log.type === 'success'
              ? 'bg-accent-green/10 border-accent-green/20 text-accent-green'
              : log.type === 'warning'
                ? 'bg-accent-orange/10 border-accent-orange/20 text-accent-orange'
                : 'bg-accent-red/10 border-accent-red/20 text-accent-red'
          }`}
        >
          <p>{log.message}</p>
          {log.errors.length > 0 && (
            <ul className="mt-2 space-y-1 text-xs">
              {log.errors.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
