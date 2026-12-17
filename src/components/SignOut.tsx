'use client';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase-browser';
export function SignOut() {
  const r = useRouter();
  return <button className="text-sm text-white/70 underline hover:text-white" onClick={async () => { await supabaseBrowser().auth.signOut(); r.replace('/'); r.refresh(); }}>Log out</button>;
}
