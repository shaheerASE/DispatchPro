import { useEffect, useRef, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import Card from './Card';

export default function StatCard({ label, value, subtext, delta, icon: Icon, format = 'number' }) {
  const [displayValue, setDisplayValue] = useState(0);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (format !== 'number' || animatedRef.current) {
      setDisplayValue(value);
      return;
    }
    animatedRef.current = true;
    const numValue = typeof value === 'number' ? value : parseFloat(value) || 0;
    const duration = 600;
    const steps = 30;
    const increment = numValue / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, numValue);
      setDisplayValue(Math.round(current));
      if (step >= steps) {
        setDisplayValue(numValue);
        clearInterval(timer);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value, format]);

  const isPositive = delta > 0;
  const isNegative = delta < 0;

  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-text-secondary mb-1">{label}</p>
          <p className="text-2xl font-bold font-mono text-text-primary">
            {format === 'number' ? displayValue : value}
          </p>
          {subtext && (
            <p className="text-xs text-text-secondary mt-1">{subtext}</p>
          )}
        </div>
        {Icon && (
          <div className="rounded-lg bg-bg-tertiary p-2">
            <Icon size={20} className="text-text-secondary" />
          </div>
        )}
      </div>
      {delta != null && (
        <div className={cn('flex items-center gap-1 mt-2 text-xs font-medium', isPositive ? 'text-accent-green' : isNegative ? 'text-accent-red' : 'text-text-secondary')}>
          {isPositive ? <TrendingUp size={14} /> : isNegative ? <TrendingDown size={14} /> : null}
          <span>{isPositive ? '+' : ''}{delta.toFixed(1)}% vs yesterday</span>
        </div>
      )}
    </Card>
  );
}
