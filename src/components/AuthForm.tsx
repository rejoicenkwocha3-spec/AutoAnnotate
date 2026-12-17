'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase-browser';
import { Logo } from './Logo';
import { Contour } from './Contour';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';
const copy = { login: ['Welcome back', 'Log in'], signup: ['Create your workspace', 'Create account'], forgot: ['Reset your password', 'Send reset link'], reset: ['Choose a new password', 'Update password'] } as const;

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const q = useSearchParams();
  const [err, setErr] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setMsg(''); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get('email') || ''); const password = String(f.get('password') || '');
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.replace(q.get('next') || '/app'); router.refresh();
      } else if (mode === 'signup') {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get('name') || '') }, emailRedirectTo: `${origin}/auth/callback?next=/app` } });
        if (error) throw error;
        if (data.session) { router.replace('/app'); router.refresh(); } else setMsg('Check your inbox to confirm your email, then log in.');
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg('If that email exists, a reset link is on its way.');
      } else {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.replace('/app');
      }
    } catch (ex: any) { setErr(ex.message || 'Something went wrong'); } finally { setBusy(false); }
  }
  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 md:px-20">
        <Logo /><h1 className="mt-14 text-[40px]">{copy[mode][0]}</h1>
        <form onSubmit={submit} className="mt-8 max-w-md space-y-4">
          {mode === 'signup' && <div><label className="label">Full name</label><input name="name" required className="input" /></div>}
          {mode !== 'reset' && <div><label className="label">Email</label><input name="email" type="email" required className="input" autoComplete="email" /></div>}
          {mode !== 'forgot' && <div><label className="label">{mode === 'reset' ? 'New password' : 'Password'}</label><input name="password" type="password" required minLength={mode === 'login' ? 1 : 8} className="input" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></div>}
          {err && <p className="text-sm text-red-600">{err}</p>}{msg && <p className="text-sm text-indigo">{msg}</p>}
          <button className="btn-dark w-full" disabled={busy}>{busy ? 'Please wait…' : copy[mode][1]}</button>
        </form>
        <div className="mt-6 space-y-2 text-sm text-ink/60">
          {mode === 'login' && <><div>No account? <Link className="text-indigo underline" href="/signup">Sign up free</Link></div><div><Link className="text-indigo underline" href="/forgot-password">Forgot password?</Link></div></>}
          {mode === 'signup' && <div>Already have an account? <Link className="text-indigo underline" href="/login">Log in</Link></div>}
          {mode === 'forgot' && <div><Link className="text-indigo underline" href="/login">Back to log in</Link></div>}
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-navy lg:block"><Contour className="absolute inset-0 h-full w-full" seed={3} rings={40} opacity={0.6} color="#8f9cf0" /></div>
    </div>
  );
}
