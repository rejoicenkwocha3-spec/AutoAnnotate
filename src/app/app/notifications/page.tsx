import { requireUser } from '@/lib/app-data';
import { markAllRead } from '../actions';
export const metadata = { title: 'Notifications' };
export default async function Page() {
  const { sb } = await requireUser();
  const { data } = await sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(50);
  return (<div className="max-w-2xl"><div className="flex items-end justify-between"><h1 className="text-[36px]">Notifications</h1><form action={markAllRead}><button className="btn-ghost !py-2 text-sm">Mark all read</button></form></div>
    <div className="mt-8 divide-y divide-ink/10 rounded-2xl bg-white ring-1 ring-ink/10">{(data ?? []).map(n => <div key={n.id} className="flex gap-3 p-4">{!n.read && <span className="mt-2 h-2 w-2 rounded-full bg-indigo" />}<div><p>{n.body}</p><p className="text-xs text-ink/45">{new Date(n.created_at).toLocaleString()}</p></div></div>)}{!data?.length && <p className="p-8 text-center text-ink/50">You’re all caught up.</p>}</div></div>);
}
