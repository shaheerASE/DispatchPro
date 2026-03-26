import { cn } from '../../lib/utils';

export default function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  ...props
}) {
  const variants = {
    primary: 'bg-accent-blue hover:bg-accent-blue/80 text-white',
    secondary: 'bg-bg-tertiary hover:bg-bg-hover text-text-primary border border-border-primary',
    ghost: 'hover:bg-bg-tertiary text-text-secondary hover:text-text-primary',
    danger: 'bg-accent-red hover:bg-accent-red/80 text-white',
    success: 'bg-accent-green hover:bg-accent-green/80 text-white',
  };

  const sizes = {
    sm: 'px-2.5 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}
