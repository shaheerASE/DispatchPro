import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import VapiCallWidget from '../vapi/VapiCallWidget';
import { useAppStore } from '../../lib/store';
import { useRealtimeSubscription } from '../../hooks/useRealtimeSubscription';
import { cn } from '../../lib/utils';

export default function AppLayout() {
  const { sidebarOpen } = useAppStore();
  useRealtimeSubscription();

  return (
    <div className="min-h-screen bg-bg-primary">
      <Sidebar />
      <div
        className={cn(
          'transition-all duration-200',
          sidebarOpen ? 'ml-[250px]' : 'ml-16'
        )}
      >
        <TopBar />
        <main className="p-6 page-enter">
          <Outlet />
        </main>
      </div>
      <VapiCallWidget />
    </div>
  );
}
