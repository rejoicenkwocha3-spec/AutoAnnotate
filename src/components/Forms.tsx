'use client';
import { useState } from 'react';

async function post(url: string, body: object) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Something went wrong');
}

export function NewsletterForm() {
  const [s, setS] = useState<'idle' | 'busy' | 'ok' | string>('idle');
  return (
    <form className="mt-5 flex max-w-sm gap-2" onSubmit={async e => {
      e.preventDefault(); const email = new FormData(e.currentTarget).get('email');
      setS('busy'); try { await post('/api/contact', { email, kind: 'newsletter' }); setS('ok'); } catch (er: any) { setS(er.message); }
    }}>
      <input name="email" type="email" required placeholder="you@company.com" className="min-w-0 flex-1 rounded-full border border-white/20 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/60" />
      <button className="btn-light !py-2.5" disabled={s === 'busy'}>{s === 'ok' ? 'Subscribed' : 'Subscribe'}</button>
      {s !== 'idle' && s !== 'busy' && s !== 'ok' && <span className="sr-only">{s}</span>}
    </form>
  );
}

export function ContactForm({ defaultKind = 'sales' }: { defaultKind?: string }) {
  const [s, setS] = useState<'idle' | 'busy' | 'ok' | string>('idle');
  return (
    <form className="grid gap-4 md:grid-cols-2" onSubmit={async e => {
      e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget));
      setS('busy'); try { await post('/api/contact', f); setS('ok'); (e.target as HTMLFormElement).reset(); } catch (er: any) { setS(er.message); }
    }}>
      <div><label className="label">Name</label><input name="name" required className="input" /></div>
      <div><label className="label">Work email</label><input name="email" type="email" required className="input" /></div>
      <div><label className="label">Company</label><input name="company" className="input" /></div>
      <div><label className="label">I’m interested in</label>
        <select name="kind" defaultValue={defaultKind} className="input"><option value="sales">Datasets & annotation</option><option value="data">Custom data development</option><option value="agents">Specialised agents</option><option value="partners">Partnerships</option><option value="support">Support</option></select></div>
      <div className="md:col-span-2"><label className="label">How can we help?</label><textarea name="message" rows={5} className="input" /></div>
      <div className="md:col-span-2 flex items-center gap-4">
        <button className="btn-dark" disabled={s === 'busy'}>{s === 'busy' ? 'Sending…' : 'Submit'}</button>
        {s === 'ok' && <span className="text-sm text-indigo">Thanks — we’ll be in touch shortly.</span>}
        {s !== 'idle' && s !== 'busy' && s !== 'ok' && <span className="text-sm text-red-600">{s}</span>}
      </div>
    </form>
  );
}
