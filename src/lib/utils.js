import { format, formatDistanceToNow, parseISO } from 'date-fns';

export function formatDuration(seconds) {
  if (!seconds || seconds === 0) return '0s';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}s`;
  return `${m}m ${s}s`;
}

export function formatPhone(phone) {
  if (!phone) return '—';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11 && cleaned.startsWith('1')) {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  if (cleaned.length === 10) {
    return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
}

export function maskPhone(phone) {
  if (!phone) return '—';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length >= 10) {
    return `+1 •••• ${cleaned.slice(-4)}`;
  }
  return `•••• ${cleaned.slice(-4)}`;
}

export function formatCurrency(cents) {
  if (cents == null) return '$0.00';
  return `$${(cents / 100).toFixed(2)}`;
}

export function formatCurrencyDollars(dollars) {
  return `$${dollars.toFixed(2)}`;
}

export function formatDate(date) {
  if (!date) return '—';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM d, h:mm a');
}

export function formatDateShort(date) {
  if (!date) return '—';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM d, yyyy');
}

export function timeAgo(date) {
  if (!date) return '';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}

export function getLeadScoreColor(score) {
  if (score >= 8) return 'text-accent-red';
  if (score >= 6) return 'text-accent-orange';
  return 'text-text-secondary';
}

export function getLeadScoreBg(score) {
  if (score >= 8) return 'bg-accent-red/15';
  if (score >= 6) return 'bg-accent-orange/15';
  return 'bg-bg-tertiary';
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function percentChange(current, previous) {
  if (!previous || previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}
