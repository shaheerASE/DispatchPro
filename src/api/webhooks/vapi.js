// This file documents the webhook handler logic for reference.
// The actual handler runs as a Supabase Edge Function at:
// supabase/functions/vapi-webhook/index.ts
//
// Endpoint: POST /api/webhooks/vapi
//
// Vapi sends an "end-of-call-report" payload when each call completes.
// The handler:
// 1. Validates the payload
// 2. Inserts a call record into the calls table
// 3. Auto-creates a lead if interested or lead_score >= 6
// 4. Auto-adds to DNC list if caller requested
// 5. Updates campaign_leads status
//
// See supabase/functions/vapi-webhook/index.ts for the full implementation.

export const WEBHOOK_URL = '/api/webhooks/vapi';
