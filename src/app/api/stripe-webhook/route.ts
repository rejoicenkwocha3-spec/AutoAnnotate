import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase-server';

/**
 * Verified payment confirmation. Configure a Stripe webhook for `checkout.session.completed` pointing at
 * https://YOUR-DOMAIN/api/stripe-webhook and set STRIPE_WEBHOOK_SECRET. The signature is verified (HMAC-SHA256,
 * 5-minute tolerance) before any plan is changed. Redirect URLs are never trusted.
 * Plan is derived from the amount paid: $47 → starter, $57 → growth, $97 → scale.
 */
const BY_AMOUNT: Record<number, string> = { 4700: 'starter', 5700: 'growth', 9700: 'scale' };

function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map(kv => kv.split('=') as [string, string]));
  const t = parts['t']; const sig = header.split(',').filter(x => x.startsWith('v1=')).map(x => x.slice(3));
  if (!t || !sig.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const exp = crypto.createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex');
  return sig.some(s => s.length === exp.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(exp)));
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.SUPABASE_SERVICE_ROLE_KEY) return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get('stripe-signature'), secret)) return NextResponse.json({ error: 'Bad signature' }, { status: 400 });
  const evt = JSON.parse(raw);
  if (evt.type !== 'checkout.session.completed') return NextResponse.json({ ok: true });
  const s = evt.data.object;
  if (s.payment_status && s.payment_status !== 'paid') return NextResponse.json({ ok: true });
  const plan = BY_AMOUNT[s.amount_total as number];
  const email = (s.customer_details?.email || s.customer_email || '').toLowerCase();
  if (!plan || !email) return NextResponse.json({ error: 'Unrecognised amount or missing email' }, { status: 422 });
  const sb = supabaseAdmin();
  const { data: prof } = await sb.from('profiles').select('id').ilike('email', email).maybeSingle();
  await sb.from('subscriptions').upsert({ user_id: prof?.id ?? null, email, plan, amount_cents: s.amount_total, stripe_session_id: s.id, status: 'paid' }, { onConflict: 'stripe_session_id' });
  if (prof) {
    await sb.from('profiles').update({ plan, credits_used: 0 }).eq('id', prof.id);
    await sb.from('notifications').insert({ user_id: prof.id, body: `Payment confirmed — you’re now on the ${plan} plan.` });
  }
  return NextResponse.json({ ok: true });
}
