import { requireUser } from '@/lib/app-data';
import { PLANS } from '@/lib/plans';
export const metadata = { title: 'Billing' };
export default async function Page() {
  const { sb, profile, user } = await requireUser();
  const { data: subs } = await sb.from('subscriptions').select('*').order('created_at', { ascending: false });
  const link = (l?: string) => l ? `${l}${l.includes('?') ? '&' : '?'}prefilled_email=${encodeURIComponent(user.email ?? '')}&client_reference_id=${user.id}` : '#';
  return (<div><h1 className="text-[36px]">Billing & subscription</h1>
    <p className="mt-2 text-ink/60">Current plan: <b className="font-medium capitalize text-ink">{profile.plan}</b>. Use the same email as your account at checkout — your plan upgrades automatically once the payment is confirmed.</p>
    <div className="mt-8 grid gap-5 lg:grid-cols-3">{PLANS.map(p => <div key={p.id} className={`rounded-2xl p-7 ${profile.plan === p.id ? 'bg-navy text-white' : 'bg-white ring-1 ring-ink/10'}`}><div className="text-[22px]">{p.name}</div><div className="mt-2 text-[40px] font-light">${p.price}<span className="text-base opacity-50">/mo</span></div><ul className="mt-4 space-y-2 text-sm opacity-75">{p.features.map(f => <li key={f}>✓ {f}</li>)}</ul>
      {profile.plan === p.id ? <div className="mt-6 text-sm">✓ Current plan</div> : <a href={link(p.link)} className="btn-dark mt-6 w-full">Upgrade to {p.name}</a>}</div>)}</div>
    <div className="mt-10 rounded-2xl bg-white ring-1 ring-ink/10"><div className="border-b border-ink/10 p-4 text-[18px]">Payment history</div>{(subs ?? []).map(s => <div key={s.id} className="flex justify-between p-4 text-sm"><span className="capitalize">{s.plan}</span><span className="text-ink/55">${(s.amount_cents ?? 0) / 100} · {new Date(s.created_at).toLocaleDateString()}</span></div>)}{!subs?.length && <p className="p-8 text-center text-ink/50">No payments yet.</p>}</div></div>);
}
