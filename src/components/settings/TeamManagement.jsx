import { useState } from 'react';
import { useProfiles } from '../../hooks/useProfiles';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const ROLES = ['admin', 'manager', 'closer'];
const ROLE_BADGE_VARIANT = {
  admin: 'danger',
  manager: 'info',
  closer: 'default',
};

export default function TeamManagement() {
  const { data: profiles, isLoading } = useProfiles();
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('closer');

  function handleInvite(e) {
    e.preventDefault();
    if (!inviteEmail) return;
    // In a real app, this would send an invitation email via API
    alert(`Invitation sent to ${inviteEmail} as ${inviteRole}`);
    setInviteEmail('');
    setInviteRole('closer');
  }

  function handleRoleChange(profileId, newRole) {
    // In a real app, this would update the profile role via API
    console.log(`Changed role for ${profileId} to ${newRole}`);
  }

  function handleRemove(profile) {
    if (
      window.confirm(
        `Remove ${profile.full_name || profile.email} from the team? This action cannot be undone.`
      )
    ) {
      // In a real app, this would remove the profile via API
      console.log(`Removed ${profile.id}`);
    }
  }

  function getInitials(name) {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  return (
    <div className="space-y-6">
      {/* Invite form */}
      <form onSubmit={handleInvite} className="flex flex-col sm:flex-row items-start sm:items-end gap-3">
        <div className="flex-1 w-full sm:w-auto">
          <label className="block text-xs text-text-secondary mb-1">Email Address</label>
          <input
            type="email"
            placeholder="teammate@company.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary placeholder:text-text-secondary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          />
        </div>
        <div className="w-full sm:w-40">
          <label className="block text-xs text-text-secondary mb-1">Role</label>
          <select
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          >
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit" variant="primary" size="md">
          Send Invite
        </Button>
      </form>

      {/* Team table */}
      <div className="rounded-lg border border-border-primary bg-bg-secondary overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-text-secondary">Loading team members...</div>
        ) : !profiles?.length ? (
          <div className="p-8 text-center text-text-secondary">No team members found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-primary">
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Member
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {profiles.map((profile, i) => {
                  const role = profile.role || 'closer';
                  return (
                    <tr
                      key={profile.id}
                      className={`border-b border-border-primary/50 ${
                        i % 2 === 0 ? 'bg-transparent' : 'bg-bg-tertiary/30'
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent-blue/15 text-accent-blue flex items-center justify-center text-xs font-medium">
                            {getInitials(profile.full_name)}
                          </div>
                          <span className="text-sm font-medium text-text-primary">
                            {profile.full_name || 'Unnamed'}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {profile.email || '—'}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={role}
                          onChange={(e) => handleRoleChange(profile.id, e.target.value)}
                          className="px-2 py-1 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary text-xs focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>
                              {r.charAt(0).toUpperCase() + r.slice(1)}
                            </option>
                          ))}
                        </select>
                        <Badge variant={ROLE_BADGE_VARIANT[role]} className="ml-2">
                          {role}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemove(profile)}
                          className="text-accent-red hover:text-accent-red/80"
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
