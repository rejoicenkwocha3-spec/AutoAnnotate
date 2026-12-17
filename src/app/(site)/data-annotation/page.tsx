import Link from 'next/link';
import { CTABand, Numbered, PageHero, PapersGrid, SectionHead } from '@/components/ui';
export const metadata = { title: 'Data annotation' };
const series = [
  ['Text classification', 'Sentiment, topic, intent and policy labelling with rubric-conditioned AI and reviewer adjudication.', 'Sentiment Gold-100, Intent Routing 2.0'],
  ['Information extraction', 'Entity, span and attribute labelling across contracts, clinical notes and support transcripts.', 'Entity Extraction Lab'],
  ['Preference & ranking', 'Pairwise and listwise preference data for reward modelling and response ranking.', 'Pairwise Preference 1.0'],
  ['Safety & policy', 'Consistent application of multi-clause content and safety policies at scale.', 'Policy Moderation Set'],
  ['Enterprise workflows', 'Severity, routing and decision labels for claims, underwriting and revenue operations.', 'Claims Triage Bench'],
  ['STEM reasoning', 'Expert-written problems with verifiable answers and graded reasoning traces.', 'Reasoning Seed Sets'],
];
export default function Page() {
  return (<>
    <PageHero eyebrow="Research-led data annotation" title="Datasets and labels that give models domain expertise" text="AutoAnnotate builds the expert-authored datasets, rubrics and evaluation sets calibrated to push model capability. Use the platform yourself, or work with us to build custom data." ctas={[['Start annotating free', '/signup'], ['Talk to the team', '/contact?kind=data', 'ghost']]} />
    <section className="wrap py-24"><SectionHead title="Where generic data runs out" text="Off-the-shelf corpora cover the average case. Models fail in the tails — the ambiguous, the specialised, the rare. We build the data to solve them." />
      <div className="grid gap-6 md:grid-cols-2"><div className="rounded-2xl bg-paper2 p-10 ring-1 ring-ink/10"><div className="eyebrow">Data series</div><h3 className="mt-4 text-[32px]">AutoAnnotate Data Series</h3><Link href="/contact?kind=data" className="btn-dark mt-8">Request samples</Link></div><div className="rounded-2xl bg-paper2 p-10 ring-1 ring-ink/10"><div className="eyebrow">Custom</div><h3 className="mt-4 text-[32px]">Custom data development</h3><Link href="/contact?kind=data" className="btn-dark mt-8">Talk to the team</Link></div></div></section>
    <section className="bg-navy text-white"><div className="wrap py-28"><SectionHead dark eyebrow="AutoAnnotate data series" title="Datasets and workflows" text="Readily available datasets developed with AI teams — curriculum-structured to build difficulty progressively across a task area, with the evaluation infrastructure to match." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{series.map(([t, d, e]) => <div key={t} className="card-dark rounded-xl p-8"><h3 className="text-[26px]">{t}</h3><p className="mt-3 min-h-[96px] text-white/60">{d}</p><div className="mt-4 font-mono text-xs uppercase tracking-widest text-indigo-soft">{e}</div></div>)}</div></div></section>
    <section id="custom" className="wrap py-28"><SectionHead eyebrow="Custom data development" title="Closing gaps existing datasets can’t reach" />
      <Numbered items={[['Task specification & rubric design', 'Failure-mode-driven specs with target distributions and acceptance criteria.'], ['Bespoke dataset construction', 'Expert-authored seeds expanded into controlled, difficulty-banded coverage.'], ['Workflow & environment development', 'Runnable harnesses with the tools, documents and verifiers your model uses.'], ['Benchmark & eval expansion', 'Private and public evals that track capability across model versions.'], ['Provenance & adjudication', 'Multi-reviewer pipelines with a full audit trail for every label.']]} /></section>
    <section className="bg-navy text-white"><div className="wrap py-28"><SectionHead dark eyebrow="Published research" title="Research-validated methodology" text="Our datasets are built using research-backed methods for benchmark design, evaluator calibration and failure analysis." cta={['Explore research', '/research']} /><PapersGrid /></div></section>
    <CTABand /></>);
}
