import { CTABand, PageHero } from '@/components/ui';
import Link from 'next/link';
import { POSTS, slugify } from '@/lib/site';
export const metadata = { title: 'Blog' };
export default function Page() {
  return (<><PageHero eyebrow="Resources" title="Blog" text="News, updates and perspectives from our team." />
    <section className="wrap py-24"><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{POSTS.map(([t, d], i) => <Link href={`/blog/${slugify(d)}`} key={d} className="overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10"><div className="h-40 bg-gradient-to-br from-indigo-soft/50 to-paper2" style={{ filter: `hue-rotate(${i * 25}deg)` }} /><div className="p-7"><div className="eyebrow">{t}</div><h3 className="mt-4 text-[21px] leading-snug">{d}</h3></div></Link>)}</div></section><CTABand /></>);
}
