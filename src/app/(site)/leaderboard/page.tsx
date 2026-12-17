import { CTABand, LeaderCard, PageHero } from '@/components/ui';
import { LEADERBOARDS } from '@/lib/site';
export const metadata = { title: 'AI Leaderboard' };
export default function Page() {
  const topics = Array.from(new Set(LEADERBOARDS.map(b => b.topic)));
  return (<><PageHero eyebrow="Leaderboards" title="Compare annotation strategies across benchmarks" text="How well do different labelling strategies agree with adjudicated gold sets? Browse benchmark suites by topic." />
    <section className="bg-navy text-white"><div className="wrap py-20"><div className="mb-10 flex flex-wrap gap-2">{topics.map(t => <span key={t} className="pill">{t}</span>)}</div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{LEADERBOARDS.map(b => <div key={b.slug} id={b.slug}><LeaderCard b={b} /></div>)}</div>
      <p className="mt-8 text-sm text-white/45">Figures on this page are illustrative sample data for the product demonstration, not published measurements. Run your own benchmark inside the app to produce real scores for your data.</p></div></section><CTABand /></>);
}
