import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Phone,
  Users,
  Megaphone,
  Settings,
  ChevronLeft,
  ChevronRight,
  Truck,
  LogOut,
} from 'lucide-react';
import { useAppStore } from '../../lib/store';
import { useAuth } from '../../hooks/useAuth';
import { cn } from '../../lib/utils';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/calls', label: 'Call Log', icon: Phone },
  { to: '/leads', label: 'Leads', icon: Users },
  { to: '/campaigns', label: 'Campaigns', icon: Megaphone },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useAppStore();
  const { profile, signOut } = useAuth();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen flex flex-col border-r border-border-primary bg-bg-secondary transition-all duration-200',
        sidebarOpen ? 'w-[250px]' : 'w-16'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border-primary shrink-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent-blue">
          <Truck size={18} className="text-white" />
        </div>
        {sidebarOpen && (
          <span className="text-lg font-bold text-text-primary tracking-tight">
            DispatchPro
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-accent-blue/15 text-accent-blue'
                  : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
              )
            }
          >
            <Icon size={20} className="shrink-0" />
            {sidebarOpen && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="border-t border-border-primary p-3 shrink-0">
        {sidebarOpen ? (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple text-sm font-bold shrink-0">
              {profile?.full_name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">
                {profile?.full_name || 'User'}
              </p>
              <p className="text-xs text-text-tertiary capitalize">
                {profile?.role || 'closer'}
              </p>
            </div>
            <button
              onClick={signOut}
              className="p-1.5 rounded-lg text-text-tertiary hover:bg-bg-tertiary hover:text-accent-red transition-colors"
              aria-label="Sign out"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-8 h-8 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple text-sm font-bold">
              {profile?.full_name?.charAt(0) || 'U'}
            </div>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors"
        aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
      >
        {sidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>
    </aside>
  );
}
