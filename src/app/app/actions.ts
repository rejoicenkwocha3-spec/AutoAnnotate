'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireUser, PROJECT_LIMIT } from '@/lib/app-data';

const P = z.object({ name: z.string().min(2).max(120), task: z.string().min(5).max(1000), labels: z.string(), rubric: z.string().max(6000).optional() });

export async function createProject(_: unknown, fd: FormData): Promise<{ error: string } | void> {
  const { sb, user, profile } = await requireUser();
  const p = P.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: 'Please give the project a name (2+ chars) and a task description (5+ chars).' };
  const labels = Array.from(new Set(p.data.labels.split(/[,\n]/).map(s => s.trim()).filter(Boolean)));
  if (labels.length < 2 || labels.length > 30) return { error: 'Provide between 2 and 30 distinct labels, separated by commas or new lines.' };
  const { count } = await sb.from('projects').select('id', { count: 'exact', head: true });
  if ((count ?? 0) >= (PROJECT_LIMIT[profile.plan] ?? 1)) return { error: `Your ${profile.plan} plan allows ${PROJECT_LIMIT[profile.plan]} active project(s). Upgrade on the billing page to add more.` };
  const { data, error } = await sb.from('projects').insert({ user_id: user.id, name: p.data.name, task: p.data.task, labels, rubric: p.data.rubric || null }).select('id').single();
  if (error || !data) return { error: error?.message || 'Could not create project' };
  redirect(`/app/projects/${data.id}`);
}
export async function deleteProject(fd: FormData) {
  const { sb } = await requireUser(); await sb.from('projects').delete().eq('id', String(fd.get('id')));
  revalidatePath('/app/projects'); redirect('/app/projects');
}
export async function saveProfile(fd: FormData) {
  const { sb } = await requireUser();
  await sb.rpc('update_profile', { p_name: String(fd.get('name') || '').slice(0, 120), p_company: String(fd.get('company') || '').slice(0, 120) });
  revalidatePath('/app/settings');
}
export async function markAllRead() {
  const { sb, user } = await requireUser(); await sb.from('notifications').update({ read: true }).eq('user_id', user.id); revalidatePath('/app', 'layout');
}
