import Link from 'next/link';
import { requireUser } from '@/lib/app-data';
export const metadata = { title: 'Projects' };
export default async function Page() {
  const { sb } = await requireUser();
  const { data: projects } = await sb.from('projects').select('id,name,task,labels,created_at').order('created_at', { ascending: false });
  return (<div><div className="flex items-end justify-between"><h1 className="text-[36px]">Projects</h1><Link href="/app/projects/new" className="btn-dark">New project</Link></div>
    <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{(projects ?? []).map(p => <Link key={p.id} href={`/app/projects/${p.id}`} className="rounded-2xl bg-white p-6 ring-1 ring-ink/10 transition hover:ring-indigo"><h3 className="text-[22px]">{p.name}</h3><p className="mt-2 line-clamp-2 text-sm text-ink/60">{p.task}</p><div className="mt-4 flex flex-wrap gap-1.5">{p.labels.slice(0, 5).map((l: string) => <span key={l} className="rounded-full bg-paper2 px-2.5 py-1 text-xs">{l}</span>)}</div></Link>)}</div>
    {!projects?.length && <p className="mt-10 text-ink/55">Nothing here yet — create a project to start annotating.</p>}</div>);
}
