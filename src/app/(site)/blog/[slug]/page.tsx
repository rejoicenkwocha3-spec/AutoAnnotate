import { notFound } from 'next/navigation';
import { PageHero, Prose, CTABand } from '@/components/ui';
import { POSTS, POST_BODY, slugify } from '@/lib/site';
export function generateStaticParams() { return POSTS.map(p => ({ slug: slugify(p[1]) })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = POSTS.find(x => slugify(x[1]) === slug); if (!p) notFound();
  return (<><PageHero eyebrow={p[0]} title={p[1]} /><Prose>{POST_BODY(p[1]).map((t, i) => <p key={i}>{t}</p>)}</Prose><CTABand /></>);
}
