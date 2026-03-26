import { cn } from '../../lib/utils';

export default function Badge({ children, className, variant = 'default', ...props }) {
  const variants = {
    default: 'bg-bg-tertiary text-text-secondary',
    success: 'bg-accent-green/15 text-accent-green',
    danger: 'bg-accent-red/15 text-accent-red',
    warning: 'bg-accent-orange/15 text-accent-orange',
    info: 'bg-accent-blue/15 text-accent-blue',
    purple: 'bg-accent-purple/15 text-accent-purple',
    cyan: 'bg-accent-cyan/15 text-accent-cyan',
    yellow: 'bg-accent-yellow/15 text-accent-yellow',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variants[variant] || variants.default,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
