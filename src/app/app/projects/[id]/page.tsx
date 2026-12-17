import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/app-data';
import { Workbench } from '@/components/Workbench';
import { deleteProject } from '../../actions';
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb, user } = await requireUser();
  const { data: project } = await sb.from('projects').select('*').eq('id', id).maybeSingle();
  if (!project) notFound();
  const { data: items } = await sb.from('items').select('*').eq('project_id', id).order('created_at').limit(1000);
  return (<div>
    <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="eyebrow">Project</div><h1 className="mt-2 text-[34px]">{project.name}</h1><p className="mt-2 max-w-2xl text-ink/60">{project.task}</p></div>
      <form action={deleteProject}><input type="hidden" name="id" value={id} /><button className="btn-ghost !py-2 text-sm" type="submit">Delete project</button></form></div>
    <Workbench project={project} initialItems={items ?? []} userId={user.id} /></div>);
}
