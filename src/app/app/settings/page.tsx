import { requireUser } from '@/lib/app-data';
import { saveProfile } from '../actions';
export const metadata = { title: 'Settings' };
export default async function Page() {
  const { profile, user } = await requireUser();
  return (<div className="max-w-xl"><h1 className="text-[36px]">Account settings</h1>
    <form action={saveProfile} className="mt-8 space-y-5"><div><label className="label">Email</label><input className="input bg-paper2" value={user.email ?? ''} readOnly /></div>
      <div><label className="label">Full name</label><input name="name" defaultValue={profile.full_name ?? ''} className="input" /></div>
      <div><label className="label">Company</label><input name="company" defaultValue={profile.company ?? ''} className="input" /></div>
      <button className="btn-dark">Save changes</button></form>
    <p className="mt-8 text-sm text-ink/55">To change your password, use <a className="text-indigo underline" href="/forgot-password">password recovery</a>.</p></div>);
}
