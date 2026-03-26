-- ============================================
-- DispatchPro CRM Database Schema
-- ============================================

-- TABLE: profiles (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'closer' CHECK (role IN ('admin', 'manager', 'closer')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- TABLE: campaigns
CREATE TABLE public.campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'completed', 'cancelled')),
  total_leads INTEGER DEFAULT 0,
  calls_completed INTEGER DEFAULT 0,
  calls_per_hour INTEGER DEFAULT 20,
  max_concurrent_calls INTEGER DEFAULT 3,
  calling_window_start TIME DEFAULT '09:00',
  calling_window_end TIME DEFAULT '17:00',
  calling_timezone TEXT DEFAULT 'America/Chicago',
  retry_enabled BOOLEAN DEFAULT true,
  retry_delay_hours INTEGER DEFAULT 4,
  max_retries INTEGER DEFAULT 1,
  vapi_assistant_id TEXT,
  twilio_phone_number_id TEXT,
  created_by UUID REFERENCES public.profiles(id),
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- TABLE: calls
CREATE TABLE public.calls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vapi_call_id TEXT UNIQUE NOT NULL,
  campaign_id UUID REFERENCES public.campaigns(id) ON DELETE SET NULL,
  customer_phone TEXT NOT NULL,
  customer_name TEXT,
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'ringing', 'in_progress', 'completed', 'failed', 'no_answer', 'voicemail')),
  outcome TEXT CHECK (outcome IN ('interested', 'not_interested', 'callback_requested', 'dnc_requested', 'voicemail_left', 'no_answer', 'wrong_number')),
  duration_seconds INTEGER DEFAULT 0,
  transcript TEXT,
  summary TEXT,
  recording_url TEXT,
  lead_score INTEGER CHECK (lead_score >= 0 AND lead_score <= 10),
  analysis JSONB DEFAULT '{}',
  truck_type TEXT,
  fleet_size INTEGER,
  mc_number TEXT,
  preferred_lanes TEXT,
  callback_datetime TIMESTAMPTZ,
  cost_cents INTEGER DEFAULT 0,
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  ended_at TIMESTAMPTZ
);

-- TABLE: leads
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  call_id UUID REFERENCES public.calls(id) ON DELETE SET NULL,
  campaign_id UUID REFERENCES public.campaigns(id) ON DELETE SET NULL,
  name TEXT,
  phone TEXT NOT NULL,
  email TEXT,
  company_name TEXT,
  mc_number TEXT,
  dot_number TEXT,
  truck_type TEXT,
  fleet_size INTEGER,
  preferred_lanes TEXT,
  stage TEXT NOT NULL DEFAULT 'new' CHECK (stage IN ('new', 'qualified', 'callback_scheduled', 'contacted', 'negotiating', 'closed_won', 'closed_lost')),
  lead_score INTEGER CHECK (lead_score >= 0 AND lead_score <= 10),
  assigned_to UUID REFERENCES public.profiles(id),
  notes TEXT,
  callback_datetime TIMESTAMPTZ,
  last_contacted_at TIMESTAMPTZ,
  lost_reason TEXT,
  tags TEXT[] DEFAULT '{}',
  source TEXT DEFAULT 'ai_cold_call',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- TABLE: dnc_list (Do Not Call)
CREATE TABLE public.dnc_list (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone TEXT UNIQUE NOT NULL,
  reason TEXT DEFAULT 'requested',
  added_by TEXT DEFAULT 'system',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- TABLE: campaign_leads (CSV uploaded leads for a campaign)
CREATE TABLE public.campaign_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  phone TEXT NOT NULL,
  name TEXT,
  company TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'called', 'skipped_dnc', 'skipped_duplicate', 'failed')),
  call_id UUID REFERENCES public.calls(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- INDEXES for performance
-- ============================================
CREATE INDEX idx_calls_campaign ON public.calls(campaign_id);
CREATE INDEX idx_calls_status ON public.calls(status);
CREATE INDEX idx_calls_outcome ON public.calls(outcome);
CREATE INDEX idx_calls_created ON public.calls(created_at DESC);
CREATE INDEX idx_leads_stage ON public.leads(stage);
CREATE INDEX idx_leads_assigned ON public.leads(assigned_to);
CREATE INDEX idx_leads_score ON public.leads(lead_score DESC);
CREATE INDEX idx_campaign_leads_campaign ON public.campaign_leads(campaign_id);
CREATE INDEX idx_campaign_leads_status ON public.campaign_leads(status);
CREATE INDEX idx_dnc_phone ON public.dnc_list(phone);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dnc_list ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaign_leads ENABLE ROW LEVEL SECURITY;

-- Read policies
CREATE POLICY "Authenticated users can read all" ON public.profiles FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can read campaigns" ON public.campaigns FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can read calls" ON public.calls FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can read leads" ON public.leads FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can read dnc" ON public.dnc_list FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can read campaign_leads" ON public.campaign_leads FOR SELECT USING (auth.role() = 'authenticated');

-- Write policies
CREATE POLICY "Auth users can insert calls" ON public.calls FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth users can update calls" ON public.calls FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can manage leads" ON public.leads FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can manage campaigns" ON public.campaigns FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can manage dnc" ON public.dnc_list FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can manage campaign_leads" ON public.campaign_leads FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth users can manage profiles" ON public.profiles FOR ALL USING (auth.role() = 'authenticated');

-- ============================================
-- FUNCTION: auto-update updated_at timestamp
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_campaigns_updated_at BEFORE UPDATE ON public.campaigns FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_leads_updated_at BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================
-- FUNCTION: auto-create profile on signup
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)), NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- REALTIME: enable for live updates
-- ============================================
ALTER PUBLICATION supabase_realtime ADD TABLE public.calls;
ALTER PUBLICATION supabase_realtime ADD TABLE public.leads;
ALTER PUBLICATION supabase_realtime ADD TABLE public.campaigns;
