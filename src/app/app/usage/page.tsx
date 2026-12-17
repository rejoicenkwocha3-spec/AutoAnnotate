import { requireUser } from '@/lib/app-data';
export const metadata = { title: 'Usage' };
export default async function Page() {
  const { sb, used, limit, profile } = await requireUser();
  const { data: ev } = await sb.from('usage_events').select('*, projects(name)').order('created_at', { ascending: false }).limit(50);
  return (<div><h1 className="text-[36px]">Usage & credits</h1>
    <div className="mt-8 max-w-xl rounded-2xl bg-white p-6 ring-1 ring-ink/10"><div className="text-sm text-ink/55">{profile.plan} plan · resets monthly</div><div className="mt-2 text-[40px] font-light">{used.toLocaleString()} <span className="text-xl text-ink/40">/ {limit.toLocaleString()}</span></div><div className="mt-3 h-2 rounded bg-paper2"><div className="h-2 rounded bg-indigo" style={{ width: `${Math.min(100, used / limit * 100)}%` }} /></div></div>
    <div className="mt-8 rounded-2xl bg-white ring-1 ring-ink/10"><div className="border-b border-ink/10 p-4 text-[18px]">Recent activity</div><div className="divide-y divide-ink/10">{(ev ?? []).map((e: any) => <div key={e.id} className="flex justify-between p-4 text-sm"><span>{e.kind} · {e.projects?.name ?? 'deleted project'}</span><span className="text-ink/55">{e.credits} credits · {new Date(e.created_at).toLocaleString()}</span></div>)}{!ev?.length && <p className="p-8 text-center text-ink/50">No usage yet.</p>}</div></div></div>);
}
