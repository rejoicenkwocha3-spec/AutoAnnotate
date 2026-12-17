import Link from 'next/link';
import { requireUser } from '@/lib/app-data';
export const metadata = { title: 'Dashboard' };
export default async function Dashboard() {
  const { sb, profile, used, limit } = await requireUser();
  const [{ data: projects }, { count: total }, { count: annotated }, { count: reviewed }, { data: usage }] = await Promise.all([
    sb.from('projects').select('id,name,labels,created_at').order('created_at', { ascending: false }).limit(5),
    sb.from('items').select('id', { count: 'exact', head: true }),
    sb.from('items').select('id', { count: 'exact', head: true }).in('status', ['annotated', 'reviewed']),
    sb.from('items').select('id', { count: 'exact', head: true }).eq('status', 'reviewed'),
    sb.from('usage_events').select('credits,created_at').gte('created_at', new Date(Date.now() - 14 * 864e5).toISOString()),
  ]);
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10); return { d, c: (usage ?? []).filter(u => u.created_at.slice(0, 10) === d).reduce((a, u) => a + u.credits, 0) }; });
  const max = Math.max(1, ...days.map(d => d.c));
  const stat = [['Items', total ?? 0], ['AI-annotated', annotated ?? 0], ['Human-reviewed', reviewed ?? 0], ['Credits left', Math.max(0, limit - used)]];
  return (<div className="space-y-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><div className="eyebrow">Dashboard</div><h1 className="mt-2 text-[36px]">Hello{profile.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}</h1></div><Link href="/app/projects/new" className="btn-dark">New project</Link></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stat.map(([l, v]) => <div key={l as string} className="rounded-2xl bg-white p-6 ring-1 ring-ink/10"><div className="text-sm text-ink/55">{l}</div><div className="mt-2 text-[40px] font-light">{(v as number).toLocaleString()}</div></div>)}</div>
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/10"><h2 className="text-[20px]">Credits used — last 14 days</h2>
        <div className="mt-6 flex h-40 items-end gap-1.5">{days.map(d => <div key={d.d} className="group relative flex-1"><div className="rounded-t bg-indigo/80" style={{ height: `${(d.c / max) * 100}%`, minHeight: d.c ? 4 : 1 }} /><div className="absolute -top-6 left-1/2 hidden -translate-x-1/2 text-xs group-hover:block">{d.c}</div></div>)}</div>
        <div className="mt-2 flex justify-between text-xs text-ink/40"><span>{days[0].d.slice(5)}</span><span>{days[13].d.slice(5)}</span></div></div>
      <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/10"><h2 className="text-[20px]">Recent projects</h2>
        <div className="mt-4 divide-y divide-ink/10">{(projects ?? []).map(p => <Link key={p.id} href={`/app/projects/${p.id}`} className="flex justify-between py-3 hover:text-indigo"><span>{p.name}</span><span className="text-sm text-ink/50">{p.labels.length} labels</span></Link>)}
          {!projects?.length && <p className="py-6 text-ink/55">No projects yet. <Link className="text-indigo underline" href="/app/projects/new">Create your first one →</Link></p>}</div></div>
    </div></div>);
}
