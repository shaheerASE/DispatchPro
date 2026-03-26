export const CALL_STATUSES = {
  queued: { label: 'Queued', color: 'text-text-secondary', bg: 'bg-bg-tertiary' },
  ringing: { label: 'Ringing', color: 'text-accent-yellow', bg: 'bg-accent-yellow/15' },
  in_progress: { label: 'In Progress', color: 'text-accent-cyan', bg: 'bg-accent-cyan/15' },
  completed: { label: 'Completed', color: 'text-accent-green', bg: 'bg-accent-green/15' },
  failed: { label: 'Failed', color: 'text-accent-red', bg: 'bg-accent-red/15' },
  no_answer: { label: 'No Answer', color: 'text-accent-yellow', bg: 'bg-accent-yellow/15' },
  voicemail: { label: 'Voicemail', color: 'text-accent-orange', bg: 'bg-accent-orange/15' },
};

export const CALL_OUTCOMES = {
  interested: { label: 'Interested', color: 'text-accent-green', bg: 'bg-accent-green/15' },
  not_interested: { label: 'Not Interested', color: 'text-text-secondary', bg: 'bg-bg-tertiary' },
  callback_requested: { label: 'Callback', color: 'text-accent-blue', bg: 'bg-accent-blue/15' },
  dnc_requested: { label: 'DNC', color: 'text-accent-red', bg: 'bg-accent-red/15' },
  voicemail_left: { label: 'Voicemail Left', color: 'text-accent-orange', bg: 'bg-accent-orange/15' },
  no_answer: { label: 'No Answer', color: 'text-accent-yellow', bg: 'bg-accent-yellow/15' },
  wrong_number: { label: 'Wrong Number', color: 'text-text-tertiary', bg: 'bg-bg-tertiary' },
};

export const LEAD_STAGES = {
  new: { label: 'New Lead', color: 'text-text-secondary', bg: 'bg-bg-tertiary', accent: '#8888a8' },
  qualified: { label: 'Qualified', color: 'text-accent-blue', bg: 'bg-accent-blue/15', accent: '#4f7cff' },
  callback_scheduled: { label: 'Callback Scheduled', color: 'text-accent-purple', bg: 'bg-accent-purple/15', accent: '#a78bfa' },
  contacted: { label: 'Contacted', color: 'text-accent-cyan', bg: 'bg-accent-cyan/15', accent: '#22d3ee' },
  negotiating: { label: 'Negotiating', color: 'text-accent-orange', bg: 'bg-accent-orange/15', accent: '#fb923c' },
  closed_won: { label: 'Closed Won', color: 'text-accent-green', bg: 'bg-accent-green/15', accent: '#34d399' },
  closed_lost: { label: 'Closed Lost', color: 'text-accent-red', bg: 'bg-accent-red/15', accent: '#f87171' },
};

export const LEAD_STAGE_ORDER = [
  'new',
  'qualified',
  'callback_scheduled',
  'contacted',
  'negotiating',
  'closed_won',
  'closed_lost',
];

export const CAMPAIGN_STATUSES = {
  draft: { label: 'Draft', color: 'text-text-secondary', bg: 'bg-bg-tertiary' },
  active: { label: 'Active', color: 'text-accent-green', bg: 'bg-accent-green/15' },
  paused: { label: 'Paused', color: 'text-accent-yellow', bg: 'bg-accent-yellow/15' },
  completed: { label: 'Completed', color: 'text-accent-blue', bg: 'bg-accent-blue/15' },
  cancelled: { label: 'Cancelled', color: 'text-accent-red', bg: 'bg-accent-red/15' },
};

export const TRUCK_TYPES = ['Dry Van', 'Reefer', 'Flatbed', 'Box Truck', 'Other'];

export const TIMEZONES = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Phoenix',
  'America/Anchorage',
  'Pacific/Honolulu',
];

export const COST_RATES = {
  vapi: 0.05,
  llm: 0.02,
  voice: 0.03,
  telephony: 0.02,
};
