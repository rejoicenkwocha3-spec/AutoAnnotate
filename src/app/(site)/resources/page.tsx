import Link from 'next/link';
import { CTABand, PageHero } from '@/components/ui';
import { POSTS, slugify } from '@/lib/site';
export const metadata = { title: 'Resource library' };
export default function Page() {
  return (<><PageHero eyebrow="Resources" title="Resource library" text="Guides, papers and templates for data-centric AI." />
    <section className="wrap py-24"><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{[...POSTS, ['Template', 'Annotation rubric starter kit (CSV + checklist)']].map(([t, d]) => <Link href={`/blog/${slugify(d)}`} key={d} className="rounded-2xl bg-white p-8 ring-1 ring-ink/10 transition hover:ring-indigo"><div className="eyebrow">{t}</div><h3 className="mt-6 text-[22px] leading-snug">{d}</h3><span className="mt-8 inline-block text-indigo">Read →</span></Link>)}</div></section><CTABand /></>);
}
