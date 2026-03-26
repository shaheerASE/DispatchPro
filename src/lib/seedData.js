// Seed data for DispatchPro CRM Dashboard
// AI Cold Calling Agency targeting trucking companies

// ============================================================
// PROFILES (5 team members)
// ============================================================
export const seedProfiles = [
  {
    id: 'uuid-profile-1',
    full_name: 'Marcus Rivera',
    email: 'marcus.rivera@dispatchpro.ai',
    role: 'admin',
    avatar_url: null,
    created_at: new Date(Date.now() - 90 * 86400000).toISOString(),
  },
  {
    id: 'uuid-profile-2',
    full_name: 'Sarah Chen',
    email: 'sarah.chen@dispatchpro.ai',
    role: 'manager',
    avatar_url: null,
    created_at: new Date(Date.now() - 85 * 86400000).toISOString(),
  },
  {
    id: 'uuid-profile-3',
    full_name: 'Derek Washington',
    email: 'derek.washington@dispatchpro.ai',
    role: 'closer',
    avatar_url: null,
    created_at: new Date(Date.now() - 60 * 86400000).toISOString(),
  },
  {
    id: 'uuid-profile-4',
    full_name: 'Jessica Martinez',
    email: 'jessica.martinez@dispatchpro.ai',
    role: 'closer',
    avatar_url: null,
    created_at: new Date(Date.now() - 45 * 86400000).toISOString(),
  },
  {
    id: 'uuid-profile-5',
    full_name: 'Tyler Brooks',
    email: 'tyler.brooks@dispatchpro.ai',
    role: 'manager',
    avatar_url: null,
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
];

// ============================================================
// CAMPAIGNS (3 campaigns)
// ============================================================
export const seedCampaigns = [
  {
    id: 'uuid-campaign-1',
    name: 'Q1 Owner-Operator Outreach',
    description: 'Target independent owner-operators with 1-5 trucks looking for consistent freight and dispatch services across major US corridors.',
    status: 'active',
    total_leads: 500,
    completed_calls: 142,
    created_by: 'uuid-profile-1',
    created_at: new Date(Date.now() - 28 * 86400000).toISOString(),
    updated_at: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: 'uuid-campaign-2',
    name: 'Midwest Reefer Fleet Expansion',
    description: 'Completed campaign targeting reefer carriers in IL, OH, IN, MI, and WI for temperature-controlled freight dispatch partnerships.',
    status: 'completed',
    total_leads: 300,
    completed_calls: 300,
    created_by: 'uuid-profile-2',
    created_at: new Date(Date.now() - 60 * 86400000).toISOString(),
    updated_at: new Date(Date.now() - 15 * 86400000).toISOString(),
  },
  {
    id: 'uuid-campaign-3',
    name: 'Flatbed Carrier Spring Push',
    description: 'Draft campaign for spring construction season targeting flatbed carriers in the Southeast and Texas regions.',
    status: 'draft',
    total_leads: 0,
    completed_calls: 0,
    created_by: 'uuid-profile-5',
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
    updated_at: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
];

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
  'referred', 'returning_customer', 'spanish_speaking', 'night_driver',
  'team_driver', 'dedicated_lane', 'hazmat_certified',
];

const transcriptTemplates = {
  not_interested: [
    "AI: Hi, this is Alex from DispatchPro. We help owner-operators find consistent high-paying freight. Do you have a moment? Customer: Not really, I already have a dispatcher. AI: No problem at all. If things ever change, we'd love to help. Have a great day!",
    "AI: Good afternoon! I'm calling from DispatchPro about our dispatch services for carriers. Customer: I'm not interested, thanks. AI: Understood, appreciate your time. Take care!",
    "AI: Hi there, this is DispatchPro calling. We specialize in finding loads for independent truckers. Customer: Look, I've been doing this 20 years and I find my own loads. Not interested. AI: I respect that experience. If you ever want to free up that time, give us a call. Thanks!",
    "AI: Hello, is this the owner? I'm with DispatchPro, we help carriers maximize their revenue per mile. Customer: Yeah that's me but I'm locked into a contract right now. AI: Understood. When does your current agreement end? Customer: Not for another 8 months. AI: Got it. We'll follow up then. Thanks for your time!",
    "AI: Hi, calling from DispatchPro about freight dispatch services. Customer: We just signed with someone else last week. AI: Oh, timing! Well if you ever need a backup option, keep us in mind. Have a good one!",
  ],
  interested: [
    "AI: Hi, this is Alex from DispatchPro. We help owner-operators find consistent loads at top rates. Customer: Yeah? What kind of rates are we talking? AI: We typically get our carriers 15-20% above average market rates on dedicated lanes. Customer: That sounds good. Can you send me some more info? AI: Absolutely, I'll send that right over. What's the best email for you?",
    "AI: Good morning! DispatchPro here. We provide dispatch services for trucking companies. Customer: I've actually been thinking about switching dispatchers. What do you charge? AI: We work on a small percentage of the load, typically 5-7%. No upfront costs. Customer: That's competitive. Let me think about it and I'll call you back this week.",
    "AI: Hi, I'm calling from DispatchPro. We help carriers fill empty miles and boost revenue. Customer: I'm listening. I've been running half empty lately. AI: That's exactly what we solve. What lanes do you typically run? Customer: Mostly Texas to California and back. AI: Perfect, that's one of our strongest corridors. Let me have one of our specialists reach out with specific numbers.",
  ],
  callback_requested: [
    "AI: Hi, this is DispatchPro calling about our dispatch services. Customer: Hey, I'm actually driving right now. Can you call me back tomorrow morning? AI: Of course! What time works best? Customer: Around 9 AM Central. AI: Perfect, we'll call you at 9 AM Central tomorrow. Drive safe!",
    "AI: Good afternoon, DispatchPro here. We help trucking companies find better freight. Customer: I'm interested but I'm at a shipper right now getting loaded. Call me back Friday? AI: Sure thing! Friday it is. Have a good haul!",
  ],
  dnc_requested: [
    "AI: Hi, this is Alex from DispatchPro— Customer: Take me off your list. Don't call this number again. AI: I apologize for the inconvenience. I'll remove you from our list right away. Have a good day.",
    "AI: Good afternoon, I'm calling from DispatchPro— Customer: I've told you people before, stop calling me! AI: I'm very sorry about that. I'm removing your number from our system permanently right now. You won't receive any more calls.",
  ],
  voicemail_left: [
    "AI: Hi, this message is for the owner. My name is Alex from DispatchPro. We help owner-operators and small fleets find consistent, high-paying loads. I'd love to chat about how we can help your business. Please give us a call back at 555-0100. Again, that's DispatchPro, 555-0100. Thanks!",
    "AI: Hello, this is DispatchPro reaching out about our freight dispatch services. We specialize in helping carriers like you maximize revenue per mile. If you're interested in learning more, call us at 555-0100. Have a great day!",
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
    'Long-time independent, prefers finding own loads. Not interested.',
    'Recently signed with competitor. Timing issue.',
    'Not interested at this time. Polite decline.',
    'Has internal dispatch team, no need for outside services.',
    'Said rates are too high for his operation.',
    'Not looking to change anything right now.',
  ],
  interested: [
    'Interested in rates, requested info packet via email.',
    'Considering switching dispatchers, asked about pricing structure.',
    'Running half empty on return trips, very interested in our TX-CA lane coverage.',
    'Fleet owner expanding, needs dispatch help for new trucks.',
    'Interested, wants to compare our rates with current provider.',
    'Asked detailed questions about service, seems ready to move forward.',
  ],
  callback_requested: [
    'Driving, requested callback tomorrow 9 AM Central.',
    'At shipper, asked to call back Friday.',
    'In meeting, wants callback after 3 PM today.',
    'Interested but busy, callback scheduled for next Monday.',
    'Asked to call back when partner is available to discuss.',
  ],
  dnc_requested: [
    'Requested immediate removal from call list. Added to DNC.',
    'Hostile response, demanded no more calls. Added to DNC.',
  ],
  voicemail_left: [
    'Voicemail left with callback number and brief service description.',
    'Left message highlighting rate advantages and callback info.',
  ],
  no_answer: [
    'No answer, no voicemail left. Will retry.',
    'Line busy, scheduled for retry.',
  ],
};

// Deterministic pseudo-random using a seed for reproducibility
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);

function pick(arr) {
  return arr[Math.floor(rand() * arr.length)];
}

function pickN(arr, n) {
  const shuffled = [...arr].sort(() => rand() - 0.5);
  return shuffled.slice(0, n);
}

function randomInt(min, max) {
  return Math.floor(rand() * (max - min + 1)) + min;
}

function generatePhone(index) {
  const prefix = '+1555';
  const suffix = String(1000 + index).padStart(4, '0');
  return `${prefix}${suffix}`;
}

function generateMC() {
  return `MC-${String(randomInt(100000, 999999))}`;
}

function pickTruckType() {
  const r = rand();
  if (r < 0.4) return 'dry_van';
  if (r < 0.7) return 'reefer';
  if (r < 0.9) return 'flatbed';
  return 'box_truck';
}

function pickOutcome(index) {
  // 60% not_interested, 15% interested, 10% callback, 5% dnc, 5% voicemail, 5% no_answer
  const r = index % 20;
  if (r < 12) return 'not_interested';
  if (r < 15) return 'interested';
  if (r < 17) return 'callback_requested';
  if (r === 17) return 'dnc_requested';
  if (r === 18) return 'voicemail_left';
  return 'no_answer';
}

// ============================================================
// CALLS (150 calls over 30 days)
// ============================================================
const TOTAL_CALLS = 155;

export const seedCalls = [];

for (let i = 0; i < TOTAL_CALLS; i++) {
  const callNum = String(i + 1).padStart(3, '0');
  const outcome = pickOutcome(i);
  const daysAgo = randomInt(0, 29);
  const hoursOffset = randomInt(8, 18); // business hours
  const minutesOffset = randomInt(0, 59);
  const createdAt = new Date(
    Date.now() - daysAgo * 86400000 - (24 - hoursOffset) * 3600000 - minutesOffset * 60000
  );
  const durationSeconds =
    outcome === 'no_answer'
      ? randomInt(10, 30)
      : outcome === 'voicemail_left'
        ? randomInt(30, 60)
        : randomInt(60, 300);
  const endedAt = new Date(createdAt.getTime() + durationSeconds * 1000);
  const firstName = pick(firstNames);
  const lastName = pick(lastNames);
  const customerName = `${firstName} ${lastName}`;
  const truckType = pickTruckType();
  const fleetSize = randomInt(1, 15);

  const leadScore =
    outcome === 'interested'
      ? randomInt(6, 10)
      : outcome === 'callback_requested'
        ? randomInt(5, 8)
        : outcome === 'not_interested'
          ? randomInt(1, 4)
          : outcome === 'voicemail_left'
            ? randomInt(2, 5)
            : randomInt(0, 3);

  // Most calls from campaign 1 (active), some from campaign 2 (completed)
  const campaignId = i < 120 ? 'uuid-campaign-1' : 'uuid-campaign-2';

  seedCalls.push({
    id: `uuid-call-${callNum}`,
    vapi_call_id: `vapi-${callNum}-${randomInt(10000, 99999)}`,
    campaign_id: campaignId,
    customer_phone: generatePhone(i),
    customer_name: customerName,
    status: outcome === 'no_answer' ? 'no_answer' : 'completed',
    outcome,
    duration_seconds: durationSeconds,
    transcript: pick(transcriptTemplates[outcome]),
    summary: pick(summaryTemplates[outcome]),
    lead_score: leadScore,
    truck_type: truckType,
    fleet_size: fleetSize,
    mc_number: generateMC(),
    cost_cents: randomInt(15, 50),
    created_at: createdAt.toISOString(),
    ended_at: endedAt.toISOString(),
  });
}

// ============================================================
// LEADS (40 leads at various pipeline stages)
// ============================================================
const stageDistribution = [
  // 40 leads distributed across 7 stages
  ...Array(8).fill('new'),
  ...Array(7).fill('qualified'),
  ...Array(6).fill('callback_scheduled'),
  ...Array(6).fill('contacted'),
  ...Array(5).fill('negotiating'),
  ...Array(5).fill('closed_won'),
  ...Array(3).fill('closed_lost'),
];

// Use interested and callback calls as lead sources
const leadSourceCalls = seedCalls.filter(
  (c) => c.outcome === 'interested' || c.outcome === 'callback_requested'
);

export const seedLeads = [];

for (let i = 0; i < 40; i++) {
  const leadNum = String(i + 1).padStart(3, '0');
  const sourceCall = leadSourceCalls[i % leadSourceCalls.length];
  const stage = stageDistribution[i];
  const daysAgo = randomInt(0, 25);
  const companyName = `${pick(companyPrefixes)} ${pick(companySuffixes)}`;
  const truckType = pickTruckType();
  const fleetSize = randomInt(1, 15);
  const lanes = pickN(laneOptions, randomInt(1, 3));
  const tags = pickN(tagOptions, randomInt(1, 4));
  const assignedTo = pick(seedProfiles.filter((p) => p.role === 'closer' || p.role === 'manager')).id;

  const leadScore =
    stage === 'closed_won'
      ? randomInt(8, 10)
      : stage === 'negotiating'
        ? randomInt(7, 9)
        : stage === 'callback_scheduled'
          ? randomInt(5, 8)
          : stage === 'qualified'
            ? randomInt(5, 7)
            : stage === 'contacted'
              ? randomInt(4, 7)
              : stage === 'closed_lost'
                ? randomInt(2, 5)
                : randomInt(3, 6);

  const callbackDatetime =
    stage === 'callback_scheduled'
      ? new Date(Date.now() + randomInt(1, 7) * 86400000).toISOString()
      : null;

  seedLeads.push({
    id: `uuid-lead-${leadNum}`,
    call_id: sourceCall.id,
    campaign_id: sourceCall.campaign_id,
    name: sourceCall.customer_name,
    phone: sourceCall.customer_phone,
    company_name: companyName,
    mc_number: sourceCall.mc_number,
    truck_type: truckType,
    fleet_size: fleetSize,
    preferred_lanes: lanes,
    stage,
    lead_score: leadScore,
    assigned_to: assignedTo,
    callback_datetime: callbackDatetime,
    tags,
    created_at: new Date(Date.now() - daysAgo * 86400000).toISOString(),
  });
}

// ============================================================
// DNC ENTRIES (10 entries)
// ============================================================
const dncCalls = seedCalls.filter((c) => c.outcome === 'dnc_requested');

export const seedDNC = [];

for (let i = 0; i < 10; i++) {
  const sourceCall = dncCalls[i % dncCalls.length];
  const daysAgo = randomInt(1, 28);

  seedDNC.push({
    id: `uuid-dnc-${String(i + 1).padStart(3, '0')}`,
    phone: sourceCall ? sourceCall.customer_phone : generatePhone(900 + i),
    name: sourceCall ? sourceCall.customer_name : `${pick(firstNames)} ${pick(lastNames)}`,
    reason: i < dncCalls.length ? 'customer_requested' : 'manual_entry',
    call_id: sourceCall ? sourceCall.id : null,
    added_by: pick(seedProfiles).id,
    created_at: new Date(Date.now() - daysAgo * 86400000).toISOString(),
  });
}

// ============================================================
// CAMPAIGN LEADS (30 entries for the active campaign)
// ============================================================
export const seedCampaignLeads = [];

for (let i = 0; i < 30; i++) {
  const clNum = String(i + 1).padStart(3, '0');
  const firstName = pick(firstNames);
  const lastName = pick(lastNames);
  const companyName = `${pick(companyPrefixes)} ${pick(companySuffixes)}`;
  const truckType = pickTruckType();
  const fleetSize = randomInt(1, 15);
  const daysAgo = randomInt(0, 28);

  // Some have been called, some are pending
  const called = i < 18;
  const callStatus = called
    ? pick(['completed', 'completed', 'completed', 'pending_retry'])
    : 'pending';

  seedCampaignLeads.push({
    id: `uuid-cl-${clNum}`,
    campaign_id: 'uuid-campaign-1',
    name: `${firstName} ${lastName}`,
    phone: generatePhone(200 + i),
    company_name: companyName,
    mc_number: generateMC(),
    truck_type: truckType,
    fleet_size: fleetSize,
    call_status: callStatus,
    call_id: called ? `uuid-call-${String(randomInt(1, 120)).padStart(3, '0')}` : null,
    attempts: called ? randomInt(1, 3) : 0,
    last_attempt_at: called
      ? new Date(Date.now() - randomInt(0, 14) * 86400000).toISOString()
      : null,
    created_at: new Date(Date.now() - daysAgo * 86400000).toISOString(),
  });
}
