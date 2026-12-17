import { CTABand, PageHero, PapersGrid, SectionHead } from '@/components/ui';
import { FINDINGS } from '@/lib/site';
export const metadata = { title: 'Research' };
export default function Page() {
  return (<><PageHero eyebrow="Research hub" title="Research that shapes the work" text="Every dataset, benchmark and workflow we create is the output of active research, co-developed and peer-reviewed with academic teams and AI labs." />
    <section className="bg-navy text-white"><div className="wrap py-24"><div className="eyebrow-dark mb-8">What we’ve found</div><div className="grid gap-6 md:grid-cols-3">{FINDINGS.map(f => <div key={f.title} className="card-dark rounded-xl p-9"><span className="pill">{f.tag}</span><h3 className="mt-8 text-[28px]">{f.title}</h3><p className="mt-4 text-white/60">{f.desc}</p></div>)}</div></div>
      <div className="wrap pb-28"><SectionHead dark eyebrow="Publications" title="Papers, benchmarks and posts" /><PapersGrid /></div></section>
    <section id="grants" className="wrap py-28"><SectionHead eyebrow="Open benchmark grants" title="Funding the evaluations the field needs" text="We support open, reproducible evaluation work: new benchmarks, red-teaming studies and fellowships. Applications are reviewed on a rolling basis." cta={['Apply for a grant', '/contact?kind=partners']} /></section><CTABand /></>);
}
