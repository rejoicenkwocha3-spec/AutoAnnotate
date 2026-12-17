import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase-server';
import { annotateBatch } from '@/lib/gemini';

export const maxDuration = 60;
const Body = z.object({ projectId: z.string().uuid(), limit: z.number().int().min(1).max(30).default(10) });
const CHUNK = 10;

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

  const { data: project } = await sb.from('projects').select('*').eq('id', body.data.projectId).single(); // RLS: own projects only
  if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  const { data: items } = await sb.from('items').select('id,content').eq('project_id', project.id).eq('status', 'pending').order('created_at').limit(body.data.limit);
  if (!items?.length) return NextResponse.json({ done: 0, remaining: 0, message: 'No pending items.' });

  // Reserve credits atomically BEFORE calling the model; refund on failure.
  const { data: left, error: ce } = await sb.rpc('consume_credits', { n: items.length });
  if (ce) return NextResponse.json({ error: ce.message }, { status: 500 });
  if (left === -1) return NextResponse.json({ error: 'Not enough credits for this batch. Upgrade your plan on the billing page.' }, { status: 402 });

  let done = 0;
  try {
    for (let i = 0; i < items.length; i += CHUNK) {
      const chunk = items.slice(i, i + CHUNK);
      const out = await annotateBatch({ task: project.task, labels: project.labels, rubric: project.rubric ?? undefined, items: chunk.map(c => c.content.slice(0, 4000)) });
      for (let k = 0; k < chunk.length; k++) {
        await sb.from('items').update({ ai_label: out[k].label, ai_confidence: out[k].confidence, ai_rationale: out[k].rationale, status: 'annotated' }).eq('id', chunk[k].id);
        done++;
      }
    }
  } catch (e: any) {
    const unused = items.length - done;
    if (unused > 0) await sb.rpc('consume_credits', { n: -unused }); // refund credits for items that were not annotated
    await sb.from('usage_events').insert({ user_id: user.id, project_id: project.id, credits: done, kind: 'annotate' });
    return NextResponse.json({ error: e.message, done }, { status: 502 });
  }
  await sb.from('usage_events').insert({ user_id: user.id, project_id: project.id, credits: done, kind: 'annotate' });
  const { count } = await sb.from('items').select('id', { count: 'exact', head: true }).eq('project_id', project.id).eq('status', 'pending');
  return NextResponse.json({ done, remaining: count ?? 0, creditsLeft: left });
}
