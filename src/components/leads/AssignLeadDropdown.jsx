import { useState, useRef, useEffect } from 'react';
import { ChevronDown, User } from 'lucide-react';
import { useProfiles } from '../../hooks/useProfiles';
import { cn } from '../../lib/utils';

export default function AssignLeadDropdown({ currentAssignee, onAssign }) {
  const { data: profiles = [] } = useProfiles();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isOpen]);

  const current = profiles.find((p) => p.id === currentAssignee);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg border border-border-primary bg-bg-secondary px-3 py-1.5 text-sm text-text-primary hover:bg-bg-tertiary transition-colors"
      >
        {current ? (
          <>
            {current.avatar_url ? (
              <img
                src={current.avatar_url}
                alt={current.full_name}
                className="h-5 w-5 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-blue/20 text-accent-blue text-[10px] font-bold">
                {current.full_name?.[0] || '?'}
              </span>
            )}
            <span className="truncate max-w-[120px]">{current.full_name}</span>
          </>
        ) : (
          <>
            <User size={14} className="text-text-tertiary" />
            <span className="text-text-secondary">Unassigned</span>
          </>
        )}
        <ChevronDown size={14} className="text-text-tertiary" />
      </button>

      {isOpen && (
        <div className="absolute z-30 mt-1 w-56 rounded-lg border border-border-primary bg-bg-secondary shadow-xl shadow-black/30 py-1 max-h-60 overflow-y-auto">
          {/* Unassign option */}
          <button
            type="button"
            onClick={() => {
              onAssign(null);
              setIsOpen(false);
            }}
            className={cn(
              'flex w-full items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:bg-bg-tertiary transition-colors',
              !currentAssignee && 'bg-bg-tertiary'
            )}
          >
            <User size={14} className="text-text-tertiary" />
            <span>Unassigned</span>
          </button>

          {profiles.map((profile) => (
            <button
              key={profile.id}
              type="button"
              onClick={() => {
                onAssign(profile.id);
                setIsOpen(false);
              }}
              className={cn(
                'flex w-full items-center gap-2 px-3 py-2 text-sm text-text-primary hover:bg-bg-tertiary transition-colors',
                currentAssignee === profile.id && 'bg-bg-tertiary'
              )}
            >
              {profile.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  className="h-5 w-5 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-blue/20 text-accent-blue text-[10px] font-bold">
                  {profile.full_name?.[0] || '?'}
                </span>
              )}
              <span>{profile.full_name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
