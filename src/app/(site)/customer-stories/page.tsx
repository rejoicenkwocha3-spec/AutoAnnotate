import { CTABand, PageHero } from '@/components/ui';
export const metadata = { title: 'Customer stories' };
const S = [
  ['Support automation', 'A 40-person ML team replaced a 6-week labelling cycle with rubric-guided annotation and cut turnaround to 2 days.', '−85%', 'labelling cycle time'],
  ['Insurance claims', 'Severity triage labels adjudicated by underwriters raised classifier accuracy on edge cases.', '+23 pts', 'edge-case accuracy'],
  ['Clinical documentation', 'Clinician-defined rubrics aligned the model with documentation standards before any fine-tuning.', '91%', 'reviewer–model agreement'],
  ['Legal review', 'A multi-reviewer pipeline produced an auditable gold set for clause extraction.', '12k', 'adjudicated clauses'],
  ['Retail search', 'Image + text attribute labels lifted recall on long-tail product queries.', '+37 pts', 'recall'],
  ['Trust & safety', 'Policy-clause rubrics made moderation labels consistent across 14 reviewer teams.', 'κ 0.86', 'inter-annotator agreement'],
];
export default function Page() {
  return (<><PageHero eyebrow="Capabilities" title="Customer stories" text="Real-world results from teams using AutoAnnotate in production. Representative scenarios shown; named case studies available under NDA." />
    <section className="wrap grid gap-6 py-24 md:grid-cols-2 lg:grid-cols-3">{S.map(([t, d, n, l]) => <div key={t} className="rounded-2xl bg-white p-9 ring-1 ring-ink/10"><div className="eyebrow">{t}</div><div className="mt-8 text-[56px] font-light text-indigo">{n}</div><div className="text-sm text-ink/55">{l}</div><p className="mt-6 text-ink/65">{d}</p></div>)}</section><CTABand /></>);
}
