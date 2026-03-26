import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function mapOutcome(analysis: Record<string, unknown>): string {
  if (analysis.dnc_requested) return 'dnc_requested';
  if (analysis.callback_requested) return 'callback_requested';
  if (analysis.interested) return 'interested';
  if (analysis.interested === false) return 'not_interested';
  return 'no_answer';
}

function parseCallbackDate(callbackStr: string): string | null {
  if (!callbackStr) return null;

  const now = new Date();
  const lower = callbackStr.toLowerCase();

  if (lower.includes('tomorrow')) {
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const timeMatch = lower.match(/(\d{1,2})\s*(am|pm)/i);
    if (timeMatch) {
      let hours = parseInt(timeMatch[1]);
      if (timeMatch[2].toLowerCase() === 'pm' && hours !== 12) hours += 12;
      if (timeMatch[2].toLowerCase() === 'am' && hours === 12) hours = 0;
      tomorrow.setHours(hours, 0, 0, 0);
    } else {
      tomorrow.setHours(14, 0, 0, 0); // Default 2pm
    }

    return tomorrow.toISOString();
  }

  // Try direct date parse
  const parsed = new Date(callbackStr);
  if (!isNaN(parsed.getTime())) {
    return parsed.toISOString();
  }

  // Default: next business day at 2pm
  const nextDay = new Date(now);
  nextDay.setDate(nextDay.getDate() + 1);
  nextDay.setHours(14, 0, 0, 0);
  return nextDay.toISOString();
}

function callContainsDNCRequest(transcript: string | null): boolean {
  if (!transcript) return false;
  const lower = transcript.toLowerCase();
  const dncPhrases = [
    'stop calling',
    'do not call',
    "don't call",
    'remove my number',
    'take me off',
    'never call again',
    'put me on the do not call',
  ];
  return dncPhrases.some((phrase) => lower.includes(phrase));
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405, headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const payload = await req.json();

    if (payload.type !== 'end-of-call-report') {
      return new Response(
        JSON.stringify({ success: true, message: 'Event type ignored' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }

    const call = payload.call;
    if (!call?.id || !call?.customer?.number) {
      return new Response(
        JSON.stringify({ success: false, message: 'Invalid payload: missing call id or customer number' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      );
    }

    const analysis = call.analysis || {};

    // 1. Insert call record
    const { data: callData, error: callError } = await supabase
      .from('calls')
      .insert({
        vapi_call_id: call.id,
        customer_phone: call.customer.number,
        customer_name: call.customer.name || null,
        status: 'completed',
        outcome: mapOutcome(analysis),
        duration_seconds: call.duration || 0,
        transcript: call.transcript || null,
        summary: call.summary || null,
        recording_url: call.recordingUrl || null,
        lead_score: analysis.lead_score || null,
        analysis: analysis,
        truck_type: analysis.truck_type || null,
        fleet_size: analysis.fleet_size || null,
        mc_number: analysis.mc_number || null,
        preferred_lanes: analysis.preferred_lanes || null,
        callback_datetime: analysis.callback_requested
          ? parseCallbackDate(analysis.callback_requested)
          : null,
        cost_cents: Math.round((call.cost || 0) * 100),
        ended_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (callError) {
      console.error('Error inserting call:', callError);
      return new Response(
        JSON.stringify({ success: false, message: callError.message }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
      );
    }

    // 2. Auto-create lead if interested or high score
    if (analysis.interested || (analysis.lead_score && analysis.lead_score >= 6)) {
      const { error: leadError } = await supabase.from('leads').insert({
        call_id: callData.id,
        campaign_id: callData.campaign_id || null,
        name: call.customer.name || null,
        phone: call.customer.number,
        mc_number: analysis.mc_number || null,
        truck_type: analysis.truck_type || null,
        fleet_size: analysis.fleet_size || null,
        preferred_lanes: analysis.preferred_lanes || null,
        lead_score: analysis.lead_score || null,
        stage: analysis.callback_requested ? 'callback_scheduled' : 'qualified',
        callback_datetime: analysis.callback_requested
          ? parseCallbackDate(analysis.callback_requested)
          : null,
        source: 'ai_cold_call',
      });

      if (leadError) {
        console.error('Error creating lead:', leadError);
      }
    }

    // 3. Auto-DNC if requested
    if (analysis.dnc_requested || callContainsDNCRequest(call.transcript)) {
      const { error: dncError } = await supabase.from('dnc_list').upsert(
        {
          phone: call.customer.number,
          reason: 'requested_on_call',
          added_by: 'ai_agent',
        },
        { onConflict: 'phone' }
      );

      if (dncError) {
        console.error('Error adding to DNC:', dncError);
      }
    }

    // 4. Update campaign_leads status if applicable
    if (callData.campaign_id) {
      await supabase
        .from('campaign_leads')
        .update({ status: 'called', call_id: callData.id })
        .eq('campaign_id', callData.campaign_id)
        .eq('phone', call.customer.number)
        .eq('status', 'pending');

      // Increment campaign calls_completed counter
      await supabase.rpc('increment_campaign_calls', {
        campaign_id_input: callData.campaign_id,
      }).catch(() => {
        // Fallback: manual update
        supabase
          .from('campaigns')
          .select('calls_completed')
          .eq('id', callData.campaign_id)
          .single()
          .then(({ data: campaign }) => {
            if (campaign) {
              supabase
                .from('campaigns')
                .update({ calls_completed: (campaign.calls_completed || 0) + 1 })
                .eq('id', callData.campaign_id);
            }
          });
      });
    }

    return new Response(
      JSON.stringify({ success: true, call_id: callData.id }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );
  } catch (err) {
    console.error('Webhook error:', err);
    return new Response(
      JSON.stringify({ success: false, message: 'Internal server error' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
