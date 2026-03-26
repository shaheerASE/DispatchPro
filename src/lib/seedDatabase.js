// ============================================================
// DispatchPro — Database Seed Script
// Inserts realistic trucking industry test data into Supabase
// Run via: Settings > Seed Database button, or browser console
// ============================================================

import { supabase } from './supabase';

// ============================================================
// HELPER DATA
// ============================================================
const firstNames = [
  'Bobby', 'James', 'Willie', 'Carlos', 'Daryl', 'Frank', 'Eddie', 'Hector',
  'Travis', 'Roy', 'Dale', 'Duane', 'Larry', 'Jerome', 'Curtis', 'Glen',
  'Ray', 'Billy', 'Tommy', 'Randy', 'Danny', 'Clyde', 'Earl', 'Vernon',
  'Otis', 'Chester', 'Leon', 'Marvin', 'Wayne', 'Benny', 'Luther', 'Ricky',
  'Leroy', 'Alvin', 'Terrence', 'Pete', 'Dwight', 'Ronnie', 'Floyd', 'Melvin',
  'Buck', 'Virgil', 'Clayton', 'Lester', 'Ruben', 'Archie', 'Clifton', 'Jimmie',
  'Ernesto', 'Miguel',
];

const lastNames = [
  'Johnson', 'Williams', 'Garcia', 'Martinez', 'Davis', 'Rodriguez', 'Wilson',
  'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez',
  'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Lewis', 'Robinson',
  'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Hill',
  'Green', 'Adams', 'Baker', 'Nelson', 'Carter', 'Mitchell', 'Parker', 'Evans',
  'Edwards', 'Collins', 'Stewart', 'Morris', 'Murphy', 'Cook', 'Rogers',
  'Morgan', 'Peterson', 'Cooper', 'Reed', 'Bailey',
];

const companyPrefixes = [
  'Eagle', 'Star', 'Summit', 'Prime', 'Atlas', 'Frontier', 'Diamond', 'Patriot',
  'Liberty', 'Thunder', 'Pioneer', 'Blue Ridge', 'Lone Star', 'Golden State',
  'Ironclad', 'Titan', 'Crossroads', 'Heartland', 'Silver Line', 'Big Sky',
  'Cascade', 'Horizon', 'Sunbelt', 'Northern', 'Southern Cross', 'Westbound',
  'Interstate', 'Valley', 'Highlander', 'Red Arrow',
];

const companySuffixes = [
  'Trucking LLC', 'Transport Inc', 'Freight Services', 'Logistics LLC',
  'Hauling Co', 'Express LLC', 'Carriers Inc', 'Moving LLC',
];

const laneOptions = [
  'TX-CA', 'IL-FL', 'OH-GA', 'PA-TX', 'MI-TN', 'IN-NC', 'WI-AZ',
  'MN-TX', 'GA-NJ', 'FL-NY', 'CA-WA', 'TX-IL', 'NC-OH', 'VA-FL',
  'TN-PA', 'MO-CA', 'AL-MI', 'LA-TX', 'OK-CO', 'KY-SC',
];

const tagOptions = [
  'hot_lead', 'owner_operator', 'fleet_owner', 'new_authority',
  'experienced', 'high_priority', 'price_sensitive', 'needs_followup',
  'referred', 'returning_customer',
];

const truckTypes = ['dry_van', 'reefer', 'flatbed', 'box_truck'];

const transcriptTemplates = {
  not_interested: [
    "AI: Hi, this is Alex from DispatchPro. We help owner-operators find consistent high-paying freight. Do you have a moment?\nCustomer: Not really, I already have a dispatcher.\nAI: No problem at all. If things ever change, we'd love to help. Have a great day!",
    "AI: Good afternoon! I'm calling from DispatchPro about our dispatch services for carriers.\nCustomer: I'm not interested, thanks.\nAI: Understood, appreciate your time. Take care!",
    "AI: Hi there, this is DispatchPro calling. We specialize in finding loads for independent truckers.\nCustomer: Look, I've been doing this 20 years and I find my own loads. Not interested.\nAI: I respect that experience. If you ever want to free up that time, give us a call. Thanks!",
    "AI: Hello, is this the owner? I'm with DispatchPro, we help carriers maximize their revenue per mile.\nCustomer: Yeah that's me but I'm locked into a contract right now.\nAI: Understood. When does your current agreement end?\nCustomer: Not for another 8 months.\nAI: Got it. We'll follow up then. Thanks for your time!",
  ],
  interested: [
    "AI: Hi, this is Alex from DispatchPro. We help owner-operators find consistent loads at top rates.\nCustomer: Yeah? What kind of rates are we talking?\nAI: We typically get our carriers 15-20% above average market rates on dedicated lanes.\nCustomer: That sounds good. Can you send me some more info?\nAI: Absolutely, I'll send that right over. What's the best email for you?",
    "AI: Good morning! DispatchPro here. We provide dispatch services for trucking companies.\nCustomer: I've actually been thinking about switching dispatchers. What do you charge?\nAI: We work on a small percentage of the load, typically 5-7%. No upfront costs.\nCustomer: That's competitive. Let me think about it and I'll call you back this week.",
    "AI: Hi, I'm calling from DispatchPro. We help carriers fill empty miles and boost revenue.\nCustomer: I'm listening. I've been running half empty lately.\nAI: That's exactly what we solve. What lanes do you typically run?\nCustomer: Mostly Texas to California and back.\nAI: Perfect, that's one of our strongest corridors. Let me have one of our specialists reach out with specific numbers.",
  ],
  callback_requested: [
    "AI: Hi, this is DispatchPro calling about our dispatch services.\nCustomer: Hey, I'm actually driving right now. Can you call me back tomorrow morning?\nAI: Of course! What time works best?\nCustomer: Around 9 AM Central.\nAI: Perfect, we'll call you at 9 AM Central tomorrow. Drive safe!",
    "AI: Good afternoon, DispatchPro here. We help trucking companies find better freight.\nCustomer: I'm interested but I'm at a shipper right now getting loaded. Call me back Friday?\nAI: Sure thing! Friday it is. Have a good haul!",
  ],
  dnc_requested: [
    "AI: Hi, this is Alex from DispatchPro—\nCustomer: Take me off your list. Don't call this number again.\nAI: I apologize for the inconvenience. I'll remove you from our list right away. Have a good day.",
    "AI: Good afternoon, I'm calling from DispatchPro—\nCustomer: I've told you people before, stop calling me!\nAI: I'm very sorry about that. I'm removing your number from our system permanently right now.",
  ],
  voicemail_left: [
    "AI: Hi, this message is for the owner. My name is Alex from DispatchPro. We help owner-operators and small fleets find consistent, high-paying loads. I'd love to chat about how we can help your business. Please give us a call back at 555-0100. Thanks!",
  ],
  no_answer: [
    "No answer - call rang to voicemail, no message left.",
    "No answer - line busy, will retry.",
  ],
};

const summaryTemplates = {
  not_interested: [
    'Owner-operator not interested, already has dispatch service.',
    'Declined services, under existing contract for 8 more months.',
    'Long-time independent, prefers finding own loads.',
    'Recently signed with competitor. Timing issue.',
    'Not interested at this time. Polite decline.',
  ],
  interested: [
    'Interested in rates, requested info packet via email.',
    'Considering switching dispatchers, asked about pricing structure.',
    'Running half empty on return trips, very interested in our TX-CA lane coverage.',
    'Fleet owner expanding, needs dispatch help for new trucks.',
  ],
  callback_requested: [
    'Driving, requested callback tomorrow 9 AM Central.',
    'At shipper, asked to call back Friday.',
    'Interested but busy, callback scheduled for next Monday.',
  ],
  dnc_requested: [
    'Requested immediate removal from call list. Added to DNC.',
    'Hostile response, demanded no more calls. Added to DNC.',
  ],
  voicemail_left: [
    'Voicemail left with callback number and brief service description.',
  ],
  no_answer: [
    'No answer, no voicemail left. Will retry.',
    'Line busy, scheduled for retry.',
  ],
};

// ============================================================
// RANDOM HELPERS
// ============================================================
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generatePhone(index) {
  const area = String(200 + (index % 800)).padStart(3, '0');
  const mid = String(100 + randomInt(0, 899)).padStart(3, '0');
  const end = String(1000 + randomInt(0, 8999)).padStart(4, '0');
  return `+1${area}${mid}${end}`;
}

function generateMC() {
  return `MC-${randomInt(100000, 999999)}`;
}

function pickOutcome(index) {
  const r = index % 20;
  if (r < 12) return 'not_interested';
  if (r < 15) return 'interested';
  if (r < 17) return 'callback_requested';
  if (r === 17) return 'dnc_requested';
  if (r === 18) return 'voicemail_left';
  return 'no_answer';
}

// ============================================================
// SEED FUNCTION
// ============================================================
export async function seedDatabase() {
  const results = { campaigns: 0, calls: 0, leads: 0, campaignLeads: 0, dnc: 0, errors: [] };

  // Get current user's profile ID (for created_by and assigned_to)
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('You must be logged in to seed the database.');
  const userId = user.id;

  // ----------------------------------------------------------
  // 1. CAMPAIGNS
  // ----------------------------------------------------------
  const campaignsToInsert = [
    {
      name: 'Q1 Owner-Operator Outreach',
      description: 'Target independent owner-operators with 1-5 trucks looking for consistent freight and dispatch services across major US corridors.',
      status: 'active',
      total_leads: 500,
      calls_completed: 142,
      calls_per_hour: 25,
      max_concurrent_calls: 3,
      calling_window_start: '09:00',
      calling_window_end: '17:00',
      calling_timezone: 'America/Chicago',
      retry_enabled: true,
      retry_delay_hours: 4,
      max_retries: 2,
      created_by: userId,
      started_at: new Date(Date.now() - 25 * 86400000).toISOString(),
    },
    {
      name: 'Midwest Reefer Fleet Expansion',
      description: 'Completed campaign targeting reefer carriers in IL, OH, IN, MI, and WI for temperature-controlled freight dispatch partnerships.',
      status: 'completed',
      total_leads: 300,
      calls_completed: 300,
      calls_per_hour: 20,
      max_concurrent_calls: 2,
      calling_window_start: '08:00',
      calling_window_end: '18:00',
      calling_timezone: 'America/New_York',
      retry_enabled: true,
      retry_delay_hours: 6,
      max_retries: 1,
      created_by: userId,
      started_at: new Date(Date.now() - 55 * 86400000).toISOString(),
      completed_at: new Date(Date.now() - 15 * 86400000).toISOString(),
    },
    {
      name: 'Flatbed Carrier Spring Push',
      description: 'Draft campaign for spring construction season targeting flatbed carriers in the Southeast and Texas regions.',
      status: 'draft',
      total_leads: 0,
      calls_completed: 0,
      calls_per_hour: 30,
      max_concurrent_calls: 5,
      calling_window_start: '09:00',
      calling_window_end: '16:00',
      calling_timezone: 'America/Denver',
      created_by: userId,
    },
  ];

  const { data: campaigns, error: campErr } = await supabase
    .from('campaigns')
    .insert(campaignsToInsert)
    .select();

  if (campErr) {
    results.errors.push(`Campaigns: ${campErr.message}`);
    return results;
  }
  results.campaigns = campaigns.length;

  const campaignIds = campaigns.map((c) => c.id);

  // ----------------------------------------------------------
  // 2. CALLS (60 calls spread over 30 days)
  // ----------------------------------------------------------
  const callsToInsert = [];
  const TOTAL_CALLS = 60;

  for (let i = 0; i < TOTAL_CALLS; i++) {
    const outcome = pickOutcome(i);
    const daysAgo = randomInt(0, 29);
    const hoursOffset = randomInt(8, 18);
    const minutesOffset = randomInt(0, 59);
    const createdAt = new Date(
      Date.now() - daysAgo * 86400000 - (24 - hoursOffset) * 3600000 - minutesOffset * 60000
    );
    const durationSeconds =
      outcome === 'no_answer' ? randomInt(10, 30) :
      outcome === 'voicemail_left' ? randomInt(30, 60) :
      randomInt(60, 300);
    const endedAt = new Date(createdAt.getTime() + durationSeconds * 1000);
    const firstName = pick(firstNames);
    const lastName = pick(lastNames);
    const truckType = pick(truckTypes);
    const fleetSize = randomInt(1, 15);
    const leadScore =
      outcome === 'interested' ? randomInt(6, 10) :
      outcome === 'callback_requested' ? randomInt(5, 8) :
      outcome === 'not_interested' ? randomInt(1, 4) :
      outcome === 'voicemail_left' ? randomInt(2, 5) :
      randomInt(0, 3);

    // Spread calls across campaign 1 (active) and campaign 2 (completed)
    const campaignId = i < 45 ? campaignIds[0] : campaignIds[1];

    callsToInsert.push({
      vapi_call_id: `vapi-seed-${Date.now()}-${i}-${randomInt(10000, 99999)}`,
      campaign_id: campaignId,
      customer_phone: generatePhone(i),
      customer_name: `${firstName} ${lastName}`,
      status: outcome === 'no_answer' ? 'no_answer' : 'completed',
      outcome,
      duration_seconds: durationSeconds,
      transcript: pick(transcriptTemplates[outcome]),
      summary: pick(summaryTemplates[outcome]),
      lead_score: leadScore,
      truck_type: truckType,
      fleet_size: fleetSize,
      mc_number: generateMC(),
      preferred_lanes: pickN(laneOptions, randomInt(1, 3)).join(', '),
      cost_cents: randomInt(15, 50),
      created_at: createdAt.toISOString(),
      ended_at: endedAt.toISOString(),
    });
  }

  const { data: calls, error: callErr } = await supabase
    .from('calls')
    .insert(callsToInsert)
    .select();

  if (callErr) {
    results.errors.push(`Calls: ${callErr.message}`);
    return results;
  }
  results.calls = calls.length;

  // ----------------------------------------------------------
  // 3. LEADS (25 leads across pipeline stages)
  // ----------------------------------------------------------
  const interestedCalls = calls.filter(
    (c) => c.outcome === 'interested' || c.outcome === 'callback_requested'
  );

  const stageDistribution = [
    ...Array(5).fill('new'),
    ...Array(4).fill('qualified'),
    ...Array(4).fill('callback_scheduled'),
    ...Array(4).fill('contacted'),
    ...Array(3).fill('negotiating'),
    ...Array(3).fill('closed_won'),
    ...Array(2).fill('closed_lost'),
  ];

  const leadsToInsert = [];
  for (let i = 0; i < stageDistribution.length; i++) {
    const sourceCall = interestedCalls[i % interestedCalls.length];
    const stage = stageDistribution[i];
    const companyName = `${pick(companyPrefixes)} ${pick(companySuffixes)}`;
    const lanes = pickN(laneOptions, randomInt(1, 3)).join(', ');
    const tags = pickN(tagOptions, randomInt(1, 3));
    const leadScore =
      stage === 'closed_won' ? randomInt(8, 10) :
      stage === 'negotiating' ? randomInt(7, 9) :
      stage === 'callback_scheduled' ? randomInt(5, 8) :
      stage === 'qualified' ? randomInt(5, 7) :
      stage === 'contacted' ? randomInt(4, 7) :
      stage === 'closed_lost' ? randomInt(2, 5) :
      randomInt(3, 6);

    const callbackDatetime = stage === 'callback_scheduled'
      ? new Date(Date.now() + randomInt(1, 7) * 86400000).toISOString()
      : null;

    const lostReason = stage === 'closed_lost'
      ? pick(['Went with competitor', 'Price too high', 'No longer in business'])
      : null;

    leadsToInsert.push({
      call_id: sourceCall?.id || null,
      campaign_id: sourceCall?.campaign_id || campaignIds[0],
      name: sourceCall?.customer_name || `${pick(firstNames)} ${pick(lastNames)}`,
      phone: sourceCall?.customer_phone || generatePhone(500 + i),
      company_name: companyName,
      mc_number: sourceCall?.mc_number || generateMC(),
      truck_type: sourceCall?.truck_type || pick(truckTypes),
      fleet_size: sourceCall?.fleet_size || randomInt(1, 10),
      preferred_lanes: lanes,
      stage,
      lead_score: leadScore,
      assigned_to: userId,
      callback_datetime: callbackDatetime,
      tags,
      lost_reason: lostReason,
      source: 'ai_cold_call',
      created_at: new Date(Date.now() - randomInt(0, 25) * 86400000).toISOString(),
    });
  }

  const { data: leads, error: leadErr } = await supabase
    .from('leads')
    .insert(leadsToInsert)
    .select();

  if (leadErr) {
    results.errors.push(`Leads: ${leadErr.message}`);
    return results;
  }
  results.leads = leads.length;

  // ----------------------------------------------------------
  // 4. CAMPAIGN LEADS (15 entries for active campaign)
  // ----------------------------------------------------------
  const campaignLeadsToInsert = [];
  for (let i = 0; i < 15; i++) {
    const called = i < 10;
    const matchingCall = called ? calls[i] : null;

    campaignLeadsToInsert.push({
      campaign_id: campaignIds[0],
      phone: generatePhone(700 + i),
      name: `${pick(firstNames)} ${pick(lastNames)}`,
      company: `${pick(companyPrefixes)} ${pick(companySuffixes)}`,
      status: called ? 'called' : 'pending',
      call_id: matchingCall?.id || null,
    });
  }

  const { data: cl, error: clErr } = await supabase
    .from('campaign_leads')
    .insert(campaignLeadsToInsert)
    .select();

  if (clErr) {
    results.errors.push(`Campaign Leads: ${clErr.message}`);
  } else {
    results.campaignLeads = cl.length;
  }

  // ----------------------------------------------------------
  // 5. DNC LIST (5 entries)
  // ----------------------------------------------------------
  const dncCalls = calls.filter((c) => c.outcome === 'dnc_requested');
  const dncToInsert = [];

  for (let i = 0; i < 5; i++) {
    const src = dncCalls[i % Math.max(dncCalls.length, 1)];
    dncToInsert.push({
      phone: src ? src.customer_phone : generatePhone(900 + i),
      reason: src ? 'customer_requested' : 'manual_entry',
      added_by: 'system',
    });
  }

  const { data: dnc, error: dncErr } = await supabase
    .from('dnc_list')
    .insert(dncToInsert)
    .select();

  if (dncErr) {
    results.errors.push(`DNC: ${dncErr.message}`);
  } else {
    results.dnc = dnc.length;
  }

  return results;
}

// ============================================================
// CLEAR FUNCTION (to reset before re-seeding)
// ============================================================
export async function clearDatabase() {
  const tables = ['campaign_leads', 'dnc_list', 'leads', 'calls', 'campaigns'];
  const errors = [];

  for (const table of tables) {
    const { error } = await supabase.from(table).delete().neq('id', '00000000-0000-0000-0000-000000000000');
    if (error) errors.push(`${table}: ${error.message}`);
  }

  return { cleared: errors.length === 0, errors };
}
