import { useState } from 'react';
import { TIMEZONES } from '../../lib/constants';
import Button from '../ui/Button';

const defaultSettings = {
  calling_window_start: '09:00',
  calling_window_end: '17:00',
  timezone: 'America/New_York',
  blackout_dates: [],
  max_calls_per_number: 3,
  cooldown_period_hours: 24,
};

export default function CallingHoursForm() {
  const [settings, setSettings] = useState(defaultSettings);
  const [newBlackoutDate, setNewBlackoutDate] = useState('');
  const [saved, setSaved] = useState(false);

  function updateField(field, value) {
    setSettings((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  }

  function addBlackoutDate() {
    if (!newBlackoutDate) return;
    if (settings.blackout_dates.includes(newBlackoutDate)) return;
    updateField('blackout_dates', [...settings.blackout_dates, newBlackoutDate].sort());
    setNewBlackoutDate('');
  }

  function removeBlackoutDate(date) {
    updateField(
      'blackout_dates',
      settings.blackout_dates.filter((d) => d !== date)
    );
  }

  function handleSave() {
    // In a real app this would persist to an API/database
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Calling Window */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-text-primary">Calling Window</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-text-secondary mb-1">Start Time</label>
            <input
              type="time"
              value={settings.calling_window_start}
              onChange={(e) => updateField('calling_window_start', e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
            />
          </div>
          <div>
            <label className="block text-xs text-text-secondary mb-1">End Time</label>
            <input
              type="time"
              value={settings.calling_window_end}
              onChange={(e) => updateField('calling_window_end', e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
            />
          </div>
        </div>
      </div>

      {/* Timezone */}
      <div>
        <label className="block text-xs text-text-secondary mb-1">Timezone</label>
        <select
          value={settings.timezone}
          onChange={(e) => updateField('timezone', e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
        >
          {TIMEZONES.map((tz) => (
            <option key={tz} value={tz}>
              {tz.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </div>

      {/* Blackout Dates */}
      <div className="space-y-2">
        <label className="block text-xs text-text-secondary">Blackout Dates</label>
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={newBlackoutDate}
            onChange={(e) => setNewBlackoutDate(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          />
          <Button variant="secondary" size="sm" onClick={addBlackoutDate}>
            Add
          </Button>
        </div>
        {settings.blackout_dates.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {settings.blackout_dates.map((date) => (
              <span
                key={date}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-tertiary text-text-secondary text-xs border border-border-primary"
              >
                {date}
                <button
                  onClick={() => removeBlackoutDate(date)}
                  className="text-text-secondary hover:text-accent-red transition-colors"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Call Limits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-text-secondary mb-1">
            Max Calls Per Number (per 7 days)
          </label>
          <input
            type="number"
            min={1}
            max={20}
            value={settings.max_calls_per_number}
            onChange={(e) => updateField('max_calls_per_number', parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          />
        </div>
        <div>
          <label className="block text-xs text-text-secondary mb-1">
            Cooldown Period (hours)
          </label>
          <input
            type="number"
            min={1}
            max={168}
            value={settings.cooldown_period_hours}
            onChange={(e) => updateField('cooldown_period_hours', parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          />
        </div>
      </div>

      {/* Save */}
      <div className="flex items-center gap-3">
        <Button variant="primary" onClick={handleSave}>
          Save Settings
        </Button>
        {saved && (
          <span className="text-sm text-accent-green">Settings saved successfully.</span>
        )}
      </div>
    </div>
  );
}
