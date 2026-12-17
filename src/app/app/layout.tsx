import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { requireUser } from '@/lib/app-data';
import { SignOut } from '@/components/SignOut';
export const dynamic = 'force-dynamic';
const links = [['Dashboard', '/app'], ['Projects', '/app/projects'], ['Usage', '/app/usage'], ['Billing', '/app/billing'], ['Notifications', '/app/notifications'], ['Settings', '/app/settings']];
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { sb, user, profile, used, limit } = await requireUser();
  const { count } = await sb.from('notifications').select('id', { count: 'exact', head: true }).eq('read', false);
  return (
    <div className="min-h-screen bg-paper md:grid md:grid-cols-[260px_1fr]">
      <aside className="border-b border-ink/10 bg-navy p-5 text-white md:min-h-screen md:border-b-0">
        <Logo light size={34} />
        <nav className="mt-6 flex gap-1 overflow-x-auto md:flex-col">
          {links.map(([l, h]) => <Link key={h} href={h} className="flex items-center justify-between whitespace-nowrap rounded-lg px-3 py-2.5 text-[15px] text-white/75 hover:bg-white/10 hover:text-white">{l}{l === 'Notifications' && !!count && <span className="rounded-full bg-indigo px-2 text-xs">{count}</span>}</Link>)}
        </nav>
        <div className="mt-8 hidden rounded-xl border border-white/10 p-4 text-sm md:block">
          <div className="eyebrow-dark !text-[10px]">{profile.plan} plan</div>
          <div className="mt-2 font-mono">{used.toLocaleString()} / {limit.toLocaleString()} credits</div>
          <div className="mt-2 h-1.5 rounded bg-white/10"><div className="h-1.5 rounded bg-indigo-soft" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div>
          <Link href="/app/billing" className="mt-3 inline-block text-indigo-soft">Upgrade →</Link>
        </div>
        <div className="mt-6 hidden truncate text-xs text-white/50 md:block">{user.email}</div><div className="mt-2 hidden md:block"><SignOut /></div>
      </aside>
      <div className="min-w-0 p-5 md:p-10">{children}</div>
    </div>
  );
}
