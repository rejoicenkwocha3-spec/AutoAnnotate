import { CTABand, PageHero } from '@/components/ui';
import { PRESS } from '@/lib/site';
export const metadata = { title: 'Press' };
export default function Page() {
  return (<><PageHero eyebrow="Company" title="Press" text="Media resources and announcements. Press enquiries: media@autoannotate.app" />
    <section className="wrap py-24 divide-y divide-ink/10 border-y border-ink/10">{PRESS.map(([k, t, d]) => <div key={t} className="grid gap-3 py-7 md:grid-cols-[160px_1fr_140px]"><span className="eyebrow">{k}</span><span className="text-[22px]">{t}</span><span className="text-ink/50">{d}</span></div>)}</section><CTABand /></>);
}
