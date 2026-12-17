import Link from 'next/link';
import { Contour, HorizonArt } from '@/components/Contour';
import { CTABand, LeaderCard, PapersGrid, SectionHead } from '@/components/ui';
import { FINDINGS, LEADERBOARDS } from '@/lib/site';

const partners = ['Northwind AI', 'Helio Labs', 'Parallax', 'Quanta Health', 'Meridian', 'Voltaic', 'Atlas Bio', 'Cobalt'];
const checklist = [
  ['Well-specified, expert-level tasks', 'Every project starts with a written spec: target label distribution, acceptance criteria and a verifier definition. The spec is a research artefact, agreed before a single item is labelled.'],
  ['Calibrated reviewer review', 'Calibration is a workflow, not a staffing layer. Reviewers are scored against gold sets for agreement and bias, then re-calibrated per task.'],
  ['Rubrics and programmatic checks', 'Rubrics are co-designed with domain experts, then distilled into deterministic graders and model-based evaluators that run on every label.'],
  ['Adjudication and provenance', 'An author → reviewer → adjudicator pipeline with a full audit trail. Every label is traceable to who decided what, when, and on what evidence.'],
  ['Edge-case coverage', 'Distributional precision, not volume. Expert seeds expand into controlled coverage across difficulty bands, edge cases and failure modes.'],
  ['Benchmarks and evals', 'Evaluation harnesses are built alongside the data: task rubrics, deterministic graders and reproducible scores across model versions.'],
];
const dataCols = [
  ['Data', [['Expert demonstrations & reasoning', 'Human solution traces · Reasoning traces · SME Q&A rationales · Workflow demos'], ['Preference labels & rankings', 'Draft quality ranking · Trajectory QA · Safety & style calibration · Grounding'], ['Rubrics & verifiable outcomes', 'Deterministic graders · Citation checks · Numerical consistency · Long-horizon tasks']]],
  ['Environments', [['Standard & custom environments', 'Repo + CLI tools · Browser / GUI harness · Multi-step stateful workflows · Simulated environments · Your tools, corpus and permissions']]],
];

export default function Home() {
  return (
    <>
      {/* 1 HERO */}
      <section className="relative overflow-hidden">
        <Contour className="pointer-events-none absolute inset-0 h-full w-full opacity-80" seed={1.3} rings={44} opacity={0.5} spread={11} />
        <div className="wrap relative flex min-h-[calc(100vh-84px)] flex-col items-center justify-center py-24 text-center">
          <Link href="/leaderboard" className="fade-up mb-12 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-5 text-[15px] shadow-sm">
            <span className="rounded-full bg-indigo-soft/70 px-4 py-1.5 font-normal text-indigo">NEW:</span>Introducing the Annotation Strategy Leaderboard <span>›</span></Link>
          <h1 className="fade-up max-w-5xl text-[52px] leading-[1.02] md:text-[104px]">We build the data that pushes the frontier</h1>
          <p className="fade-up mt-10 max-w-3xl text-[19px] leading-relaxed text-ink/65 md:text-[22px]">AutoAnnotate helps frontier labs and AI teams create specialised training data, rubrics and evaluation sets that set their models and agents apart.</p>
          <div className="fade-up mt-12 flex flex-wrap justify-center gap-4"><Link href="/signup" className="btn-dark !px-8 !py-5 !text-[18px]">Start annotating free</Link><Link href="/research" className="btn-ghost !px-8 !py-5 !text-[18px]">Explore research</Link></div>
          <div className="mt-24 font-mono text-[12px] uppercase tracking-[0.28em] text-ink/50">Proud to partner with top frontier AI and research teams</div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-12 gap-y-3 text-[20px] text-ink/45">{partners.map(p => <span key={p}>{p}</span>)}</div>
        </div>
      </section>

      {/* 2 EDGES + HORIZON */}
      <section className="relative overflow-hidden bg-navy text-white">
        <Contour className="pointer-events-none absolute left-0 top-0 h-[520px] w-full opacity-70" seed={4} rings={40} opacity={0.5} color="#8f9cf0" />
        <div className="wrap relative pb-24 pt-32 text-center">
          <h2 className="mx-auto max-w-4xl text-[40px] leading-[1.05] md:text-[76px]">Frontier models break at the edges. <span className="text-indigo-soft">We build for that.</span></h2>
          <p className="mx-auto mt-10 max-w-3xl text-[19px] leading-relaxed text-white/65">Most data pipelines are built for volume, not difficulty. Frontier models fail on distributional gaps in specialised domains, benchmark blind spots, and tasks where correctness is hard to define. AutoAnnotate is built specifically for these problems.</p>
          <div className="mt-24 rounded-sm bg-navy2/60 px-6 py-16">
            <div className="text-[28px]">Autonomy Horizon</div><div className="mt-2 text-white/55">How independently can the agent operate?</div>
            <HorizonArt className="mx-auto mt-10 w-full max-w-[760px]" />
          </div>
        </div>

        {/* 3 FOUNDED + FINDINGS */}
        <div className="wrap relative pb-24 text-center">
          <h3 className="mx-auto max-w-4xl text-[34px] leading-tight md:text-[50px]">Built by researchers who have spent years shaping and benchmarking how AI learns from labelled data.</h3>
          <div className="mt-10 flex flex-wrap justify-center gap-3"><Link href="/research" className="btn-light">See our research</Link><Link href="/research#grants" className="btn-ghost-light">Open benchmark grants</Link></div>
          <div className="eyebrow-dark mt-24 text-left">What we’ve found</div>
          <div className="mt-8 grid gap-6 text-left md:grid-cols-3">
            {FINDINGS.map(f => (
              <Link key={f.title} href="/research" className="card-dark block min-h-[320px] p-10">
                <div className="flex gap-2">{f.isNew && <span className="rounded-full bg-white px-3 py-1 text-[13px] text-ink">New</span>}<span className="pill">{f.tag}</span></div>
                <h3 className="mt-10 text-[30px] leading-tight">{f.title}</h3><p className="mt-5 text-[17px] text-white/60">{f.desc}</p>
              </Link>))}
          </div>
        </div>

        {/* 4 LEADERBOARDS */}
        <div className="wrap pb-28">
          <div className="mb-8 flex items-center justify-between"><div className="eyebrow-dark">Leaderboards</div><Link href="/leaderboard" className="btn-ghost-light">Explore all</Link></div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{LEADERBOARDS.map(b => <LeaderCard key={b.slug} b={b} />)}</div>
          <p className="mt-6 text-sm text-white/40">Illustrative sample benchmark data shown. Run your own evaluations inside the app.</p>
        </div>
      </section>

      {/* 5 DATA DEVELOPMENT FOR THE FRONTIER */}
      <section className="wrap py-28">
        <div className="eyebrow mb-4">The frontier AI data lab</div>
        <SectionHead title="Data development for the frontier" text="AutoAnnotate partners with AI teams to build research-grade datasets, evaluation systems and runnable workflows where generic coverage runs out." cta={['Explore capabilities', '/how-it-works']} />
        <div className="grid gap-6 md:grid-cols-3">
          {[['AutoAnnotate Data Series', 'Curriculum-structured datasets for the task areas models are pushing hardest, with rubrics, reviewer guidance, difficulty tiers and eval slices built in.', '/data-annotation'],
            ['Custom data development', 'When off-the-shelf coverage runs out, we build bespoke datasets, evals and benchmark expansions for the exact failure surface you need to close.', '/data-annotation#custom'],
            ['Specialised agents', 'Annotation and evaluation agents built on specialised data and tested in real workflows, with pass/fail criteria tied to the standards that move ROI.', '/specialized-agents']].map(([t, d, h]) => (
            <Link key={t} href={h} className="group border-t border-ink/20 pt-6"><h3 className="text-[28px]">{t}</h3><p className="mt-4 text-[16px] leading-relaxed text-ink/60">{d}</p><span className="mt-5 inline-block text-indigo">Learn more →</span></Link>))}
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {dataCols.map(([h, cards]) => (
            <div key={h as string} className="rounded-2xl bg-paper2 p-8 ring-1 ring-ink/10">
              <div className="eyebrow mb-6">{h as string}</div>
              <div className="space-y-6">{(cards as string[][]).map(([t, d]) => <div key={t}><h4 className="text-[22px]">{t}</h4><p className="mt-2 text-[15px] text-ink/60">{d}</p></div>)}</div>
            </div>))}
        </div>
      </section>

      {/* 6 GOOD DATA DESIGN CHOICES */}
      <section className="bg-paper2">
        <div className="wrap py-28">
          <div className="grid gap-10 md:grid-cols-2">
            <div><div className="eyebrow mb-5">Data development</div><h2 className="text-[44px] leading-[1.05] md:text-[72px]">Good data is a set of <span className="text-indigo">design choices</span></h2><Link href="/signup" className="btn-dark mt-10">Start annotating free</Link></div>
            <p className="text-[17px] leading-relaxed text-ink/65">Most data quality problems are design problems. Ambiguous task definitions produce inconsistent labels. Uncalibrated reviewers introduce systematic bias. Missing provenance makes failure analysis guesswork. AutoAnnotate’s process is built around the decisions that determine whether training data actually drives model improvement:</p>
          </div>
          <div className="mt-16 border-t border-ink/10">
            {checklist.map(([t, d]) => (
              <details key={t} className="group border-b border-ink/10 py-8" open={t.startsWith('Well')}>
                <summary className="flex cursor-pointer list-none items-center gap-5 text-[28px] md:text-[34px]">
                  <svg width="34" height="34" viewBox="0 0 34 34" className="shrink-0 text-indigo"><circle cx="17" cy="17" r="15" stroke="currentColor" fill="none" strokeWidth="1.5" /><path d="M10 17l5 5 9-10" stroke="currentColor" fill="none" strokeWidth="1.5" /></svg>{t}</summary>
                <p className="mt-4 max-w-3xl pl-[54px] text-[17px] leading-relaxed text-ink/60">{d}</p>
              </details>))}
          </div>
        </div>
      </section>

      {/* 7 SPECIALISED AGENTS */}
      <section className="wrap grid gap-12 py-28 md:grid-cols-2">
        <div><div className="eyebrow mb-4">Custom agents</div><h2 className="text-[40px] leading-[1.06] md:text-[60px]">Specialised agents grounded in expert data</h2><Link href="/specialized-agents" className="btn-ghost mt-8">Explore agent solutions</Link></div>
        <div>
          <p className="text-[17px] leading-relaxed text-ink/65">The same data development system we use to improve models powers our specialised agents. Agents are evaluated against task-specific rubrics and programmatic checks — not generic benchmarks — and refined through the same adjudication and provenance practices.</p>
          <ul className="mt-8 space-y-4">{['Built for specialised workflows and high-consequence decisions, not generic copilots', 'Evaluation on environment-grounded tasks with programmatic pass/fail criteria', 'The same rigour used to prepare frontier-class models, applied to your deployment'].map(x => <li key={x} className="flex gap-3 border-t border-ink/10 pt-4 text-[16px]"><span className="text-indigo">●</span>{x}</li>)}</ul>
        </div>
      </section>

      {/* 8 RESEARCH */}
      <section className="bg-navy text-white">
        <div className="wrap py-28">
          <SectionHead dark eyebrow="Published research" title="Research that shapes the work" text="Every dataset, benchmark and workflow we create is the output of active research, co-developed and peer-reviewed with academic teams and AI labs." cta={['Explore research', '/research']} />
          <PapersGrid />
        </div>
      </section>

      <CTABand />
    </>
  );
}
