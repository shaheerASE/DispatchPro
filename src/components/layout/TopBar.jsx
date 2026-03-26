import { useState, useEffect } from 'react';
import { Search, Bell, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

export default function TopBar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [lastUpdated] = useState(new Date());
  const [timeAgo, setTimeAgo] = useState('just now');
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeAgo(formatDistanceToNow(lastUpdated, { addSuffix: true }));
    }, 10000);
    return () => clearInterval(interval);
  }, [lastUpdated]);

  function handleSearch(e) {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/calls?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  }

  return (
    <header className="h-16 border-b border-border-primary bg-bg-secondary/80 backdrop-blur-sm flex items-center justify-between px-6 shrink-0">
      {/* Search */}
      <form onSubmit={handleSearch} className="relative w-80">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
        <input
          type="text"
          placeholder="Search calls, leads..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-bg-tertiary border border-border-primary rounded-lg pl-9 pr-4 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-blue/50 focus:border-accent-blue/50"
        />
      </form>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <span className="text-xs text-text-tertiary flex items-center gap-1.5">
          <RefreshCw size={12} />
          Updated {timeAgo}
        </span>
        <button
          className="relative p-2 rounded-lg text-text-secondary hover:bg-bg-tertiary transition-colors"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent-red" />
        </button>
      </div>
    </header>
  );
}
