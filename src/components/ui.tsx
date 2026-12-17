import Link from 'next/link';
import { Contour } from './Contour';
import { PAPERS, LEADERBOARDS } from '@/lib/site';

export function PageHero({ eyebrow, title, text, ctas }: { eyebrow?: string; title: string; text?: string; ctas?: [string, string, ('dark' | 'ghost')?][] }) {
  return (
    <section className="relative overflow-hidden border-b border-ink/10">
      <Contour className="pointer-events-none absolute -right-40 -top-24 h-[140%] w-[75%] opacity-60" seed={2} rings={30} opacity={0.4} />
      <div className="wrap relative py-24 md:py-32">
        {eyebrow && <div className="eyebrow mb-5">{eyebrow}</div>}
        <h1 className="max-w-4xl text-[40px] leading-[1.05] md:text-[68px]">{title}</h1>
        {text && <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-ink/65">{text}</p>}
        {ctas && <div className="mt-10 flex flex-wrap gap-3">{ctas.map(([l, h, v]) => <Link key={l} href={h} className={v === 'ghost' ? 'btn-ghost' : 'btn-dark'}>{l}</Link>)}</div>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, dark, cta }: { eyebrow?: string; title: React.ReactNode; text?: string; dark?: boolean; cta?: [string, string] }) {
  return (
    <div className="mb-14 grid gap-8 md:grid-cols-2 md:items-end">
      <div>
        {eyebrow && <div className={`mb-4 ${dark ? 'eyebrow-dark' : 'eyebrow'}`}>{eyebrow}</div>}
        <h2 className="text-[38px] leading-[1.08] md:text-[56px]">{title}</h2>
        {cta && <Link href={cta[1]} className={`mt-8 ${dark ? 'btn-light' : 'btn-dark'}`}>{cta[0]}</Link>}
      </div>
      {text && <p className={`text-[17px] leading-relaxed ${dark ? 'text-white/65' : 'text-ink/65'}`}>{text}</p>}
    </div>
  );
}

export function Numbered({ items, dark }: { items: [string, string][]; dark?: boolean }) {
  return (
    <div className={`grid gap-px ${dark ? 'bg-white/10' : 'bg-ink/10'} ${items.length === 2 ? 'md:grid-cols-2' : items.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : items.length === 5 ? 'md:grid-cols-3 lg:grid-cols-5' : 'md:grid-cols-3'}`}>
      {items.map(([t, d], i) => (
        <div key={t} className={`${dark ? 'bg-navy' : 'bg-paper'} p-8`}>
          <div className={`font-mono text-sm ${dark ? 'text-indigo-soft' : 'text-indigo'}`}>{String(i + 1).padStart(2, '0')}</div>
          <h3 className="mt-6 text-[24px]">{t}</h3><p className={`mt-3 text-[15px] leading-relaxed ${dark ? 'text-white/60' : 'text-ink/60'}`}>{d}</p>
        </div>))}
    </div>
  );
}

export function PaperThumb({ i }: { i: number }) {
  const kinds = ['paper', 'art', 'paper', 'art', 'paper', 'art', 'paper'];
  return kinds[i % 7] === 'paper' ? (
    <div className="relative h-[220px] overflow-hidden bg-paper p-5">
      <div className="font-mono text-xs text-ink/50">arXiv</div>
      <div className="mt-3 space-y-1.5 pl-24 opacity-50">{Array.from({ length: 14 }).map((_, k) => <div key={k} className="h-1.5 rounded bg-ink/40" style={{ width: `${60 + ((k * 37) % 40)}%` }} />)}</div>
      <div className="absolute bottom-5 left-5 w-36 text-[19px] font-normal leading-tight">Annotation Study {i + 1}</div>
    </div>
  ) : (
    <div className="relative h-[220px] overflow-hidden bg-[#d9ecfc]"><Contour className="absolute inset-0 h-full w-full" color="#2f86e8" opacity={1} seed={i + 3} rings={14} spread={18} stroke={2} /></div>
  );
}

export function PapersGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {PAPERS.map((p, i) => (
        <Link key={p.title} href={p.href} className="card-dark group block rounded-xl p-3">
          <PaperThumb i={i} />
          <div className="p-4"><span className="pill">{p.tag}</span><div className="mt-5 text-[20px] leading-snug">{p.title}</div></div>
        </Link>))}
    </div>
  );
}

export function CTABand() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Contour className="pointer-events-none absolute inset-0 h-full w-full opacity-60" seed={5} rings={26} opacity={0.3} />
      <div className="wrap relative py-28 text-center">
        <h2 className="mx-auto max-w-3xl text-[38px] leading-tight md:text-[60px]">For models that need to be right. Not just good enough.</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn-light">Start annotating free</Link><Link href="/research" className="btn-ghost-light">Explore research</Link></div>
      </div>
    </section>
  );
}

export function LeaderCard({ b }: { b: (typeof LEADERBOARDS)[number] }) {
  return (
    <Link href={`/leaderboard/${b.slug}`} className="card-dark block rounded-xl p-8">
      <span className="pill">{b.topic}</span>
      <h3 className="mt-8 text-[26px]">{b.title}</h3>
      <p className="mt-3 min-h-[72px] text-[15px] leading-relaxed text-white/60">{b.desc}</p>
      <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{b.metric}</div>
      <ol className="mt-3 divide-y divide-white/10">{b.rows.map(([n, v], i) => (
        <li key={n} className="flex items-center gap-4 py-2.5 text-[15px]"><span className="w-4 font-mono text-white/40">{i + 1}</span><span className="flex-1">{n}</span><span className="font-mono">{v}</span></li>))}</ol>
    </Link>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="wrap max-w-[900px] py-20 text-[17px] leading-relaxed text-ink/75 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-[26px] [&_h2]:text-ink [&_p]:mb-4">{children}</div>;
}
