import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase-server';
const Body = z.object({ projectId: z.string().uuid(), texts: z.array(z.string().min(1).max(8000)).min(1).max(2000) });
export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success) return NextResponse.json({ error: 'Provide between 1 and 2000 non-empty items (max 8000 chars each).' }, { status: 400 });
  const { data: p } = await sb.from('projects').select('id').eq('id', b.data.projectId).single();
  if (!p) return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  const { error } = await sb.from('items').insert(b.data.texts.map(content => ({ project_id: p.id, user_id: user.id, content })));
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ added: b.data.texts.length });
}
