import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTABand, PageHero } from '@/components/ui';
import { LEADERBOARDS } from '@/lib/site';
export function generateStaticParams() { return LEADERBOARDS.map(b => ({ slug: b.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const b = LEADERBOARDS.find(x => x.slug === slug); if (!b) notFound();
  return (<><PageHero eyebrow={b.topic} title={b.title} text={b.desc} ctas={[['Run on your data', '/signup'], ['All leaderboards', '/leaderboard', 'ghost']]} />
    <section className="wrap py-20"><div className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-ink/50">{b.metric}</div>
      <div className="divide-y divide-ink/10 rounded-2xl bg-white ring-1 ring-ink/10">{b.rows.map(([n, v], i) => <div key={n} className="flex items-center gap-5 p-5 text-[18px]"><span className="w-6 font-mono text-ink/40">{i + 1}</span><span className="flex-1">{n}</span><span className="font-mono text-indigo">{v}</span></div>)}</div>
      <p className="mt-6 text-sm text-ink/50">Illustrative sample data. Methodology: each strategy labels the benchmark set; scores are computed against adjudicated gold labels.</p></section><CTABand /></>);
}
