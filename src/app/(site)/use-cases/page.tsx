import { CTABand, PageHero } from '@/components/ui';
export const metadata = { title: 'Use cases' };
const groups = [
  ['For tool-using systems', 'Agentic', 'Structured data and evaluation workflows for agents that make decisions, use tools and complete complex tasks end to end.', [['Multi-turn reasoning evaluation', '900', 'skills assessed'], ['Voice-assistant training data', '3+', 'tool calls per conversation'], ['Robust agent benchmarks', '10+', 'tools exercised'], ['Deep-research trajectories', '30+', 'criteria per task']]],
  ['For expert-labelled data', 'Annotation', 'Annotation workflows for tasks where quality depends on domain expertise, clear review standards and consistent judgement.', [['Grading retrieval & synthesis', '30+', 'grading dimensions'], ['Chart understanding', '22+', 'data points per graph'], ['Visual attribute labelling', '15+', 'attributes labelled']]],
  ['For software intelligence', 'Coding', 'Data for models that understand codebases, generate reliable solutions and perform across real developer workflows.', [['Alignment for code generation', '8', 'assessment criteria'], ['Multi-language assessment', '21', 'languages covered'], ['Code-generation training data', '20+', 'problem classes']]],
  ['For visual reasoning', 'Multi-modal', 'Datasets and evaluations for models that interpret charts, images, diagrams, documents and mixed-format inputs.', [['Image-based retail search', '10,000+', 'products'], ['Document layout labelling', '40+', 'element types']]],
  ['For high-quality outputs', 'Text generation', 'Improve how models write, summarise, extract and respond across customer, research and enterprise use cases.', [['Expert-level QA benchmark', '1,000+', 'sub-domains'], ['Billing assistant QA data', '+41', 'pts answer accuracy'], ['Reviewer–AI alignment', '93%', 'agreement with SMEs']]],
];
export default function Page() {
  return (<>
    <PageHero eyebrow="Data annotation" title="Use cases" text="From coding and agentic reasoning to text generation and more — see how AutoAnnotate helps AI teams build the next generation of models with speed and accuracy." ctas={[['Speak with an expert', '/contact']]} />
    <div className="sticky top-[84px] z-30 border-b border-ink/10 bg-paper/95 backdrop-blur"><div className="wrap flex gap-6 overflow-x-auto py-4 text-[15px]">{groups.map(g => <a key={g[1] as string} href={`#${g[1]}`} className="whitespace-nowrap text-ink/60 hover:text-ink">{g[1] as string}</a>)}</div></div>
    {groups.map(([eyebrow, title, text, cases], i) => (
      <section key={title as string} id={title as string} className={i % 2 ? 'bg-paper2' : ''}><div className="wrap py-24">
        <div className="eyebrow mb-3">{eyebrow as string}</div><h2 className="text-[40px] md:text-[56px]">{title as string}</h2><p className="mt-4 max-w-2xl text-[17px] text-ink/60">{text as string}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{(cases as string[][]).map(([t, n, l]) => <div key={t} className="rounded-xl bg-white p-8 ring-1 ring-ink/10"><h3 className="min-h-[56px] text-[19px] leading-snug">{t}</h3><div className="mt-8 text-[48px] font-light text-indigo">{n}</div><div className="text-sm text-ink/55">{l}</div></div>)}</div>
      </div></section>))}
    <CTABand /></>);
}
