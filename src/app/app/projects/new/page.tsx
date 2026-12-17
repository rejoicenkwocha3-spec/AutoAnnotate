'use client';
import { useActionState } from 'react';
import { createProject } from '../../actions';
export default function Page() {
  const [state, action, pending] = useActionState(createProject, undefined);
  return (<div className="max-w-2xl"><div className="eyebrow">New project</div><h1 className="mt-2 text-[36px]">Define your annotation task</h1>
    <form action={action} className="mt-8 space-y-5">
      <div><label className="label">Project name</label><input name="name" required className="input" placeholder="Support ticket intent" /></div>
      <div><label className="label">Task description</label><textarea name="task" required rows={3} className="input" placeholder="Classify each customer message by the primary intent of the customer." /></div>
      <div><label className="label">Labels (comma or line separated)</label><textarea name="labels" required rows={3} className="input" placeholder="billing, bug report, feature request, other" /></div>
      <div><label className="label">Rubric / guidelines (optional but recommended)</label><textarea name="rubric" rows={6} className="input" placeholder="Describe edge cases, tie-break rules and examples. The AI follows this when labelling." /></div>
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button className="btn-dark" disabled={pending}>{pending ? 'Creating…' : 'Create project'}</button></form></div>);
}
