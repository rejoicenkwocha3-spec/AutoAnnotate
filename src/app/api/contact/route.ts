import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
const Body = z.object({ name: z.string().max(200).optional(), email: z.string().email().max(200), company: z.string().max(200).optional(), kind: z.string().max(40).optional(), message: z.string().max(5000).optional() });
export async function POST(req: Request) {
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await sb.from('contact_requests').insert(p.data);
  if (error) return NextResponse.json({ error: 'Could not save your request. Please try again.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
