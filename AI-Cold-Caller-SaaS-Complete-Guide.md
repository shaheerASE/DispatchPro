# AI Cold Caller SaaS — Complete Business & Technical Guide (REVISED)
## All-Inclusive Model — From Zero to Multi-Tenant SaaS

> **IMPORTANT**: This is the REVISED version. The original BYOK (Bring Your Own Keys) model has been scrapped. Clients do NOT manage Vapi or Twilio accounts. YOU own everything. Client sees ONE bill, ONE price, ZERO technical setup. This is the business model that will actually sell.

---

## Part 1: Understanding the Truck Dispatching Business (From Scratch)

### What Is Truck Dispatching?

In the United States, the trucking industry moves about 72% of all freight by weight. There are roughly 3.5 million truck drivers. A significant portion of them are **owner-operators** — people who own their own truck (usually 1-5 trucks) and run their own small business.

Owner-operators are great at driving. They are terrible at sales, negotiations, and paperwork. They need loads (freight) to haul, but finding profitable loads, negotiating good rates, and handling paperwork is a full-time job on its own.

A **truck dispatcher** solves this problem. They act as a personal business manager for truckers.

### What Does a Dispatcher Actually Do (Daily)?

1. **Finding loads** — Searching load boards (DAT, Truckstop.com, 123Loadboard) for freight that matches the trucker's location, truck type, and preferred routes.

2. **Negotiating rates** — Calling freight brokers to negotiate the best rate per mile. A good dispatcher gets $0.30-0.50 more per mile than a trucker would get alone. On a 1,000-mile load, that's $300-500 extra profit for the trucker.

3. **Route planning** — Making sure the trucker always has a load waiting at their delivery destination. Empty driving (deadheading) = zero revenue.

4. **Paperwork** — Rate confirmations, bills of lading, invoices, factoring company communication, compliance documents.

5. **Problem solving** — Breakdowns, detention time disputes, schedule changes.

### How Dispatchers Make Money

Dispatchers charge owner-operators a **commission of 5-10% of gross revenue** from each load. The most common range is 5-7%.

**Real-world math:**
- Reefer trucker runs a load from Miami to Atlanta: $3,200
- Dispatcher takes 6% commission: **$192 for that one load**
- That trucker does 4-5 loads per week: **$768-960/week from one trucker**
- A dispatcher managing 15 truckers: **$11,520-14,400/month**
- Dispatcher's costs: phone + internet + load board subscription ($150-400/month)
- **This is an extremely high-margin business**

### The #1 Bottleneck: Finding New Truckers

The hardest part of running a dispatching company is **client acquisition** — finding new truckers to dispatch for. Currently, dispatchers:

- Cold call from the FMCSA database (a publicly available list of all MC numbers in the US)
- Post on social media (Facebook trucking groups, TikTok)
- Ask existing clients for referrals

Cold calling is the most scalable method, but it's brutal: 90-95% rejection rate, extremely repetitive, and you need 100+ calls to find 2-3 interested truckers.

**This is EXACTLY what AI replaces.** The AI agent handles high-volume, low-conversion cold calls 24/7. When it finds an interested trucker, it books a callback with a human closer who seals the deal.

### Key Industry Terms

| Term | Meaning |
|------|---------|
| **Owner-operator** | Owns their truck, operates as independent business |
| **MC number** | Motor Carrier number — federal license to operate. Format: MC-123456. Issued by FMCSA |
| **DOT number** | Department of Transportation number — required for all commercial vehicles |
| **Load board** | Marketplace where shippers/brokers post available freight. DAT and Truckstop are biggest |
| **Freight broker** | Middleman between shippers (who have cargo) and carriers (who have trucks) |
| **Dry van** | Enclosed box trailer — most common truck type. Hauls general merchandise |
| **Reefer** | Refrigerated trailer — hauls food, medicine, flowers. Pays 15-25% more than dry van |
| **Flatbed** | Open trailer, no sides/roof — hauls construction materials, machinery, oversized loads |
| **Box truck** | Smaller enclosed truck (26ft max). Used for local/regional deliveries |
| **Lanes** | Regular routes a trucker runs. "I run Southeast lanes" = FL, GA, SC, NC, TN |
| **Deadhead** | Driving empty with no load. Every deadhead mile costs money with zero revenue |
| **Detention time** | Waiting at shipper/receiver beyond free time (usually 2 hours). Should be billed |
| **Rate per mile** | How much trucker gets paid per mile. National average: ~$2.50-3.50 depending on truck type |
| **Factoring** | Financial service: buys trucker's invoices at a discount, pays them immediately instead of waiting 30-90 days |
| **FMCSA** | Federal Motor Carrier Safety Administration — federal agency regulating trucking |
| **STIR/SHAKEN** | Telecom protocol verifying caller ID to prevent spam labeling. Critical for cold calling |
| **DNC list** | Do Not Call list — legally required to maintain and respect |
| **TCPA** | Telephone Consumer Protection Act — no calls before 8AM or after 9PM recipient's timezone |

---

## Part 2: What You're Building — The Product

### The Vision

You're building a **vertical SaaS platform** where any truck dispatching company can sign up and immediately get:
- An AI agent making cold calls on their behalf
- A dashboard showing every call, lead, and campaign result
- Zero technical setup — they enter their company info, upload phone numbers, and go

Think of it as the "Calendly of cold calling for dispatchers" — dead simple, one price, instant value.

### Product Name Ideas
- DispatchFlow
- TruckLeads AI
- LoadCaller
- DispatchPilot
- CarrierReach

### Why the Old Model (BYOK) Was Wrong

The old model asked clients to:
1. Pay your SaaS subscription ($200-600/month)
2. Create and pay for their own Vapi account (~$300-500/month)
3. Create and pay for their own Twilio account (~$50-100/month)
4. Manage API keys and technical integrations

**This is 3 bills, 3 accounts, and technical setup for someone who just wants more truckers calling them back.** No small dispatching company will do this.

### The New Model: All-Inclusive

**You own and manage the Vapi + Twilio accounts.** API costs are baked into your pricing with a markup. Client sees ONE price, pays ONE bill, ZERO technical setup required.

**The client's experience:**
1. Sign up on your website (email + password)
2. Enter company details (name, commission %, lanes, closer name)
3. Upload a CSV of phone numbers
4. Preview/customize the AI script (pre-filled from their details)
5. Make 3 free test calls to hear how it sounds
6. Pick a plan and launch
7. **Time from signup to first real call: under 5 minutes**

---

## Part 3: Pricing Model — The Math That Actually Works

### Your Real Cost Per Call

| Component | Cost per minute | Cost per 2-min call |
|-----------|----------------|---------------------|
| Vapi platform | $0.05 | $0.10 |
| LLM (GPT-4o-mini) | $0.02 | $0.04 |
| Voice (ElevenLabs) | $0.03 | $0.06 |
| Telephony (Twilio) | $0.02 | $0.04 |
| **Total** | **$0.12/min** | **~$0.24/call** |

Average call duration: ~2 minutes (includes voicemails, quick hang-ups, and full conversations averaged together).

### Who You're ACTUALLY Competing Against

Your client is NOT comparing you to HubSpot or Salesforce. They're comparing you to:

| Competitor | Monthly Cost | Calls/Day | Drawbacks |
|-----------|-------------|-----------|-----------|
| US cold caller | $2,000-4,000 | 50-80 | Expensive, inconsistent, needs management |
| Overseas cold caller (PK/PH) | $150-300 | 50-80 | Accent issues, timezone, needs training/supervision |
| **Your AI platform** | **$149-499** | **12-100+** | Consistent, no supervision, instant transcripts, scales up |

**Key insight**: You must beat the overseas caller in VALUE, not just the US caller. $150-300/month for 50-80 calls/day is your real benchmark.

### Pricing Tiers (All-Inclusive — Client Pays ONE Bill)

#### Starter — $149/month
- **250 calls/month included** (~12/business day)
- Overage: $0.50/call
- CRM dashboard with call logs + transcripts
- Lead pipeline (Kanban: New → Qualified → Callback → Closed)
- 1 AI agent voice
- 1 phone number
- DNC list management (auto + manual)
- Basic analytics (calls, conversion rate, avg duration)
- **Your cost: ~$60 in API fees → ~$89 margin (60%)**
- **Best for:** New/small dispatching companies doing < 15 calls/day

#### Growth — $299/month ⭐ RECOMMENDED
- **750 calls/month included** (~35/business day)
- Overage: $0.40/call
- Everything in Starter, plus:
- Campaign manager (upload CSV, schedule, auto-call)
- Smart scheduling (timezone-aware, business hours only)
- Voicemail detection (skip or leave message)
- Lead scoring (AI auto-scores 1-10)
- SMS follow-up after interested calls
- 2 AI agents (cold call + warm follow-up)
- 2 phone numbers
- **Your cost: ~$180 in API fees → ~$119 margin (40%)**
- **Best for:** Active dispatching companies wanting to grow client base

#### Scale — $499/month
- **2,000 calls/month included** (~95/business day)
- Overage: $0.30/call
- Everything in Growth, plus:
- Unlimited AI agents (cold call + follow-up + re-engagement)
- 5 phone numbers with rotating caller ID
- A/B script testing
- Advanced analytics (best time to call, objection breakdown)
- Priority support
- **Your cost: ~$480 in API fees → ~$19 base margin + overage revenue**
- **Best for:** Established dispatching companies scaling aggressively

### BONUS: Pay-Per-Lead Model (Zero Risk for Client)

This is the killer offer that eliminates all objections and gets people in the door:

#### Pay-Per-Lead — $0/month subscription
- **$5 per completed call** (voicemails/disconnects don't count)
- **$25 per qualified lead** (AI score 7+, has MC#, confirmed interest)
- **$50 per booked callback** (trucker agreed to a specific date/time)
- Full dashboard access included (it's your sales tool — free = lower barrier)
- 1 AI agent, 1 phone number

**The math for you:**
- Finding 1 qualified lead takes ~8-10 calls (at ~10-12% interest rate)
- 10 calls × $0.24 = **$2.40 cost to you**
- You charge $25 per qualified lead = **$22.60 profit (90% margin)**
- Even $5/completed call: cost $0.24, charge $5 = **95% margin**

**The math for the client:**
- They pay $0 upfront
- They only pay when the AI delivers results
- A qualified lead that converts into a client earning $800-960/week is worth $200-500 to acquire
- Paying $25-50 per qualified lead is a massive ROI

**Why this works as a funnel:** Clients start on Pay-Per-Lead because it's zero risk. Once they see results and want more volume/control, they upgrade to a monthly plan for better per-call rates.

### Revenue Projections (Realistic)

| Month | Customers | Avg Plan | Revenue | API Costs | Gross Profit |
|-------|-----------|----------|---------|-----------|-------------|
| 3 | 8 | Starter-heavy | ~$1,400 | ~$350 | ~$1,050 |
| 6 | 20 | Mixed | ~$4,500 | ~$1,200 | ~$3,300 |
| 9 | 35 | Growth-heavy | ~$9,000 | ~$3,000 | ~$6,000 |
| 12 | 50 | Growth-heavy | ~$13,000 | ~$4,500 | ~$8,500 |
| 18 | 80 | Mixed high | ~$22,000 | ~$8,000 | ~$14,000 |

### Your Fixed Costs (The Platform)

| Item | Monthly Cost |
|------|-------------|
| Supabase Pro (database + auth) | $25 |
| Vercel Pro (hosting) | $20 |
| Domain name | ~$1 |
| Vapi platform subscription (if applicable) | $0 (pay-as-you-go) |
| Twilio phone numbers (pool of ~20) | ~$23 |
| LemonSqueezy/Stripe fees (~5% of revenue) | Variable |
| **Total fixed costs** | **~$70/month** |

---

## Part 4: Technical Architecture

### Architecture Overview

```
                    ┌──────────────────────────────┐
                    │     YOUR MASTER ACCOUNTS      │
                    │   (Vapi + Twilio — you own)   │
                    └──────────────┬───────────────┘
                                   │
┌─────────────┐     ┌─────────────┴─────────────┐     ┌──────────────┐
│  React      │────▶│  Supabase Edge Functions   │────▶│  Supabase    │
│  Dashboard  │◀────│  (API + Webhook Handler)   │◀────│  Database    │
└─────────────┘     └───────────────────────────┘     └──────────────┘
```

**Data flow:**
1. Client signs up → creates organization in Supabase
2. Client uploads CSV of leads via React dashboard
3. Supabase Edge Function schedules calls via YOUR Vapi API key
4. Vapi's AI agent calls each number via YOUR Twilio numbers
5. AI agent has conversation, qualifies the lead
6. Vapi sends webhook to your Edge Function with transcript + analysis
7. Edge Function stores call data in Supabase, tagged with the client's org_id
8. Dashboard shows results (filtered by org_id via Row Level Security)
9. Usage is tracked per org for billing/overage calculations

### Key Architectural Decision: YOU Own the Infrastructure

Unlike the old BYOK model, you maintain:
- **One Vapi account** with your API key — all calls go through your account
- **A pool of Twilio phone numbers** — assigned to clients as needed
- **One Supabase project** — multi-tenant with Row Level Security
- **Usage tracking** — every call is logged with org_id, duration, and cost so you can calculate per-client billing

This means YOU pay API costs upfront and recover them through subscription pricing. Your backend must track usage accurately per organization.

---

## Part 5: Database Schema (Supabase — Multi-Tenant)

```sql
-- ============================================================
-- ORGANIZATIONS (the core of multi-tenancy)
-- ============================================================
CREATE TABLE public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  owner_id UUID REFERENCES auth.users(id),
  
  -- Subscription & Billing
  payment_provider TEXT DEFAULT 'lemonsqueezy', -- 'lemonsqueezy', 'stripe', 'paddle'
  payment_customer_id TEXT, -- Customer ID in payment provider
  payment_subscription_id TEXT, -- Subscription ID in payment provider
  plan TEXT DEFAULT 'trial', -- 'trial', 'pay_per_lead', 'starter', 'growth', 'scale'
  plan_status TEXT DEFAULT 'trialing', -- 'trialing', 'active', 'past_due', 'cancelled'
  trial_ends_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '7 days'),
  
  -- Usage Tracking (resets monthly)
  calls_used_this_month INTEGER DEFAULT 0,
  calls_limit_per_month INTEGER DEFAULT 50, -- trial gets 50 free calls
  billing_cycle_start DATE DEFAULT CURRENT_DATE,
  
  -- Assigned Infrastructure (from YOUR accounts)
  assigned_phone_number_id TEXT, -- Twilio phone number ID from your pool
  assigned_phone_number TEXT, -- The actual phone number string
  assigned_vapi_assistant_id TEXT, -- Vapi assistant ID (one per org for customization)
  
  -- Business Details (used to generate AI script)
  company_display_name TEXT, -- "ABC Dispatch"
  commission_percentage DECIMAL(4,2), -- 5.00, 7.00
  covered_lanes TEXT[], -- ['Southeast US', 'Texas to Florida']
  closer_name TEXT, -- "Mike" (human closer for callbacks)
  closer_phone TEXT, -- Closer's direct number
  mc_number TEXT,
  dot_number TEXT,
  
  -- AI Script (auto-generated from business details, editable)
  custom_script TEXT, -- The full AI agent system prompt
  agent_voice_id TEXT DEFAULT 'default', -- ElevenLabs voice selection
  agent_name TEXT DEFAULT 'Jake', -- What the AI introduces itself as
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PROFILES (users linked to organizations)
-- ============================================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  org_id UUID REFERENCES public.organizations(id),
  full_name TEXT,
  email TEXT,
  role TEXT DEFAULT 'member', -- 'owner', 'admin', 'closer', 'member'
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CALLS (every call made by the AI agent)
-- ============================================================
CREATE TABLE public.calls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES public.organizations(id),
  campaign_id UUID REFERENCES public.campaigns(id),
  
  -- Call metadata
  vapi_call_id TEXT UNIQUE, -- Vapi's internal call ID
  phone_number TEXT NOT NULL,
  customer_name TEXT, -- If known from CSV upload
  direction TEXT DEFAULT 'outbound', -- always outbound for cold calls
  status TEXT DEFAULT 'queued', -- 'queued', 'ringing', 'in_progress', 'completed', 'failed', 'no_answer', 'voicemail'
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  duration_seconds INTEGER DEFAULT 0,
  
  -- Cost tracking (YOUR actual cost for this call)
  cost_usd DECIMAL(8,4) DEFAULT 0, -- Actual API cost you paid
  billable BOOLEAN DEFAULT true, -- Whether this counts toward client usage
  
  -- AI Analysis (extracted from Vapi webhook)
  outcome TEXT, -- 'interested', 'not_interested', 'callback', 'dnc', 'no_answer', 'voicemail'
  transcript TEXT,
  summary TEXT,
  recording_url TEXT,
  sentiment TEXT, -- 'positive', 'neutral', 'negative'
  
  -- Qualification data
  lead_score INTEGER CHECK (lead_score >= 0 AND lead_score <= 10),
  truck_type TEXT, -- 'dry_van', 'reefer', 'flatbed', 'box_truck', 'other'
  fleet_size INTEGER,
  mc_number TEXT,
  preferred_lanes TEXT,
  objections TEXT[], -- ['already has dispatcher', 'wants to see rates']
  callback_requested TEXT, -- 'tomorrow 2pm', 'next week', etc.
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- LEADS (qualified prospects extracted from calls)
-- ============================================================
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES public.organizations(id),
  
  -- Contact info
  phone TEXT NOT NULL,
  name TEXT,
  company_name TEXT,
  email TEXT,
  mc_number TEXT,
  dot_number TEXT,
  
  -- Truck details
  truck_type TEXT,
  fleet_size INTEGER,
  preferred_lanes TEXT,
  
  -- Pipeline
  stage TEXT DEFAULT 'new', -- 'new', 'qualified', 'callback_scheduled', 'contacted', 'negotiating', 'closed_won', 'closed_lost'
  lead_score INTEGER CHECK (lead_score >= 0 AND lead_score <= 10),
  assigned_to UUID REFERENCES public.profiles(id), -- Human closer
  
  -- Follow-up
  callback_datetime TIMESTAMPTZ,
  notes TEXT,
  tags TEXT[],
  
  -- Tracking
  source TEXT DEFAULT 'ai_cold_call', -- 'ai_cold_call', 'manual', 'referral', 'inbound'
  first_call_id UUID REFERENCES public.calls(id),
  total_calls INTEGER DEFAULT 1,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CAMPAIGNS (batch calling campaigns)
-- ============================================================
CREATE TABLE public.campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES public.organizations(id),
  
  name TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'draft', -- 'draft', 'scheduled', 'active', 'paused', 'completed', 'cancelled'
  
  -- Schedule
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  calling_window_start TIME DEFAULT '09:00', -- Local time
  calling_window_end TIME DEFAULT '17:00',
  timezone TEXT DEFAULT 'America/New_York',
  calls_per_hour INTEGER DEFAULT 20,
  max_concurrent INTEGER DEFAULT 3,
  
  -- Retry logic
  max_retries INTEGER DEFAULT 1,
  retry_delay_hours INTEGER DEFAULT 4,
  
  -- Stats (updated in real-time by webhook handler)
  total_leads INTEGER DEFAULT 0,
  calls_completed INTEGER DEFAULT 0,
  calls_interested INTEGER DEFAULT 0,
  calls_callback INTEGER DEFAULT 0,
  calls_no_answer INTEGER DEFAULT 0,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CAMPAIGN_LEADS (phone numbers in a campaign)
-- ============================================================
CREATE TABLE public.campaign_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES public.organizations(id),
  campaign_id UUID NOT NULL REFERENCES public.campaigns(id),
  
  phone TEXT NOT NULL,
  name TEXT,
  company TEXT,
  
  status TEXT DEFAULT 'pending', -- 'pending', 'calling', 'completed', 'skipped', 'retry_scheduled'
  call_id UUID REFERENCES public.calls(id),
  attempts INTEGER DEFAULT 0,
  next_retry_at TIMESTAMPTZ,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- DNC LIST (Do Not Call — legally required)
-- ============================================================
CREATE TABLE public.dnc_list (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES public.organizations(id),
  phone TEXT NOT NULL,
  reason TEXT, -- 'requested_on_call', 'manual_add', 'csv_upload', 'sms_optout'
  added_by TEXT, -- 'ai_agent', 'user:uuid', 'system'
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(org_id, phone)
);

-- ============================================================
-- USAGE_LOG (tracks every billable event for billing)
-- ============================================================
CREATE TABLE public.usage_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES public.organizations(id),
  
  event_type TEXT NOT NULL, -- 'call_completed', 'qualified_lead', 'callback_booked', 'sms_sent'
  call_id UUID REFERENCES public.calls(id),
  
  -- Cost (what it cost you)
  cost_usd DECIMAL(8,4) DEFAULT 0,
  
  -- Billing (what the client owes — for pay-per-lead model)
  charge_usd DECIMAL(8,4) DEFAULT 0,
  
  -- Metadata
  metadata JSONB, -- Flexible field for additional billing data
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PHONE_NUMBER_POOL (Twilio numbers you own and assign)
-- ============================================================
CREATE TABLE public.phone_number_pool (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  twilio_sid TEXT UNIQUE NOT NULL, -- Twilio Phone Number SID
  phone_number TEXT NOT NULL, -- E.164 format
  area_code TEXT,
  region TEXT, -- 'Southeast', 'Midwest', etc.
  assigned_to_org UUID REFERENCES public.organizations(id), -- NULL = available
  status TEXT DEFAULT 'available', -- 'available', 'assigned', 'inactive'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_calls_org_id ON public.calls(org_id);
CREATE INDEX idx_calls_campaign_id ON public.calls(campaign_id);
CREATE INDEX idx_calls_created_at ON public.calls(created_at DESC);
CREATE INDEX idx_calls_outcome ON public.calls(outcome);
CREATE INDEX idx_leads_org_id ON public.leads(org_id);
CREATE INDEX idx_leads_stage ON public.leads(stage);
CREATE INDEX idx_campaigns_org_id ON public.campaigns(org_id);
CREATE INDEX idx_campaign_leads_campaign ON public.campaign_leads(campaign_id);
CREATE INDEX idx_campaign_leads_status ON public.campaign_leads(status);
CREATE INDEX idx_dnc_org_phone ON public.dnc_list(org_id, phone);
CREATE INDEX idx_usage_log_org ON public.usage_log(org_id, created_at DESC);
CREATE INDEX idx_phone_pool_status ON public.phone_number_pool(status);

-- ============================================================
-- ROW LEVEL SECURITY (multi-tenancy isolation)
-- ============================================================

-- Helper: get current user's org_id
CREATE OR REPLACE FUNCTION public.get_user_org_id()
RETURNS UUID AS $$
  SELECT org_id FROM public.profiles WHERE id = auth.uid()
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Apply RLS to all tenant-scoped tables
ALTER TABLE public.calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaign_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dnc_list ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Organizations: users can only see their own org
CREATE POLICY "Users see own org" ON public.organizations
  FOR SELECT USING (id = public.get_user_org_id());
CREATE POLICY "Owners update own org" ON public.organizations
  FOR UPDATE USING (id = public.get_user_org_id() AND owner_id = auth.uid());

-- Profiles: users see teammates
CREATE POLICY "Users see org profiles" ON public.profiles
  FOR SELECT USING (org_id = public.get_user_org_id());

-- Calls: org-scoped
CREATE POLICY "Users see org calls" ON public.calls
  FOR SELECT USING (org_id = public.get_user_org_id());
CREATE POLICY "System inserts calls" ON public.calls
  FOR INSERT WITH CHECK (org_id = public.get_user_org_id());
CREATE POLICY "Users update org calls" ON public.calls
  FOR UPDATE USING (org_id = public.get_user_org_id());

-- Leads: org-scoped
CREATE POLICY "Users manage org leads" ON public.leads
  FOR ALL USING (org_id = public.get_user_org_id());

-- Campaigns: org-scoped
CREATE POLICY "Users manage org campaigns" ON public.campaigns
  FOR ALL USING (org_id = public.get_user_org_id());

-- Campaign leads: org-scoped
CREATE POLICY "Users manage org campaign leads" ON public.campaign_leads
  FOR ALL USING (org_id = public.get_user_org_id());

-- DNC: org-scoped
CREATE POLICY "Users manage org DNC" ON public.dnc_list
  FOR ALL USING (org_id = public.get_user_org_id());

-- Usage log: org-scoped (read only for clients)
CREATE POLICY "Users see org usage" ON public.usage_log
  FOR SELECT USING (org_id = public.get_user_org_id());

-- NOTE: Webhook handlers and campaign runners use service_role key
-- which bypasses RLS. This is intentional — the backend needs to
-- insert calls for any org when Vapi sends a webhook.
```

---

## Part 6: Backend — Webhook Handler & Campaign Engine

### Vapi Webhook Handler

When a call ends, Vapi sends a POST request to your webhook endpoint. This is the most critical piece of backend logic.

**Webhook payload from Vapi:**
```json
{
  "type": "end-of-call-report",
  "call": {
    "id": "call_abc123",
    "status": "ended",
    "duration": 142,
    "customer": {
      "number": "+1234567890",
      "name": "John"
    },
    "transcript": "AI: Hey, this is Jake with ABC Dispatch...\nHuman: Yeah, who is this?...",
    "summary": "Trucker runs a reefer, 2 trucks, interested in dispatching services for Southeast lanes.",
    "recordingUrl": "https://storage.vapi.ai/recordings/call_abc123.wav",
    "analysis": {
      "interested": true,
      "truck_type": "reefer",
      "fleet_size": 2,
      "mc_number": "MC-123456",
      "preferred_lanes": "Southeast US",
      "callback_requested": "tomorrow 2pm",
      "lead_score": 8,
      "objections": ["already has a dispatcher", "wants to see rates first"],
      "sentiment": "positive"
    },
    "cost": 0.24
  }
}
```

**Webhook handler logic (Supabase Edge Function at `/api/webhooks/vapi`):**

```javascript
// POST /api/webhooks/vapi
// Called by Vapi when any call ends

export default async function handler(req) {
  const payload = await req.json();
  if (payload.type !== 'end-of-call-report') return new Response('OK', { status: 200 });

  const call = payload.call;
  const analysis = call.analysis || {};

  // 1. Determine which org this call belongs to
  // We store org_id in Vapi's call metadata when we initiate the call
  const orgId = call.metadata?.org_id;
  if (!orgId) return new Response('Missing org_id', { status: 400 });

  // 2. Determine outcome
  let outcome = 'not_interested';
  if (analysis.interested) outcome = 'interested';
  if (analysis.callback_requested) outcome = 'callback';
  if (analysis.dnc_requested) outcome = 'dnc';
  if (call.status === 'no-answer') outcome = 'no_answer';
  if (call.endedReason === 'voicemail') outcome = 'voicemail';

  // 3. Insert call record (using service_role to bypass RLS)
  const { data: callRecord } = await supabase.from('calls').insert({
    org_id: orgId,
    campaign_id: call.metadata?.campaign_id || null,
    vapi_call_id: call.id,
    phone_number: call.customer?.number,
    customer_name: call.customer?.name,
    status: 'completed',
    started_at: call.startedAt,
    ended_at: call.endedAt,
    duration_seconds: Math.ceil(call.duration || 0),
    cost_usd: call.cost || 0,
    billable: !['no_answer', 'voicemail'].includes(outcome),
    outcome,
    transcript: call.transcript,
    summary: call.summary,
    recording_url: call.recordingUrl,
    sentiment: analysis.sentiment,
    lead_score: analysis.lead_score,
    truck_type: analysis.truck_type,
    fleet_size: analysis.fleet_size,
    mc_number: analysis.mc_number,
    preferred_lanes: analysis.preferred_lanes,
    objections: analysis.objections,
    callback_requested: analysis.callback_requested,
  }).select().single();

  // 4. If interested or callback, auto-create lead
  if (['interested', 'callback'].includes(outcome) && analysis.lead_score >= 5) {
    // Check if lead already exists for this phone + org
    const { data: existingLead } = await supabase.from('leads')
      .select('id')
      .eq('org_id', orgId)
      .eq('phone', call.customer?.number)
      .single();

    if (existingLead) {
      // Update existing lead
      await supabase.from('leads').update({
        lead_score: Math.max(existingLead.lead_score || 0, analysis.lead_score),
        stage: analysis.callback_requested ? 'callback_scheduled' : 'qualified',
        callback_datetime: analysis.callback_requested ? parseCallbackDate(analysis.callback_requested) : null,
        total_calls: existingLead.total_calls + 1,
        updated_at: new Date().toISOString(),
      }).eq('id', existingLead.id);
    } else {
      // Create new lead
      await supabase.from('leads').insert({
        org_id: orgId,
        phone: call.customer?.number,
        name: call.customer?.name,
        mc_number: analysis.mc_number,
        truck_type: analysis.truck_type,
        fleet_size: analysis.fleet_size,
        preferred_lanes: analysis.preferred_lanes,
        stage: analysis.callback_requested ? 'callback_scheduled' : 'qualified',
        lead_score: analysis.lead_score,
        callback_datetime: analysis.callback_requested ? parseCallbackDate(analysis.callback_requested) : null,
        source: 'ai_cold_call',
        first_call_id: callRecord.id,
      });
    }
  }

  // 5. Auto-add to DNC if requested
  if (analysis.dnc_requested || callContainsDNCKeywords(call.transcript)) {
    await supabase.from('dnc_list').upsert({
      org_id: orgId,
      phone: call.customer?.number,
      reason: 'requested_on_call',
      added_by: 'ai_agent',
    }, { onConflict: 'org_id, phone' });
  }

  // 6. Update usage tracking
  await supabase.from('usage_log').insert({
    org_id: orgId,
    event_type: 'call_completed',
    call_id: callRecord.id,
    cost_usd: call.cost || 0,
    charge_usd: calculateCharge(orgId, outcome, analysis.lead_score),
  });

  // 7. Increment org's monthly call counter
  await supabase.rpc('increment_calls_used', { target_org_id: orgId });

  // 8. Update campaign_leads status if this was part of a campaign
  if (call.metadata?.campaign_lead_id) {
    await supabase.from('campaign_leads').update({
      status: 'completed',
      call_id: callRecord.id,
    }).eq('id', call.metadata.campaign_lead_id);

    // Update campaign stats
    await supabase.rpc('update_campaign_stats', {
      target_campaign_id: call.metadata.campaign_id
    });
  }

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
    status: 200,
  });
}
```

**Supabase RPC functions needed:**

```sql
-- Increment monthly call counter
CREATE OR REPLACE FUNCTION public.increment_calls_used(target_org_id UUID)
RETURNS VOID AS $$
  UPDATE public.organizations
  SET calls_used_this_month = calls_used_this_month + 1
  WHERE id = target_org_id;
$$ LANGUAGE SQL SECURITY DEFINER;

-- Update campaign stats
CREATE OR REPLACE FUNCTION public.update_campaign_stats(target_campaign_id UUID)
RETURNS VOID AS $$
  UPDATE public.campaigns SET
    calls_completed = (SELECT COUNT(*) FROM campaign_leads WHERE campaign_id = target_campaign_id AND status = 'completed'),
    calls_interested = (SELECT COUNT(*) FROM calls WHERE campaign_id = target_campaign_id AND outcome = 'interested'),
    calls_callback = (SELECT COUNT(*) FROM calls WHERE campaign_id = target_campaign_id AND outcome = 'callback'),
    calls_no_answer = (SELECT COUNT(*) FROM calls WHERE campaign_id = target_campaign_id AND outcome = 'no_answer')
  WHERE id = target_campaign_id;
$$ LANGUAGE SQL SECURITY DEFINER;

-- Monthly usage reset (run via pg_cron or external cron)
CREATE OR REPLACE FUNCTION public.reset_monthly_usage()
RETURNS VOID AS $$
  UPDATE public.organizations
  SET calls_used_this_month = 0,
      billing_cycle_start = CURRENT_DATE
  WHERE billing_cycle_start <= CURRENT_DATE - INTERVAL '30 days';
$$ LANGUAGE SQL SECURITY DEFINER;
```

### Making Outbound Calls (Campaign Engine)

```javascript
// Function to initiate a call via Vapi using YOUR master API key
async function makeOutboundCall({ orgId, campaignId, campaignLeadId, phoneNumber, customerName, assistantId, phoneNumberId }) {
  
  const response = await fetch('https://api.vapi.ai/call/phone', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.VAPI_API_KEY}`, // YOUR key, not client's
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      phoneNumberId: phoneNumberId, // From your Twilio pool
      assistantId: assistantId, // Client's customized assistant
      customer: {
        number: phoneNumber,
        name: customerName || undefined
      },
      // CRITICAL: Pass metadata so webhook knows which org/campaign this belongs to
      metadata: {
        org_id: orgId,
        campaign_id: campaignId,
        campaign_lead_id: campaignLeadId
      }
    })
  });

  return response.json();
}
```

### AI Agent Script Template

Each organization gets a customized Vapi assistant. The system prompt is generated from their business details:

```
You are {agent_name}, a friendly and professional outbound sales representative for {company_display_name}, a truck dispatching company.

YOUR GOAL: Call truck owner-operators and see if they need dispatching services. If interested, book a callback with {closer_name}.

COMPANY DETAILS:
- Company: {company_display_name}
- Commission: {commission_percentage}% of gross load revenue
- Regions covered: {covered_lanes}
- MC Number: {mc_number} (mention if asked for credibility)

CONVERSATION FLOW:

1. OPENING (keep it casual, not salesy):
"Hey, is this {customer_name or 'the owner'}? This is {agent_name} with {company_display_name}. I'm reaching out to owner-operators in the {covered_lanes} area — we help truckers get better paying loads and keep their trucks moving. Got a quick minute?"

2. IF THEY ENGAGE, QUALIFY:
- "What kind of truck are you running?" (dry van, reefer, flatbed)
- "How many trucks in your fleet?"
- "What lanes do you typically run?"
- "Do you currently have a dispatcher, or are you finding your own loads?"

3. PITCH (only after qualifying):
- "We specialize in {covered_lanes} lanes and our dispatchers are consistently getting rates above market average"
- "We charge {commission_percentage}% — no upfront fees, no contracts. If we don't find you loads, you don't pay"
- "We handle everything — load booking, rate negotiation, paperwork, broker communication"

4. IF INTERESTED:
- "Great — let me get you set up with {closer_name}, our senior dispatcher. What's a good time for a 10-minute call? [book specific day and time]"
- Confirm their name, MC number, and callback time

5. HANDLE OBJECTIONS:
- "I already have a dispatcher" → "Totally understand. How's that going? Are you happy with the rates you're getting? A lot of our guys switched because we were consistently getting them $0.30-0.50 more per mile."
- "I find my own loads" → "That's impressive. Most guys I talk to say they spend 2-3 hours a day on load boards. What if you could spend that time driving and making money instead?"
- "What's your MC number?" → "{mc_number} — feel free to look us up on FMCSA."
- "Not interested" → "No problem at all. If things change, we're always here. Have a safe trip."

6. IF THEY SAY "STOP CALLING" OR "DO NOT CALL":
- Immediately say "Absolutely, I've removed your number from our list. Have a good one." and end the call.
- Mark as DNC in your analysis.

ANALYSIS: After the call, provide structured analysis:
- interested: true/false
- truck_type: dry_van/reefer/flatbed/box_truck/other
- fleet_size: number
- mc_number: if provided
- preferred_lanes: if mentioned
- callback_requested: specific date/time if booked
- lead_score: 1-10 (10 = hot lead, ready to sign)
- objections: list of objections raised
- dnc_requested: true if they asked to not be called again
- sentiment: positive/neutral/negative

VOICE GUIDELINES:
- Speak at a natural, slightly slower pace
- Use casual language — truckers are blue-collar, not corporate
- Pause after questions to let them think
- Mirror their energy — if they're upbeat, be upbeat. If they're tired, be calm.
- Never argue. If they say no, respect it immediately.
- Keep the call under 3 minutes unless they want to talk longer.
```

---

## Part 7: Frontend Architecture (React)

### Tech Stack

```
- React.js (Vite) — framework
- Tailwind CSS — styling
- TanStack React Query v5 — server state, caching, background refetching
- TanStack Table v8 — headless table (styled with Tailwind)
- Supabase JS client — database, auth, realtime
- Recharts — analytics charts
- @dnd-kit — Kanban drag-and-drop
- React Hook Form + Zod — form validation
- PapaParse — CSV parsing
- date-fns — date formatting
- lucide-react — icons
- sonner — toast notifications
- Zustand — small client state (sidebar, modals, filters)
```

### Page Structure

```
Public Pages (no auth required):
├── / ........................ Landing page (marketing site)
├── /pricing ................. Pricing tiers + feature comparison
├── /login ................... Supabase auth (email + password)
├── /signup .................. Create account → starts trial
└── /forgot-password ......... Password reset

Onboarding (after signup, before dashboard access):
├── /onboarding/company ...... Company name, commission %, lanes, closer name
├── /onboarding/script ....... Preview + customize AI agent script
├── /onboarding/test ......... Make 3 free test calls to hear agent
└── /onboarding/plan ......... Pick plan (or start with Pay-Per-Lead)

Dashboard (authenticated, multi-tenant):
├── /dashboard ............... Analytics home
│   Row 1: Stat cards (calls today, leads this week, conversion rate, calls remaining)
│   Row 2: Calls over time chart (Recharts area chart, 7/30 day toggle)
│   Row 3: Recent hot leads (score 7+) quick view
│   Row 4: Active campaigns progress
│
├── /calls ................... Call log
│   Filters: date range, outcome, truck type, lead score, campaign, search
│   Table: date, phone, name, duration, outcome (badge), score, truck type, campaign
│   Click row → slide-over drawer with full transcript + audio + lead data
│   Actions: Create Lead, Add to DNC, Re-call
│
├── /leads ................... Lead pipeline
│   Toggle: Kanban view / Table view
│   Kanban columns: New → Qualified → Callback Scheduled → Contacted → Negotiating → Closed Won → Closed Lost
│   Cards: name, phone, truck type, score badge, callback date
│   Drag to move between stages
│   Click card → lead detail modal (contact info, call history, notes, assignment)
│
├── /campaigns ............... Campaign manager
│   Active campaigns list with progress bars
│   "New Campaign" button → multi-step wizard:
│     Step 1: Name + description
│     Step 2: Upload CSV (drag-drop, validate, DNC check, show preview)
│     Step 3: Schedule (calls/hour, window, timezone, retries)
│     Step 4: Review + Launch
│   Campaign detail view: stats + lead-by-lead status table
│
├── /settings
│   ├── /settings/company .... Edit company details + AI script
│   ├── /settings/billing .... Current plan, usage meter, upgrade/downgrade, payment history
│   ├── /settings/dnc ........ DNC list manager (table, add, bulk upload, remove)
│   ├── /settings/calling .... Calling hours, retry rules, blackout dates
│   └── /settings/team ....... Invite members, assign roles, remove
│
└── /admin (YOUR internal admin — not client-facing)
    ├── /admin/orgs .......... All organizations, their plans, usage
    ├── /admin/revenue ........ MRR, churn, LTV, revenue by plan
    ├── /admin/phone-pool .... Manage Twilio number pool + assignments
    └── /admin/health ........ API costs, call volumes, error rates
```

### Auth Flow

```javascript
// Sign up → create org → link user → redirect to onboarding
const signUp = async (email, password, companyName) => {
  // 1. Create auth user
  const { data: authData, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;

  // 2. Create organization
  const slug = companyName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  const { data: org } = await supabase.from('organizations').insert({
    name: companyName,
    slug,
    owner_id: authData.user.id,
    plan: 'trial',
    calls_limit_per_month: 50, // Trial: 50 free calls
  }).select().single();

  // 3. Create profile linked to org
  await supabase.from('profiles').insert({
    id: authData.user.id,
    org_id: org.id,
    email,
    role: 'owner',
  });

  // 4. Assign a phone number from pool
  const { data: phoneNumber } = await supabase.from('phone_number_pool')
    .update({ assigned_to_org: org.id, status: 'assigned' })
    .eq('status', 'available')
    .limit(1)
    .select()
    .single();

  if (phoneNumber) {
    await supabase.from('organizations').update({
      assigned_phone_number_id: phoneNumber.twilio_sid,
      assigned_phone_number: phoneNumber.phone_number,
    }).eq('id', org.id);
  }

  // 5. Create a default Vapi assistant for this org (via your backend)
  await fetch('/api/vapi/create-assistant', {
    method: 'POST',
    body: JSON.stringify({ org_id: org.id }),
  });

  // 6. Redirect to onboarding
  navigate('/onboarding/company');
};
```

### Plan Gating Component

```javascript
function PlanGate({ requiredPlan, children, fallback }) {
  const { organization } = useOrganization();
  
  const planHierarchy = { trial: 0, pay_per_lead: 1, starter: 2, growth: 3, scale: 4 };
  const hasAccess = planHierarchy[organization.plan] >= planHierarchy[requiredPlan];
  
  if (!hasAccess) return fallback || <UpgradePrompt requiredPlan={requiredPlan} />;
  return children;
}

// Usage:
<PlanGate requiredPlan="growth">
  <CampaignManager />
</PlanGate>
```

### Usage Tracking Component

```javascript
function UsageMeter() {
  const { organization } = useOrganization();
  const used = organization.calls_used_this_month;
  const limit = organization.calls_limit_per_month;
  const percentage = Math.min((used / limit) * 100, 100);
  
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span>{used} / {limit} calls used</span>
        <span>{limit - used} remaining</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full mt-1">
        <div 
          className={`h-2 rounded-full ${percentage > 90 ? 'bg-red-500' : percentage > 70 ? 'bg-yellow-500' : 'bg-green-500'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {percentage >= 90 && (
        <p className="text-red-500 text-xs mt-1">
          Running low! <Link to="/settings/billing">Upgrade plan</Link>
        </p>
      )}
    </div>
  );
}
```

---

## Part 8: Payment Integration

### Recommended: LemonSqueezy (Works from Pakistan)

LemonSqueezy acts as Merchant of Record — they handle tax compliance globally, and pay out via Payoneer (available in Pakistan). No US entity needed.

**Setup steps:**
1. Create LemonSqueezy account
2. Create 4 products:
   - Pay-Per-Lead (usage-based — may need custom implementation)
   - Starter ($149/month)
   - Growth ($299/month)
   - Scale ($499/month)
3. Each product generates a checkout URL
4. Use LemonSqueezy webhook to update organization plan in Supabase

**Webhook handler:**
```javascript
// POST /api/webhooks/lemonsqueezy
export default async function handler(req) {
  const event = await req.json();
  
  switch (event.meta.event_name) {
    case 'subscription_created':
      const orgId = event.meta.custom_data?.org_id;
      const plan = mapVariantToPlan(event.data.attributes.variant_id);
      
      await supabase.from('organizations').update({
        payment_provider: 'lemonsqueezy',
        payment_customer_id: event.data.attributes.customer_id,
        payment_subscription_id: event.data.id,
        plan: plan,
        plan_status: 'active',
        calls_limit_per_month: getPlanCallLimit(plan),
      }).eq('id', orgId);
      break;
      
    case 'subscription_payment_success':
      // Reset monthly usage on successful payment
      await supabase.from('organizations').update({
        calls_used_this_month: 0,
        billing_cycle_start: new Date().toISOString(),
        plan_status: 'active',
      }).eq('payment_subscription_id', event.data.id);
      break;
      
    case 'subscription_payment_failed':
      await supabase.from('organizations').update({
        plan_status: 'past_due',
      }).eq('payment_subscription_id', event.data.id);
      break;
      
    case 'subscription_cancelled':
      await supabase.from('organizations').update({
        plan: 'cancelled',
        plan_status: 'cancelled',
      }).eq('payment_subscription_id', event.data.id);
      break;
  }
  
  return new Response('OK', { status: 200 });
}

function getPlanCallLimit(plan) {
  const limits = {
    trial: 50,
    pay_per_lead: 999999, // No limit, charged per call
    starter: 250,
    growth: 750,
    scale: 2000,
  };
  return limits[plan] || 50;
}
```

### Migration Path to Stripe

Once you hit $2,000+ MRR, set up Stripe Atlas ($500, creates US LLC). Then:
1. Create equivalent products in Stripe
2. Migrate existing customers (offer a billing switch)
3. Lower processing fees (Stripe 2.9% vs LemonSqueezy ~5%)

### Paying YOUR Vapi/Twilio Bills from Pakistan

- **Payoneer card**: Virtual/physical card funded from your Payoneer balance. Use to pay Vapi and Twilio monthly invoices.
- **Wise card**: Same concept. Lower fees for USD transactions.
- Both work with international merchants that accept Mastercard/Visa.

---

## Part 9: Compliance & Legal

### TCPA (Telephone Consumer Protection Act) — MUST FOLLOW

- **No calls before 8AM or after 9PM** in the recipient's timezone
- **DNC list**: If someone says "stop calling," you MUST add them to DNC immediately
- **Frequency limits**: Don't call the same number more than once per 7 days
- **Caller ID**: Must show a real, callback-capable number (never spoofed)
- Your platform must enforce these rules automatically — clients can't override them

### STIR/SHAKEN (Anti-Spam)

- Register your Twilio numbers with Free Caller Registry
- Implement STIR/SHAKEN attestation on all outbound calls
- This prevents your numbers from showing "Spam Likely" on caller ID
- Twilio handles most of this, but you need to register the numbers properly

### DNC Management (Built Into Platform)

- Global DNC check before every call
- Auto-add to DNC when AI detects "stop calling" or similar phrases
- Manual DNC management in dashboard
- CSV bulk upload for DNC lists
- DNC is per-organization (each client has their own list)

---

## Part 10: Go-To-Market Strategy

### Target Customers (In Priority Order)

1. **Small dispatching companies (1-5 dispatchers)** — Currently cold calling manually. Your SaaS replaces their most hated task.
2. **New dispatchers** — Huge market of people starting dispatching businesses (popular on YouTube/TikTok). They need tools from day one.
3. **Dispatching coaches/courses** — They have audiences of aspiring dispatchers. Partner with them.
4. **Freight brokerages** — Same cold calling problem, different angle.

### Where to Find Them

- **Facebook**: "Truck Dispatching Business," "Owner Operator Networking" (100K+ members each)
- **YouTube**: Truck dispatching content creators (50K-200K subscribers)
- **TikTok**: #truckdispatcher (millions of views)
- **Reddit**: r/Truckers, r/FreightBrokers
- **FMCSA database**: Public list of all registered carriers

### Launch Playbook

**Pre-launch (Week 1-2):**
- Landing page with waitlist (track signups)
- 60-second demo video: show AI making a real call, trucker responding, lead appearing in dashboard
- Post in 5-10 Facebook dispatching groups (don't spam — provide value, mention tool casually)

**Beta (Week 3-4):**
- Recruit 5 beta users (offer Pay-Per-Lead model — zero risk for them)
- Onboard them personally via Zoom (white-glove)
- Daily feedback collection
- Fix bugs, improve UX based on real usage
- Record 2-3 video testimonials

**Public Launch (Month 2):**
- Launch on Product Hunt
- Partner with 1-2 dispatching YouTubers for sponsored video
- Meta this: cold call dispatching companies using YOUR OWN AI platform

---

## Part 11: Step-by-Step Execution Plan

### Week 1-2: CRM Dashboard MVP
- [ ] Build the core dashboard (call logs, lead pipeline, campaign manager)
- [ ] Use the existing CRM prompt file for detailed specifications
- [ ] Mock data for development (seed Supabase with test calls/leads)
- [ ] Deploy frontend on Vercel, database on Supabase
- [ ] Record a demo video of the working dashboard

### Week 3: Multi-Tenancy
- [ ] Create `organizations` table and all schema from Part 5
- [ ] Add `org_id` to all existing tables
- [ ] Implement RLS policies
- [ ] Build signup flow (create user → create org → link → redirect to onboarding)
- [ ] Build onboarding wizard (4 steps: company → script → test → plan)
- [ ] Test: create 2 test orgs, verify complete data isolation

### Week 4: Payment + Usage Tracking
- [ ] Create LemonSqueezy account + products (4 plans)
- [ ] Build /pricing page with plan comparison
- [ ] Implement LemonSqueezy checkout integration
- [ ] Build webhook handler for subscription events
- [ ] Build usage tracking (call counter, usage meter in dashboard)
- [ ] Implement plan-based feature gating
- [ ] Test: full signup → payment → onboarding → dashboard flow

### Week 5: Vapi + Twilio Integration (Your Accounts)
- [ ] Create Vapi account, set up master API key
- [ ] Create Twilio account, buy 10-20 US phone numbers
- [ ] Build phone_number_pool management (admin panel)
- [ ] Build Vapi assistant creation flow (auto-create per org from template)
- [ ] Build Vapi webhook endpoint (the handler from Part 6)
- [ ] Build campaign engine (CSV upload → schedule → call via Vapi → webhook → store)
- [ ] Test: upload CSV → launch campaign → receive webhook → see results in dashboard

### Week 6: Landing Page + Polish
- [ ] Build marketing landing page
- [ ] Write pricing page copy
- [ ] Create polished demo video
- [ ] Set up error monitoring (Sentry)
- [ ] Set up analytics (PostHog)
- [ ] Set up transactional emails (Resend)
- [ ] QA: test all flows end-to-end

### Week 7-8: Beta Launch
- [ ] Recruit 5 beta users from Facebook groups
- [ ] Onboard personally (Zoom calls)
- [ ] Monitor calls, fix issues daily
- [ ] Collect feedback, iterate on UX
- [ ] Get video testimonials
- [ ] Prepare for public launch

### Month 3+: Growth
- [ ] Public launch
- [ ] Content marketing (blog, social media)
- [ ] YouTube partnerships
- [ ] Add advanced features based on beta feedback (SMS, multi-agent, A/B testing)
- [ ] Scale to 20+ customers

---

## Quick Reference: Complete Tech Stack

| Layer | Tool | Who Pays | Cost |
|-------|------|----------|------|
| Frontend | React (Vite) + Tailwind | You | Free |
| Hosting | Vercel | You | Free → $20/mo |
| Database + Auth | Supabase | You | Free → $25/mo |
| Payments | LemonSqueezy → Stripe | You (% of revenue) | ~5% |
| AI Voice Agent | Vapi | You (baked into pricing) | $0.05/min |
| LLM | GPT-4o-mini via Vapi | You (baked into pricing) | $0.02/min |
| Voice Synthesis | ElevenLabs via Vapi | You (baked into pricing) | $0.03/min |
| Telephony | Twilio | You (baked into pricing) | $0.02/min |
| Transactional Email | Resend | You | Free tier |
| Error Monitoring | Sentry | You | Free tier |
| Analytics | PostHog | You | Free tier |

---

## Summary: Why This Business Model Works

1. **ONE bill, ONE price** — Client doesn't think about APIs, accounts, or technical setup
2. **Pay-Per-Lead gets people in the door** — Zero risk offer, they only pay for results
3. **Beats overseas callers on value** — More calls, consistent quality, built-in CRM, no management overhead
4. **You control the infrastructure** — Better reliability, easier debugging, single point of management
5. **High retention** — All their leads, campaigns, and history are in your platform. Switching is painful
6. **Expansion revenue** — Clients naturally upgrade as they grow (more calls → higher plan)
7. **Low fixed costs** — $70/month keeps the lights on while you grow
8. **Your unfair advantage** — You can build the React frontend yourself. Most competitors outsource this at $5,000-15,000
