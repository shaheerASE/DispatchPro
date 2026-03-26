import { useState } from 'react';
import { COST_RATES } from '../../lib/constants';
import { formatCurrencyDollars } from '../../lib/utils';

const US_COLD_CALLER_SALARY = 3500;

export default function CostCalculator() {
  const [callsPerDay, setCallsPerDay] = useState(100);
  const [avgDuration, setAvgDuration] = useState(2);
  const [workingDays, setWorkingDays] = useState(22);

  const vapiCost = avgDuration * COST_RATES.vapi;
  const llmCost = avgDuration * COST_RATES.llm;
  const voiceCost = avgDuration * COST_RATES.voice;
  const telephonyCost = avgDuration * COST_RATES.telephony;
  const totalPerCall = vapiCost + llmCost + voiceCost + telephonyCost;
  const totalPerDay = totalPerCall * callsPerDay;
  const totalPerMonth = totalPerDay * workingDays;
  const salaryPercent = ((totalPerMonth / US_COLD_CALLER_SALARY) * 100).toFixed(1);

  const costRows = [
    { label: 'Vapi Platform', rate: COST_RATES.vapi, cost: vapiCost },
    { label: 'LLM (GPT)', rate: COST_RATES.llm, cost: llmCost },
    { label: 'Voice Synthesis', rate: COST_RATES.voice, cost: voiceCost },
    { label: 'Telephony', rate: COST_RATES.telephony, cost: telephonyCost },
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-text-secondary mb-1">Calls per Day</label>
          <input
            type="number"
            min={1}
            value={callsPerDay}
            onChange={(e) => setCallsPerDay(parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm font-mono focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          />
        </div>
        <div>
          <label className="block text-xs text-text-secondary mb-1">
            Avg Duration (minutes)
          </label>
          <input
            type="number"
            min={0.5}
            step={0.5}
            value={avgDuration}
            onChange={(e) => setAvgDuration(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm font-mono focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          />
        </div>
        <div>
          <label className="block text-xs text-text-secondary mb-1">
            Working Days / Month
          </label>
          <input
            type="number"
            min={1}
            max={31}
            value={workingDays}
            onChange={(e) => setWorkingDays(parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm font-mono focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          />
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="rounded-lg border border-border-primary bg-bg-tertiary overflow-hidden">
        <div className="px-4 py-3 border-b border-border-primary">
          <h3 className="text-sm font-medium text-text-primary">Per-Call Breakdown</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-primary">
              <th className="px-4 py-2 text-left text-xs font-medium text-text-secondary uppercase">
                Component
              </th>
              <th className="px-4 py-2 text-right text-xs font-medium text-text-secondary uppercase">
                Rate / min
              </th>
              <th className="px-4 py-2 text-right text-xs font-medium text-text-secondary uppercase">
                Per Call
              </th>
            </tr>
          </thead>
          <tbody>
            {costRows.map((row) => (
              <tr key={row.label} className="border-b border-border-primary/50">
                <td className="px-4 py-2 text-sm text-text-primary">{row.label}</td>
                <td className="px-4 py-2 text-sm text-text-secondary text-right font-mono">
                  {formatCurrencyDollars(row.rate)}
                </td>
                <td className="px-4 py-2 text-sm text-text-primary text-right font-mono">
                  {formatCurrencyDollars(row.cost)}
                </td>
              </tr>
            ))}
            <tr className="bg-bg-primary/50">
              <td className="px-4 py-2 text-sm font-semibold text-text-primary">Total</td>
              <td className="px-4 py-2 text-sm text-text-secondary text-right font-mono">
                {formatCurrencyDollars(
                  COST_RATES.vapi + COST_RATES.llm + COST_RATES.voice + COST_RATES.telephony
                )}
              </td>
              <td className="px-4 py-2 text-sm font-semibold text-accent-blue text-right font-mono">
                {formatCurrencyDollars(totalPerCall)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-border-primary bg-bg-tertiary p-4 text-center">
          <p className="text-xs text-text-secondary mb-1">Per Call</p>
          <p className="text-xl font-bold font-mono text-text-primary">
            {formatCurrencyDollars(totalPerCall)}
          </p>
        </div>
        <div className="rounded-lg border border-border-primary bg-bg-tertiary p-4 text-center">
          <p className="text-xs text-text-secondary mb-1">Per Day</p>
          <p className="text-xl font-bold font-mono text-text-primary">
            {formatCurrencyDollars(totalPerDay)}
          </p>
        </div>
        <div className="rounded-lg border border-border-primary bg-bg-tertiary p-4 text-center">
          <p className="text-xs text-text-secondary mb-1">Per Month</p>
          <p className="text-xl font-bold font-mono text-accent-green">
            {formatCurrencyDollars(totalPerMonth)}
          </p>
        </div>
      </div>

      {/* Salary Comparison */}
      <div className="rounded-lg border border-accent-blue/30 bg-accent-blue/5 p-4">
        <p className="text-sm text-text-primary">
          This is equivalent to{' '}
          <span className="font-bold font-mono text-accent-blue">{salaryPercent}%</span>{' '}
          of a US cold caller's monthly salary ({formatCurrencyDollars(US_COLD_CALLER_SALARY)}/month).
        </p>
        <p className="text-xs text-text-secondary mt-1">
          {callsPerDay * workingDays} calls/month at {avgDuration} min avg = {(callsPerDay * workingDays * avgDuration).toLocaleString()} total minutes
        </p>
      </div>
    </div>
  );
}
