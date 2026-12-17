import { CTABand, PageHero } from '@/components/ui';
import { EVENTS } from '@/lib/site';
export const metadata = { title: 'Events' };
export default function Page() {
  return (<><PageHero eyebrow="Resources" title="Events" text="Upcoming talks, workshops and conferences." />
    <section className="wrap py-24 divide-y divide-ink/10 border-y border-ink/10">{EVENTS.map(([d, k, t, w]) => <div key={t} className="grid items-center gap-4 py-8 md:grid-cols-[120px_160px_1fr_160px]"><div className="font-mono text-indigo">{d}</div><span className="eyebrow !text-ink/50">{k}</span><div className="text-[24px]">{t}</div><div className="text-ink/55">{w}</div></div>)}</section><CTABand /></>);
}
