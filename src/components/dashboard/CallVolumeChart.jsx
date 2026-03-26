import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import Card, { CardHeader, CardTitle } from '../ui/Card';
import Skeleton from '../ui/Skeleton';
import { useCallVolumeChart } from '../../hooks/useDashboardStats';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-border-primary bg-bg-secondary px-3 py-2 shadow-lg">
      <p className="text-xs text-text-secondary mb-1">
        {label ? format(parseISO(label), 'MMM d, yyyy') : label}
      </p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-sm font-medium" style={{ color: entry.color }}>
          {entry.dataKey === 'total' ? 'Total Calls' : 'Interested'}: {entry.value}
        </p>
      ))}
    </div>
  );
}

export default function CallVolumeChart() {
  const { data, isLoading } = useCallVolumeChart();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Call Volume</CardTitle>
      </CardHeader>
      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-[280px] w-full" />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="totalGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8888a8" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#8888a8" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="interestedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f7cff" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#4f7cff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(136,136,168,0.1)" />
            <XAxis
              dataKey="date"
              tickFormatter={(val) => {
                try {
                  return format(parseISO(val), 'MMM d');
                } catch {
                  return val;
                }
              }}
              tick={{ fill: '#8888a8', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(136,136,168,0.2)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#8888a8', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="total"
              stroke="#8888a8"
              fill="url(#totalGradient)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="interested"
              stroke="#4f7cff"
              fill="url(#interestedGradient)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
