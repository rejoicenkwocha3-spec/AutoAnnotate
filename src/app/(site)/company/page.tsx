import Link from 'next/link';
import { CTABand, PageHero, SectionHead } from '@/components/ui';
import { PRESS } from '@/lib/site';
export const metadata = { title: 'About' };
export default function Page() {
  return (<><PageHero eyebrow="About" title="The AI data lab" ctas={[['Explore research', '/research'], ['See open roles', '/careers', 'ghost']]} />
    <section className="wrap py-24"><div className="eyebrow mb-4">Our mission</div><h2 className="max-w-4xl text-[38px] leading-tight md:text-[56px]">Safely define and advance the frontier of AI with expert data development</h2></section>
    <section className="bg-paper2"><div className="wrap grid gap-10 py-24 md:grid-cols-2"><div><div className="eyebrow mb-4">Our story</div><h2 className="text-[38px] leading-tight md:text-[52px]">From weak supervision to rubric-guided annotation</h2></div><p className="text-[17px] leading-relaxed text-ink/65">Data programming and weak supervision proved that models can be built without hand-labelling every example. AutoAnnotate carries that idea forward: models propose, experts adjudicate, and every decision keeps its provenance — so data quality becomes something you can design, measure and improve.</p></div></section>
    <section className="wrap py-24"><SectionHead title="AutoAnnotate in the news" /><div className="divide-y divide-ink/10 border-y border-ink/10">{PRESS.map(([k, t, d]) => <div key={t} className="grid gap-3 py-7 md:grid-cols-[160px_1fr_140px]"><span className="eyebrow">{k}</span><span className="text-[22px]">{t}</span><span className="text-ink/50">{d}</span></div>)}</div></section>
    <section className="bg-navy text-white"><div className="wrap py-24"><div className="eyebrow-dark mb-3">Join the team</div><h2 className="max-w-3xl text-[38px] leading-tight md:text-[56px]">Do the best work of your career</h2><p className="mt-6 max-w-2xl text-white/65">We’re building the data and workflows behind the most advanced AI systems. If you want to work on hard problems alongside people who hold a high bar and move fast without ego, we’d like to meet you.</p><Link href="/careers" className="btn-light mt-8">Explore open roles</Link></div></section>
    <CTABand /></>);
}
