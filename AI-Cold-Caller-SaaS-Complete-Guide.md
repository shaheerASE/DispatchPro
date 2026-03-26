# AI Cold Caller SaaS — Complete Business & Technical Guide
## From "What is truck dispatching?" to "Launching a multi-tenant SaaS product"

---

## Part 1: Understanding the Truck Dispatching Business

### What Is Truck Dispatching?

In the United States, the trucking industry moves about 72% of all freight by weight. There are roughly 3.5 million truck drivers, and a significant portion of them are **owner-operators** — people who own their own truck and run their own small business (usually 1-5 trucks).

These owner-operators are excellent at driving. They are terrible at sales, negotiations, and paperwork. They need loads (freight) to haul, but finding profitable loads, negotiating good rates with freight brokers, and handling the mountains of paperwork is a full-time job on its own.

That's where a **truck dispatcher** comes in.

### What Does a Dispatcher Actually Do?

A dispatcher is essentially a personal business manager for truckers. Their daily work includes:

1. **Finding loads** — Searching load boards (DAT, Truckstop.com, 123Loadboard) for available freight that matches the trucker's location, truck type, and preferred routes.

2. **Negotiating rates** — Calling freight brokers to negotiate the best possible rate per mile. A good dispatcher can get $0.30-0.50 more per mile than a trucker would get on their own. On a 1,000-mile load, that's $300-500 extra.

3. **Route planning** — Making sure the trucker always has a load waiting at their delivery destination so they don't deadhead (drive empty) back. Dead miles = zero revenue.

4. **Paperwork** — Handling rate confirmations, bills of lading, invoices, factoring company communication, and compliance documents.

5. **Problem solving** — Dealing with breakdowns, detention time (when a shipper takes too long to load/unload), and schedule changes.

### How Dispatchers Make Money

Dispatchers charge owner-operators a **commission of 5-10% of the gross revenue** from each load, with 5-7% being the most common range.

**Example math:**
- A reefer trucker runs a load from Miami to Atlanta: $3,200
- Dispatcher takes 6% commission: **$192**
- If that trucker does 4-5 loads per week: **$768-960/week** from one trucker
- A dispatcher managing 15 truckers: **$11,520-14,400/month**

The dispatcher's costs are minimal — phone, internet, load board subscriptions ($150-400/month), and their time. This makes dispatching a high-margin business.

### Key Industry Terms You Need to Know

| Term | What It Means |
|------|--------------|
| **Owner-operator** | Someone who owns their truck and operates as an independent business |
| **MC number** | Motor Carrier number — a federal license to operate as a carrier. Format: MC-123456. Issued by FMCSA |
| **DOT number** | Department of Transportation number — required for all commercial vehicles |
| **Load board** | A marketplace where shippers/brokers post available freight. DAT and Truckstop are the biggest |
| **Freight broker** | A middleman between shippers (who have cargo) and carriers (who have trucks) |
| **Dry van** | Enclosed box trailer — the most common truck type. Hauls general merchandise |
| **Reefer** | Refrigerated trailer — hauls food, medicine, flowers. Pays 15-25% more than dry van |
| **Flatbed** | Open trailer with no sides/roof — hauls construction materials, machinery, oversized loads |
| **Box truck** | Smaller enclosed truck (26ft max). Used for local/regional deliveries |
| **Lanes** | Regular routes a trucker prefers to run. Example: "I run Southeast lanes" = FL, GA, SC, NC, TN |
| **Deadhead** | Driving empty with no load. Every deadhead mile costs money with zero revenue |
| **Detention time** | Time spent waiting at shipper/receiver facilities beyond the free time (usually 2 hours). Should be billed |
| **Rate per mile** | How much the trucker gets paid per mile driven. National average: ~$2.50-3.50 depending on truck type |
| **Factoring** | A financial service where a company buys the trucker's invoices at a discount and pays them immediately instead of waiting 30-90 days |
| **FMCSA** | Federal Motor Carrier Safety Administration — the federal agency that regulates trucking |
| **STIR/SHAKEN** | Telecom protocol that verifies caller ID to prevent spam labeling. Critical for cold calling |
| **DNC list** | Do Not Call list — legally required to maintain and respect |
| **TCPA** | Telephone Consumer Protection Act — federal law governing cold calls. No calls before 8AM or after 9PM in recipient's timezone |

### Why AI Cold Calling Fits Perfectly Here

The #1 bottleneck for dispatching companies is **client acquisition**. Finding new truckers to dispatch for is the hardest part. Currently, dispatchers:

- Cold call from FMCSA databases (publicly available list of all MC numbers)
- Post on social media (Facebook trucking groups, TikTok)
- Ask for referrals from existing clients

Cold calling is by far the most scalable method, but it's brutal work — 95% rejection rate, repetitive script, and you need to make 100+ calls to find 2-3 interested truckers.

This is exactly the work AI can replace. The AI agent handles the high-volume, low-conversion cold calls. When it finds an interested trucker, it books a callback with a human closer who seals the deal.

---

## Part 2: Your SaaS Product — What You're Building

### The Vision

You're not building a CRM for one dispatching company. You're building **a platform that any dispatching company can sign up for** to get AI-powered cold calling + lead management + campaign automation.

Think of it like this: You're building the "GoHighLevel for truck dispatching" — a vertical SaaS specifically for the dispatching industry.

### Product Name Ideas (pick one or brainstorm)
- DispatchFlow
- TruckLeads AI
- LoadCaller
- DispatchPilot
- CarrierReach

### Core Value Proposition

**For dispatching companies:** "Get 500+ cold calls per day for a fraction of a human caller's cost. AI finds interested truckers, you close the deals."

**The math that sells it:**
- Human cold caller (US): $2,000-4,000/month for 50-80 calls/day
- Human cold caller (overseas): $300-600/month for 50-80 calls/day
- Your SaaS: $200-600/month subscription + ~$500/month API costs for 500+ calls/day

### How It Works (User Journey)

1. Dispatching company signs up on your website
2. They pick a pricing plan (Starter / Growth / Scale)
3. They enter payment info (Stripe handles billing)
4. They're dropped into the dashboard
5. In Settings, they connect their Vapi account (paste API key) and Gmail (OAuth)
6. They upload a CSV of trucker phone numbers
7. They configure their AI agent's script (company name, commission %, lanes, etc.)
8. They launch a campaign
9. The AI makes calls, qualifies leads, and populates their dashboard
10. Their human closers follow up with hot leads

### What Each User Gets (Multi-Tenant Features)

Each customer who signs up gets their own isolated workspace with:
- Their own call logs (only their calls)
- Their own lead pipeline
- Their own campaigns
- Their own DNC list
- Their own AI agent script/configuration
- Their own analytics
- Their own team members

---

## Part 3: Technical Architecture for Multi-Tenant SaaS

### Database Schema Changes (Supabase)

Your current schema needs these additions for multi-tenancy:

```sql
-- 1. Organizations table (new)
CREATE TABLE public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL, -- for subdomain or URL: app.yoursaas.com/org/slug
  owner_id UUID REFERENCES auth.users(id),
  
  -- Subscription
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  plan TEXT DEFAULT 'trial', -- 'trial', 'starter', 'growth', 'scale'
  plan_status TEXT DEFAULT 'trialing', -- 'trialing', 'active', 'past_due', 'cancelled'
  trial_ends_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '14 days'),
  
  -- Connected services (BYOK - Bring Your Own Keys)
  vapi_api_key_encrypted TEXT, -- AES-256 encrypted
  vapi_assistant_id TEXT,
  twilio_phone_number_id TEXT,
  gmail_refresh_token_encrypted TEXT, -- OAuth refresh token, encrypted
  
  -- Business details (for AI script)
  company_display_name TEXT, -- "DispatchPro"
  commission_percentage DECIMAL(4,2), -- 5.00, 7.00
  covered_lanes TEXT[], -- ['Southeast US', 'Texas to Florida']
  closer_name TEXT, -- "Mike" (human closer for callbacks)
  mc_number TEXT,
  dot_number TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Add org_id to EVERY existing table
ALTER TABLE public.profiles ADD COLUMN org_id UUID REFERENCES public.organizations(id);
ALTER TABLE public.calls ADD COLUMN org_id UUID REFERENCES public.organizations(id);
ALTER TABLE public.leads ADD COLUMN org_id UUID REFERENCES public.organizations(id);
ALTER TABLE public.campaigns ADD COLUMN org_id UUID REFERENCES public.organizations(id);
ALTER TABLE public.dnc_list ADD COLUMN org_id UUID REFERENCES public.organizations(id);
ALTER TABLE public.campaign_leads ADD COLUMN org_id UUID REFERENCES public.organizations(id);

-- 3. Create indexes for performance
CREATE INDEX idx_calls_org_id ON public.calls(org_id);
CREATE INDEX idx_leads_org_id ON public.leads(org_id);
CREATE INDEX idx_campaigns_org_id ON public.campaigns(org_id);

-- 4. Row Level Security (the magic of multi-tenancy)
-- This ensures Client A NEVER sees Client B's data

-- Helper function: get current user's org_id
CREATE OR REPLACE FUNCTION public.get_user_org_id()
RETURNS UUID AS $$
  SELECT org_id FROM public.profiles WHERE id = auth.uid()
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Apply RLS to calls table (repeat this pattern for ALL tables)
ALTER TABLE public.calls ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can only see their org calls" ON public.calls;
CREATE POLICY "Users can only see their org calls" ON public.calls
  FOR SELECT USING (org_id = public.get_user_org_id());

CREATE POLICY "Users can insert calls for their org" ON public.calls
  FOR INSERT WITH CHECK (org_id = public.get_user_org_id());

CREATE POLICY "Users can update their org calls" ON public.calls
  FOR UPDATE USING (org_id = public.get_user_org_id());

-- Repeat for: leads, campaigns, dnc_list, campaign_leads
```

### Stripe Integration

```
Pricing Tiers (suggested):

Starter — $197/month
  - Up to 100 calls/day
  - 1 AI agent
  - 1 phone number
  - Basic analytics
  - 2 team members

Growth — $397/month (most popular)
  - Up to 500 calls/day
  - 3 AI agents (cold call + follow-up + re-engagement)
  - 3 phone numbers
  - Advanced analytics + A/B testing
  - 5 team members
  - CRM integrations (HubSpot, GoHighLevel)

Scale — $697/month
  - Unlimited calls
  - Unlimited agents
  - 10 phone numbers
  - White-label option
  - Unlimited team members
  - Priority support
  - Custom integrations
```

**Stripe Implementation Overview:**

```javascript
// 1. Create checkout session (when user clicks "Subscribe")
// Backend: /api/stripe/create-checkout
const session = await stripe.checkout.sessions.create({
  customer_email: user.email,
  mode: 'subscription',
  line_items: [{
    price: 'price_starter_monthly', // Stripe Price ID
    quantity: 1,
  }],
  success_url: 'https://app.yoursaas.com/onboarding?session_id={CHECKOUT_SESSION_ID}',
  cancel_url: 'https://app.yoursaas.com/pricing',
  metadata: {
    org_id: organization.id,
    user_id: user.id,
  },
});

// 2. Webhook handler (Stripe calls this when events happen)
// Backend: /api/webhooks/stripe
switch (event.type) {
  case 'checkout.session.completed':
    // User just subscribed — activate their account
    await supabase.from('organizations').update({
      stripe_customer_id: session.customer,
      stripe_subscription_id: session.subscription,
      plan: 'starter',
      plan_status: 'active',
    }).eq('id', session.metadata.org_id);
    break;
    
  case 'invoice.payment_failed':
    // Payment failed — show warning, restrict features after grace period
    await supabase.from('organizations').update({
      plan_status: 'past_due',
    }).eq('stripe_customer_id', event.data.object.customer);
    break;
    
  case 'customer.subscription.deleted':
    // Cancelled — downgrade to free/locked
    await supabase.from('organizations').update({
      plan: 'cancelled',
      plan_status: 'cancelled',
    }).eq('stripe_customer_id', event.data.object.customer);
    break;
}
```

### BYOK (Bring Your Own Keys) Architecture

```
How API key management works:

1. User pastes their Vapi API key in Settings
2. Your backend encrypts it with AES-256 using a server-side secret
3. Encrypted key is stored in Supabase (organizations.vapi_api_key_encrypted)
4. When making a Vapi call, backend:
   a. Fetches the encrypted key from Supabase
   b. Decrypts it server-side
   c. Uses it to call Vapi API on behalf of the client
5. The key is NEVER sent to the frontend after initial submission

Why BYOK matters:
- You don't pay for client's API usage (they pay Vapi/Twilio directly)
- Your revenue is pure subscription fee (high margin)
- Clients maintain control of their accounts
- No billing surprises for you
```

### Gmail Integration (OAuth 2.0)

The Gmail connection lets your platform send follow-up emails and notifications from the client's actual email address.

```
Flow:
1. User clicks "Connect Gmail" in Settings
2. Your app redirects to Google OAuth consent screen
3. User authorizes your app to send emails on their behalf
4. Google returns an authorization code
5. Your backend exchanges code for access_token + refresh_token
6. Store refresh_token (encrypted) in organizations table
7. When sending emails, use refresh_token to get fresh access_token
8. Send emails via Gmail API using the client's address

Required Google Cloud Console setup:
- Create OAuth 2.0 Client ID
- Add authorized redirect URI
- Request scope: https://www.googleapis.com/auth/gmail.send
- Get app verified by Google (required for production)
```

---

## Part 4: Frontend Architecture (React)

### New Pages Needed (on top of existing CRM dashboard)

```
Public Pages (no auth):
├── / ..................... Landing page (marketing)
├── /pricing .............. Pricing tiers with Stripe checkout
├── /login ................ Supabase auth (email + password)
├── /signup ............... Create account → create organization
└── /forgot-password ...... Password reset

Onboarding Flow (after signup):
├── /onboarding/company .... Enter company details (name, MC#, commission %)
├── /onboarding/connect .... Connect Vapi + Twilio accounts
├── /onboarding/script ..... Customize AI agent script
└── /onboarding/test ....... Make a test call to verify setup

Dashboard (existing pages, now multi-tenant):
├── /dashboard ............ Analytics home (unchanged, just scoped to org)
├── /calls ................ Call log (unchanged, RLS handles scoping)
├── /leads ................ Lead pipeline (unchanged)
├── /campaigns ............ Campaign manager (unchanged)
├── /settings
│   ├── /settings/general ....... Company info + AI script
│   ├── /settings/connections ... Vapi key, Twilio, Gmail OAuth
│   ├── /settings/billing ....... Stripe customer portal
│   ├── /settings/team .......... Invite/manage team members
│   └── /settings/dnc ........... DNC list manager
└── /admin (your internal use only)
    ├── /admin/customers ........ See all organizations
    ├── /admin/revenue .......... MRR, churn, LTV
    └── /admin/health ........... System monitoring
```

### Auth Flow with Supabase

```javascript
// In your React app's auth context:

// Sign up flow
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123',
});

// After signup, create their organization
const { data: org } = await supabase.from('organizations').insert({
  name: 'ABC Dispatch',
  slug: 'abc-dispatch',
  owner_id: data.user.id,
}).select().single();

// Link user to organization
await supabase.from('profiles').update({
  org_id: org.id,
  role: 'owner',
}).eq('id', data.user.id);

// Now RLS automatically scopes ALL queries to this org
// When this user queries calls, leads, campaigns — they only see their own data
```

### Protecting Routes Based on Plan

```javascript
// React component to gate features by plan
function PlanGate({ requiredPlan, children, fallback }) {
  const { organization } = useOrganization(); // custom hook
  
  const planHierarchy = {
    trial: 0,
    starter: 1,
    growth: 2,
    scale: 3,
  };
  
  const hasAccess = planHierarchy[organization.plan] >= planHierarchy[requiredPlan];
  
  if (!hasAccess) return fallback || <UpgradePrompt requiredPlan={requiredPlan} />;
  return children;
}

// Usage:
<PlanGate requiredPlan="growth">
  <ABTestingFeature />
</PlanGate>
```

---

## Part 5: Pricing Strategy & Revenue Model

### Your Revenue Streams

1. **Monthly SaaS subscription** — $197-697/month per client (your main revenue)
2. **Setup/onboarding fee** — $500-1,000 one-time (optional, for white-glove setup)
3. **Custom script writing** — $200-500 per custom AI script
4. **Overage charges** — If a Starter plan client exceeds 100 calls/day

### Revenue Projections

| Milestone | Customers | Avg MRR/Customer | Total MRR | Annual Revenue |
|-----------|-----------|------------------|-----------|----------------|
| Month 3 | 5 | $297 | $1,485 | $17,820 |
| Month 6 | 15 | $347 | $5,205 | $62,460 |
| Month 12 | 40 | $397 | $15,880 | $190,560 |
| Month 18 | 80 | $447 | $35,760 | $429,120 |

### Your Costs (Very Low)

| Item | Monthly Cost |
|------|-------------|
| Supabase Pro | $25 |
| Vercel Pro | $20 |
| Domain | ~$1 |
| Stripe fees (2.9% + 30¢) | ~3% of revenue |
| **Total fixed costs** | **~$50/month** |

You don't pay Vapi, Twilio, or LLM costs — clients pay their own. Your gross margin is 95%+.

---

## Part 6: Go-To-Market Strategy

### Target Customers

1. **Small dispatching companies (1-5 dispatchers)** — They're currently cold calling manually or not cold calling at all. Your SaaS is their first automated solution.

2. **Dispatching coaches/courses** — There's a huge "how to start a dispatching business" industry on YouTube/TikTok. These coaches have audiences of aspiring dispatchers who need tools.

3. **Freight brokerages** — Same cold calling problem, different angle. They cold call truckers to fill their loads.

### Where to Find Them

- **Facebook groups**: "Truck Dispatching Business", "Owner Operator Networking" (100K+ members each)
- **YouTube**: Truck dispatching content creators (many have 50K-200K subscribers)
- **Reddit**: r/Truckers, r/FreightBrokers
- **TikTok**: #truckdispatcher (millions of views)
- **FMCSA database**: Publicly available list of all registered carriers. This is also where your clients get their cold call lists from.
- **LinkedIn**: Freight and logistics professionals

### Launch Strategy

**Phase 1 (Pre-launch):**
- Build a landing page with a waitlist
- Create a demo video showing the AI making a real call
- Post in Facebook trucking/dispatching groups
- Reach out to 5-10 dispatching companies for beta testing

**Phase 2 (Beta):**
- Offer 5 beta users free access for 30 days in exchange for feedback
- Use their feedback to polish the product
- Get 2-3 video testimonials

**Phase 3 (Launch):**
- Launch on Product Hunt
- Partner with 1-2 dispatching YouTubers for sponsored content
- Start cold outreach to dispatching companies (use your own product to do this!)

---

## Part 7: Step-by-Step Execution Plan

### Week 1-2: Complete the Single-Client Dashboard
- [ ] Finish the CRM dashboard using your existing prompt (call logs, leads, campaigns)
- [ ] Deploy on Vercel + Supabase
- [ ] Test with mock data
- [ ] Record a demo video

### Week 3: Add Multi-Tenancy
- [ ] Create `organizations` table in Supabase
- [ ] Add `org_id` to all existing tables
- [ ] Implement RLS policies (using get_user_org_id() function)
- [ ] Add signup flow (create user → create org → link user to org)
- [ ] Test: create 2 test orgs, verify data isolation

### Week 4: Add Stripe Billing
- [ ] Create Stripe account (via Stripe Atlas for US LLC, or Paddle as alternative)
- [ ] Create 3 Product + Price objects in Stripe (Starter, Growth, Scale)
- [ ] Build /pricing page with plan comparison
- [ ] Implement Stripe Checkout session creation
- [ ] Build webhook handler for subscription events
- [ ] Add plan-based feature gating in React
- [ ] Test: complete a test subscription flow end-to-end

### Week 5: BYOK + Onboarding
- [ ] Build Settings > Connections page (Vapi API key input, Gmail OAuth)
- [ ] Implement server-side encryption for API keys
- [ ] Build onboarding wizard (company details → connections → script → test call)
- [ ] Build the "make a test call" feature in onboarding
- [ ] Test: full signup → payment → onboarding → first call flow

### Week 6: Landing Page + Launch Prep
- [ ] Build marketing landing page (React — this is your strength)
- [ ] Write pricing page copy
- [ ] Create demo video
- [ ] Set up analytics (Plausible or PostHog free tier)
- [ ] Set up error monitoring (Sentry free tier)
- [ ] Set up transactional emails (Resend — 3,000 free/month)

### Week 7-8: Beta Launch
- [ ] Recruit 5 beta users from Facebook dispatching groups
- [ ] Onboard them personally (white glove)
- [ ] Collect feedback daily
- [ ] Fix bugs, polish UX
- [ ] Get testimonials

### Month 3+: Growth
- [ ] Launch publicly
- [ ] Content marketing (blog posts about AI in trucking)
- [ ] Partner with dispatching YouTubers
- [ ] Add advanced features based on beta feedback
- [ ] Build Phase 4 features (multi-agent, CRM integrations, SMS)

---

## Part 8: Stripe Atlas & Pakistan Considerations

### Getting Paid (The Pakistan Challenge)

Stripe doesn't directly support Pakistani businesses, so you have several options:

**Option 1: Stripe Atlas (Recommended for SaaS)**
- Cost: $500 one-time
- Creates a US LLC (Delaware) with an EIN
- Opens a US bank account (Mercury or Silicon Valley Bank)
- Gives you full Stripe access
- You can then wire profits to Pakistan via Wise/Payoneer
- Timeline: 2-3 weeks to set up

**Option 2: Paddle**
- Merchant of Record (they handle tax compliance globally)
- Works with Pakistani businesses directly
- Takes ~5% + $0.50 per transaction (higher than Stripe)
- Simpler setup, no US entity needed

**Option 3: LemonSqueezy**
- Similar to Paddle — Merchant of Record model
- Slightly cheaper fees
- Good for SaaS products
- Pays out via Payoneer (which works in Pakistan)

### Recommended Approach

Start with **LemonSqueezy or Paddle** to get revenue flowing immediately (no US LLC needed). Once you hit $2,000+ MRR, invest in **Stripe Atlas** for lower fees and more control.

---

## Summary: What Makes This a Strong SaaS Play

1. **Clear pain point**: Dispatchers hate cold calling but need new clients
2. **Quantifiable ROI**: Easy to show "AI makes 500 calls for $500 vs human makes 80 calls for $3,000"
3. **Low competition**: No dedicated AI cold calling SaaS exists specifically for dispatching
4. **High retention**: Once a company's leads and campaigns are in your system, switching is painful
5. **Expansion revenue**: Clients naturally upgrade as they scale (more calls → higher plan)
6. **Low infrastructure cost**: Clients pay their own API costs, you just collect subscription fees
7. **Your unfair advantage**: You're a React developer who can build the frontend yourself. Most AI agencies outsource this at $5,000-15,000.

---

## Quick Reference: Tech Stack

| Layer | Tool | Cost |
|-------|------|------|
| Frontend | React.js (Vite) + Tailwind CSS | Free |
| Hosting | Vercel | Free → $20/mo |
| Database + Auth | Supabase | Free → $25/mo |
| Payments | Stripe (via Atlas) or LemonSqueezy | % of revenue |
| AI Voice | Vapi (client pays) | $0.05/min |
| LLM | GPT-4o-mini (client pays via Vapi) | $0.02/min |
| Voice Synthesis | ElevenLabs (client pays via Vapi) | $0.03/min |
| Telephony | Twilio (client pays) | $0.02/min |
| Email | Gmail API (client's account) | Free |
| Transactional Email | Resend | Free tier |
| Error Monitoring | Sentry | Free tier |
| Analytics | PostHog or Plausible | Free tier |
