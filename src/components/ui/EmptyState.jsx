import { Inbox } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function EmptyState({ icon: Icon = Inbox, title, description, action, className }) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      <div className="rounded-2xl bg-bg-tertiary p-4 mb-4">
        <Icon size={32} className="text-text-tertiary" />
      </div>
      {title && <h3 className="text-lg font-medium text-text-primary mb-1">{title}</h3>}
      {description && <p className="text-sm text-text-secondary max-w-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
