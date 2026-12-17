import { redirect } from 'next/navigation';
import { supabaseServer } from './supabase-server';
import { creditsFor } from './plans';

export async function requireUser() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  let { data: profile } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  const limit = creditsFor(profile?.plan ?? 'free');
  const expired = profile && new Date(profile.credits_reset_at) <= new Date();
  return { sb, user, profile: profile ?? { id: user.id, email: user.email, full_name: '', company: '', plan: 'free', credits_used: 0 }, limit, used: expired ? 0 : (profile?.credits_used ?? 0) };
}
export const PROJECT_LIMIT: Record<string, number> = { free: 1, starter: 3, growth: 15, scale: 9999 };
