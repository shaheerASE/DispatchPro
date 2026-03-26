# DispatchPro Development Guide

## Project Overview

DispatchPro is an AI-powered cold calling CRM platform built to manage campaigns, calls, and leads for outbound sales operations (primarily targeting trucking industry). It integrates with Vapi (AI voice calling) and Supabase for data persistence and authentication.

**Tech Stack:**
- **Frontend:** React 18+ with Vite, Tailwind CSS 4.x, TypeScript-ready
- **Backend:** Supabase (PostgreSQL) + Edge Functions (Deno/TypeScript)
- **State Management:** Zustand (UI state), TanStack React Query (server state)
- **Form Handling:** React Hook Form with Zod validation
- **UI Components:** Custom components with Lucide icons
- **Data Visualization:** Recharts
- **Tables:** TanStack React Table (Headless UI)
- **Drag & Drop:** @dnd-kit (for Kanban boards)
- **Notifications:** Sonner (toast library)
- **Routing:** React Router v6
- **CSV Parsing:** PapaParse (for bulk lead upload)
- **Third-party Integration:** Vapi (AI calling service)
- **MCP:** Supabase MCP server configured in `.mcp.json`

**Note:** `react`, `react-dom`, and `vite` are peer/implicit dependencies not listed in `package.json` but required. No devDependencies, no ESLint/Prettier/TypeScript config files exist yet. No CI/CD pipelines are configured.

## Routing Structure

Routes are defined in `src/App.jsx`:
- `/login` — Public login page
- `/` — Redirects to `/dashboard`
- `/dashboard` — Main dashboard (protected)
- `/calls` — Calls management (protected)
- `/leads` — Leads management (protected)
- `/campaigns` — Campaign list (protected)
- `/campaigns/:id` — Campaign detail (protected)
- `/settings` — Settings page (protected)
- `*` — 404 Not Found page

All protected routes are wrapped in `ProtectedRoute` which checks auth state via `useAuth()` and renders inside `AppLayout` (sidebar + topbar).

## Directory Structure

```
DispatchPro/
├── src/
│   ├── pages/              # Page components (routed via React Router)
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── CallsPage.jsx
│   │   ├── LeadsPage.jsx
│   │   ├── CampaignsPage.jsx
│   │   ├── CampaignDetailPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── components/         # Reusable components
│   │   ├── ui/            # Base UI components (Button, Card, Modal, etc.)
│   │   ├── layout/        # Layout components (Sidebar, TopBar, AppLayout)
│   │   ├── dashboard/     # Dashboard-specific components
│   │   ├── calls/         # CallsTable, CallDetailDrawer, CallFilters
│   │   ├── leads/         # LeadKanban, LeadTable, LeadCard, LeadDetailModal, AssignLeadDropdown
│   │   ├── campaigns/     # CampaignCard, CampaignDetail, CampaignProgress, CreateCampaignModal, CSVUploader
│   │   └── settings/      # AgentScriptEditor, CallingHoursForm, CostCalculator, DNCManager, TeamManagement
│   ├── hooks/             # Custom React hooks
│   │   ├── useAuth.js     # Authentication and profile management
│   │   ├── useCalls.js    # Call data fetching and mutations
│   │   ├── useLeads.js    # Lead data fetching and mutations
│   │   ├── useCampaigns.js # Campaign management
│   │   ├── useDashboardStats.js
│   │   ├── useProfiles.js
│   │   ├── useDNC.js      # Do Not Call list management
│   │   └── useRealtimeSubscription.js # Real-time updates via Supabase
│   ├── lib/
│   │   ├── supabase.js    # Supabase client initialization
│   │   ├── store.js       # Zustand global store (UI state)
│   │   ├── constants.js   # Enums, statuses, truck types, timezones
│   │   ├── utils.js       # Helper functions (formatting, date, etc.)
│   │   └── seedData.js    # Development seed data
│   ├── api/
│   │   └── webhooks/
│   │       └── vapi.js    # Vapi webhook endpoint (not used in current flow)
│   ├── App.jsx            # Main router setup
│   ├── main.jsx           # React entry point
│   └── index.css          # Global styles, Tailwind theme config
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql  # Complete database schema
│   └── functions/
│       └── vapi-webhook/
│           └── index.ts   # Deno Edge Function for Vapi webhooks
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite build configuration
├── index.html             # HTML entry point
└── .gitignore, .mcp.json, etc.
```

## Key Technology Patterns

### 1. Authentication Flow (Supabase Auth)

**Hook:** `useAuth()` (`src/hooks/useAuth.js`)

- Uses Supabase Auth Session management
- Extends auth.users with `profiles` table (extends Supabase auth.users by UUID foreign key)
- Provides: `user`, `profile`, `signIn()`, `signOut()`, `resetPassword()`
- Auto-triggers profile creation via PostgreSQL trigger `on_auth_user_created`
- Protected routes wrap components with `ProtectedRoute` (requires authenticated user)

```javascript
const { user, profile, loading, signIn, signOut, resetPassword } = useAuth();
```

### 2. Data Fetching & Caching (TanStack React Query)

**Pattern:** Query-based data fetching with automatic cache invalidation

- **Query Client Config:** `staleTime: 30s`, `retry: 1`, `refetchOnWindowFocus: false`
- **Hooks pattern:** Each domain (calls, leads, campaigns) has dedicated hooks
- **Query Keys:** `['calls', filters]`, `['leads', filters]`, `['campaigns']` for cache management
- **Mutations:** `useMutation` with `onSuccess` callback that invalidates related queries

```javascript
// Fetching
const { data: calls, isLoading, error } = useCalls({ dateFrom, dateTo, outcomes });

// Creating/updating
const updateLead = useUpdateLead();
updateLead.mutate({ id: leadId, ...updates });
```

### 3. Real-time Updates (Supabase Realtime)

**Hook:** `useRealtimeSubscription()` (`src/hooks/useRealtimeSubscription.js`)

- Subscribes to `postgres_changes` events on tables: `calls`, `leads`, `campaigns`
- Invalidates React Query cache on INSERT/UPDATE/DELETE
- Called once in `AppLayout` for app-wide real-time sync
- Tables must be added to Supabase realtime publication (see schema)

### 4. Global UI State (Zustand)

**Store:** `useAppStore()` (`src/lib/store.js`)

State managed:
- `sidebarOpen` (toggle sidebar)
- `leadsView` (kanban vs table)
- `activeModal` + `modalData` (modal state machine)

Lightweight, UI-only state; API data lives in React Query.

### 5. Form Validation (React Hook Form + Zod)

**Pattern:** Form components use `react-hook-form` with `@hookform/resolvers/zod` for schema validation

```javascript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({ name: z.string().min(1) });
const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
```

### 6. Data Filtering & Search

**Hooks:** `useCalls()`, `useLeads()` accept filter objects

Supported filters vary by domain:
- **Calls:** `dateFrom`, `dateTo`, `outcomes`, `truckType`, `campaignId`, `minScore`, `maxScore`, `search`, `limit`
- **Leads:** `stage`, `assignedTo`, `campaignId`, `search`

Filters are serialized into query keys, allowing fine-grained cache management.

## Database Schema (Supabase PostgreSQL)

**Tables:**

1. **profiles** - Extends auth.users; user metadata
   - `id` (UUID, FK to auth.users)
   - `full_name`, `email`, `role` (admin/manager/closer), `avatar_url`
   - Auto-created via trigger on auth user signup

2. **campaigns** - Outbound call campaigns
   - `id`, `name`, `description`, `status` (draft/active/paused/completed/cancelled)
   - Call config: `calls_per_hour`, `max_concurrent_calls`, `calling_window_start/end`, `calling_timezone`
   - Retry config: `retry_enabled`, `retry_delay_hours`, `max_retries`
   - Integration: `vapi_assistant_id`, `twilio_phone_number_id`
   - Counters: `total_leads`, `calls_completed`
   - `created_by` (FK to profiles)

3. **calls** - Individual outbound/inbound calls
   - `id`, `vapi_call_id` (UNIQUE, from Vapi API)
   - `campaign_id`, `customer_phone`, `customer_name`
   - Status & outcome: `status` (queued/ringing/in_progress/completed/failed/no_answer/voicemail), `outcome` (interested/not_interested/callback_requested/dnc_requested/voicemail_left/no_answer/wrong_number)
   - Call data: `duration_seconds`, `transcript`, `summary`, `recording_url`, `cost_cents`
   - Lead info: `lead_score`, `truck_type`, `fleet_size`, `mc_number`, `preferred_lanes`, `callback_datetime`
   - Analysis: `analysis` (JSONB from Vapi), `error_message`

4. **leads** - Sales leads (may auto-create from high-scoring calls)
   - `id`, `call_id`, `campaign_id`
   - Contact: `name`, `phone`, `email`, `company_name`
   - Truck info: `truck_type`, `fleet_size`, `mc_number`, `dot_number`, `preferred_lanes`
   - Status: `stage` (new/qualified/callback_scheduled/contacted/negotiating/closed_won/closed_lost)
   - `lead_score`, `assigned_to` (FK to profiles)
   - `notes`, `tags` (text array), `callback_datetime`, `last_contacted_at`, `lost_reason`, `source`

5. **campaign_leads** - Bulk uploaded leads for a campaign
   - Tracks CSV-imported leads per campaign
   - `phone`, `name`, `company`, `status` (pending/called/skipped_dnc/skipped_duplicate/failed)
   - `call_id` (FK to calls once called)

6. **dnc_list** - Do Not Call registry
   - `phone` (UNIQUE), `reason`, `added_by`, `created_at`

**Key Features:**
- RLS (Row Level Security): Authenticated users can read/write all tables
- Triggers: Auto-update `updated_at` timestamps, auto-create profiles on signup
- Indexes: Performance indexes on `campaign_id`, `status`, `stage`, `assigned_to`, `created_at`, etc.
- Realtime: `calls`, `leads`, `campaigns` published for real-time subscriptions

## Styling & Theme

**Framework:** Tailwind CSS 4.x with custom theme variables

**Theme System** (`src/index.css`):
- CSS custom properties for all colors
- Dark-first design (no light mode yet)
- Color palette:
  - Background: `--bg-primary`, `--bg-secondary`, `--bg-tertiary`, `--bg-hover`
  - Text: `--text-primary`, `--text-secondary`, `--text-tertiary`
  - Borders: `--border-primary`, `--border-accent`
  - Accents: `--accent-blue`, `--accent-green`, `--accent-red`, `--accent-orange`, `--accent-purple`, `--accent-cyan`, `--accent-yellow`

**Fonts:**
- Sans: DM Sans (main font)
- Mono: JetBrains Mono (code/numbers)

**Key Classes:**
- `card-hover` - Scale and shadow on hover
- `page-enter` - Fade-in animation on route change
- `drawer-overlay`, `drawer-panel` - Drawer animations
- `font-data` - Apply monospace font for numeric displays

## Component Conventions

### UI Components (`src/components/ui/`)

Atomic, reusable components with controlled props:

- **Button** - Variants: primary/secondary/ghost/danger/success; Sizes: sm/md/lg; Props: `loading`, `disabled`
- **Card** - Container with border/background; Subcomponents: `CardHeader`, `CardTitle`, `CardContent`
- **Badge** - Small label; Color variants via `color` prop
- **Modal** - Controlled modal with overlay; Subcomponents: `ModalHeader`, `ModalBody`, `ModalFooter`
- **DataTable** - TanStack React Table wrapper; Pagination, sorting, filtering built-in
- **Skeleton** - Loading placeholder
- **EmptyState** - No-data message with icon and description
- **StatCard** - KPI display with icon and trend indicator

### Domain Components (`src/components/{domain}/`)

Feature-specific components leveraging hooks:

- **LeadKanban** - Drag-and-drop Kanban board using @dnd-kit
- **LeadTable** - Table view of leads
- **LeadDetailModal** - Edit/view lead details
- **CallsTable** - Sortable, filterable calls table
- **CallDetailDrawer** - Detailed call transcript and analysis
- **DashboardCharts** - Recharts-based visualizations (CallVolumeChart, OutcomeBreakdown, RecentCallsList, StatsGrid, TopLeads)
- **CSVUploader** - PapaParse-based bulk lead CSV import for campaigns
- **Settings Components** - AgentScriptEditor, CallingHoursForm, CostCalculator, DNCManager, TeamManagement

### Pattern: Controlled Form Components

All forms use React Hook Form with Zod validation:

```javascript
export default function MyForm({ onSubmit }) {
  const form = useForm({ resolver: zodResolver(schema) });
  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <input {...form.register('field')} />
      {form.formState.errors.field && <span>{form.formState.errors.field.message}</span>}
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

## API Integration Patterns

### Supabase Client

**Initialization:** `src/lib/supabase.js`
- Uses environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- Exported as `supabase` singleton

### Vapi Webhook Integration

**Edge Function:** `supabase/functions/vapi-webhook/index.ts` (Deno)

Flow:
1. Vapi sends `end-of-call-report` webhook
2. Function maps call analysis to database fields
3. Auto-creates leads if: `analysis.interested === true` OR `analysis.lead_score >= 6`
4. Auto-adds to DNC if: `analysis.dnc_requested === true` OR transcript contains DNC phrases
5. Updates `campaign_leads` status and increments `campaigns.calls_completed`

**Incoming Payload Example:**
```json
{
  "type": "end-of-call-report",
  "call": {
    "id": "vapi-call-123",
    "customer": { "number": "+15551234567", "name": "John Doe" },
    "status": "completed",
    "duration": 45,
    "transcript": "...",
    "recording_url": "...",
    "cost": 0.15,
    "analysis": {
      "interested": true,
      "lead_score": 8,
      "truck_type": "Flatbed",
      "fleet_size": 5,
      "mc_number": "123456",
      "callback_requested": "tomorrow at 2pm",
      "dnc_requested": false
    }
  }
}
```

**Environment (Supabase Functions):**
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (set via Supabase dashboard)

### Data Flow Examples

**Fetching Calls with Filters:**
```javascript
const { data, isLoading } = useCalls({
  dateFrom: '2025-01-01',
  dateTo: '2025-03-26',
  outcomes: ['interested', 'callback_requested'],
  minScore: 6,
});
```

**Creating a Lead:**
```javascript
const createLead = useCreateLead();
await createLead.mutateAsync({
  name: 'John Doe',
  phone: '+15551234567',
  campaign_id: campaignId,
  stage: 'qualified',
  lead_score: 8,
});
```

**Updating Lead Stage (Kanban drag):**
```javascript
const updateLead = useUpdateLead();
await updateLead.mutateAsync({
  id: leadId,
  stage: 'negotiating',
});
```

## Constants & Configuration

**File:** `src/lib/constants.js`

**Call Statuses:** `queued`, `ringing`, `in_progress`, `completed`, `failed`, `no_answer`, `voicemail`
**Call Outcomes:** `interested`, `not_interested`, `callback_requested`, `dnc_requested`, `voicemail_left`, `no_answer`, `wrong_number`
**Lead Stages:** `new`, `qualified`, `callback_scheduled`, `contacted`, `negotiating`, `closed_won`, `closed_lost`
**Campaign Statuses:** `draft`, `active`, `paused`, `completed`, `cancelled`
**Truck Types:** Dry Van, Reefer, Flatbed, Box Truck, Other
**Timezones:** US timezones (EST, CST, MST, PST, etc.)
**Cost Rates:** Vapi calls $0.05/min, LLM $0.02, voice $0.03, telephony $0.02

Each status object includes `label`, `color` (Tailwind class), and `bg` (background class).

## Environment Variables

**Required for Frontend (.env.local):**
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**Required for Supabase Edge Functions (set in Supabase dashboard):**
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

**No environment file is committed; developers create `.env.local`**

## Development Workflows

### Running Locally

```bash
npm install
npm run dev         # Starts Vite dev server on http://localhost:5173
```

**Vite Config** (`vite.config.js`):
- React plugin for JSX transformation
- Tailwind CSS plugin for style injection
- Dev server on port 5173

### Database Setup

1. Create Supabase project
2. Run migration: `supabase/migrations/001_initial_schema.sql`
3. Set up realtime for tables: calls, leads, campaigns
4. Configure MCP server (optional, see .mcp.json)

### Deploying Edge Functions

```bash
supabase functions deploy vapi-webhook
```

Function will be available at: `https://[project-ref].supabase.co/functions/v1/vapi-webhook`

### Testing Vapi Webhook Locally

Use a tool like Postman or ngrok to forward webhook calls to your local dev environment. Payload structure documented in "Vapi Webhook Integration" section.

## Code Style & Conventions

### File Naming
- **Components:** PascalCase (e.g., `LeadDetailModal.jsx`)
- **Hooks:** camelCase with `use` prefix (e.g., `useLeads.js`)
- **Utilities:** camelCase (e.g., `utils.js`)
- **Pages:** PascalCase with "Page" suffix (e.g., `DashboardPage.jsx`)

### Component Structure

1. Imports (React, libs, hooks, components)
2. Type/constant definitions (if TypeScript)
3. Component function with prop destructuring
4. Event handlers and derived state (useMemo, useCallback)
5. Render JSX
6. Export default

### Hooks Pattern

```javascript
export function useDomain(filters = {}) {
  return useQuery({
    queryKey: ['domain', filters],
    queryFn: async () => {
      const { data, error } = await supabase.from('table').select('*');
      if (error) throw error;
      return data;
    },
  });
}

export function useCreateDomain() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item) => { /* create logic */ },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['domain'] });
    },
  });
}
```

### Error Handling

- **API errors:** Caught in hook/query and thrown to component
- **UI error display:** Use Sonner toast or conditional error renders
- **Form validation:** Zod schema with React Hook Form

```javascript
try {
  await mutation.mutateAsync(data);
} catch (err) {
  toast.error(err.message || 'Something went wrong');
}
```

### Accessibility Notes

- Semantic HTML (form, button, nav)
- Lucide icons with aria-labels where appropriate
- Keyboard navigation for modals/dropdowns (controlled via components)
- Focus management (focus-ring on inputs)

## Performance Considerations

1. **Query Caching:** React Query automatically caches and reuses data; filters determine cache key
2. **Real-time:** Limited to 3 tables to avoid overload; use selectively
3. **Pagination:** DataTable uses client-side pagination; consider server-side for large datasets
4. **Code Splitting:** Vite handles dynamic imports automatically
5. **Image Optimization:** Use Lucide icons (vector) instead of images where possible
6. **Bundle:** No heavy dependencies (date-fns is used for date utilities)

## Debugging Tips

1. **React Query DevTools:** Not installed by default; can add `@tanstack/react-query-devtools` if needed
2. **Supabase Logs:** Check Supabase dashboard > Functions > Logs for webhook errors
3. **Browser Console:** Errors in hooks are logged; check Network tab for API calls
4. **Zustand Store:** Inspect state via browser DevTools if configured
5. **Realtime Events:** Monitor Supabase realtime in dashboard or with browser WebSocket inspector

## Build Commands

```bash
npm install          # Install dependencies
npm run dev          # Start Vite dev server (localhost:5173)
npm run build        # Production build to dist/
npm run preview      # Preview production build locally
```

No test runner, linter, or formatter is configured yet.

## MCP Configuration

The `.mcp.json` file configures a Supabase MCP server for AI-assisted database operations:
```json
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=<project-ref>"
    }
  }
}
```

## Future Considerations

1. **TypeScript Migration:** Codebase is JS but is TS-ready (can migrate component-by-component)
2. **Testing:** No test setup yet; Jest + React Testing Library can be added
3. **Linting/Formatting:** No ESLint or Prettier configured
4. **CI/CD:** No GitHub Actions or other CI pipelines
5. **Deployment:** Frontend can deploy to Vercel/Netlify; functions to Supabase
6. **Authentication:** Currently basic email/password; could add OAuth (Google, etc.)
7. **Analytics:** No analytics integrated; could add Mixpanel or similar
8. **Internationalization:** No i18n; all text is hardcoded in English
