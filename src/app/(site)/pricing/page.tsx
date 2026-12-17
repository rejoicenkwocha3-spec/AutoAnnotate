import Link from 'next/link';
import { CTABand, PageHero } from '@/components/ui';
import { PLANS, FREE_CREDITS } from '@/lib/plans';
export const metadata = { title: 'Pricing' };
export default function Page() {
  return (<><PageHero eyebrow="Pricing" title="Simple plans that scale with your data" text={`Start free with ${FREE_CREDITS} credits. One credit annotates one item. Paid plans renew monthly.`} />
    <section className="wrap py-24"><div className="grid gap-6 lg:grid-cols-4">
      <div className="flex flex-col rounded-2xl bg-white p-9 ring-1 ring-ink/10"><div className="eyebrow">Free</div><div className="mt-6 text-[52px] font-light">$0</div><p className="mt-2 text-ink/55">Try the full workflow.</p><ul className="mt-6 flex-1 space-y-3 text-[15px] text-ink/70">{[`${FREE_CREDITS} AI credits`, '1 project', 'CSV & JSONL export'].map(f => <li key={f}>✓ {f}</li>)}</ul><Link href="/signup" className="btn-ghost mt-8">Start free</Link></div>
      {PLANS.map(p => <div key={p.id} className={`flex flex-col rounded-2xl p-9 ${p.id === 'growth' ? 'bg-navy text-white' : 'bg-white ring-1 ring-ink/10'}`}><div className={p.id === 'growth' ? 'eyebrow-dark' : 'eyebrow'}>{p.name}{p.id === 'growth' && ' · Popular'}</div><div className="mt-6 text-[52px] font-light">${p.price}<span className="text-lg opacity-50">/mo</span></div><p className="mt-2 opacity-60">{p.blurb}</p>
        <ul className="mt-6 flex-1 space-y-3 text-[15px] opacity-80">{p.features.map(f => <li key={f}>✓ {f}</li>)}</ul>
        <Link href={`/signup?plan=${p.id}`} className={p.id === 'growth' ? 'btn-light mt-8' : 'btn-dark mt-8'}>Choose {p.name}</Link></div>)}
    </div><p className="mt-8 text-sm text-ink/50">Payments are processed securely by Stripe. Your plan is activated once payment is confirmed. Need more volume? <Link href="/contact" className="text-indigo underline">Talk to sales</Link>.</p></section><CTABand /></>);
}
