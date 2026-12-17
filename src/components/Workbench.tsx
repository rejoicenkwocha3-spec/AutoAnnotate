'use client';
import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase-browser';

type Item = { id: string; content: string; ai_label: string | null; ai_confidence: number | null; ai_rationale: string | null; human_label: string | null; status: 'pending' | 'annotated' | 'reviewed' };
type Project = { id: string; name: string; labels: string[]; task: string };

function parseCSV(text: string): string[] {
  const rows: string[][] = []; let row: string[] = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; } else cur += c;
  }
  row.push(cur); rows.push(row);
  const r = rows.filter(r => r.some(x => x.trim()));
  if (!r.length) return [];
  const head = r[0].map(h => h.trim().toLowerCase());
  const col = ['text', 'content', 'review', 'message', 'body'].map(n => head.indexOf(n)).find(i => i >= 0);
  return (col !== undefined ? r.slice(1).map(x => x[col]) : r.map(x => x[0])).map(s => (s ?? '').trim()).filter(Boolean);
}
function parseFile(name: string, text: string): string[] {
  if (name.endsWith('.jsonl')) return text.split('\n').filter(l => l.trim()).map(l => { try { const o = JSON.parse(l); return typeof o === 'string' ? o : String(o.text ?? o.content ?? o.input ?? ''); } catch { return l; } }).filter(Boolean);
  if (name.endsWith('.csv')) return parseCSV(text);
  return text.split('\n').map(s => s.trim()).filter(Boolean);
}
const csvCell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
function download(name: string, body: string, type: string) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type })); a.download = name; a.click(); }

export function Workbench({ project, initialItems, userId }: { project: Project; initialItems: Item[]; userId: string }) {
  const router = useRouter(); const sb = useMemo(() => supabaseBrowser(), []);
  const [items, setItems] = useState(initialItems); const [filter, setFilter] = useState<'all' | 'pending' | 'annotated' | 'reviewed'>('all');
  const [busy, setBusy] = useState(''); const [err, setErr] = useState(''); const [info, setInfo] = useState(''); const [paste, setPaste] = useState('');
  const file = useRef<HTMLInputElement>(null);

  async function reload() { const { data } = await sb.from('items').select('*').eq('project_id', project.id).order('created_at').limit(1000); setItems((data as Item[]) ?? []); router.refresh(); }
  async function addTexts(texts: string[]) {
    setErr(''); setInfo('');
    const r = await fetch('/api/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projectId: project.id, texts }) });
    const j = await r.json(); if (!r.ok) throw new Error(j.error); setInfo(`Added ${j.added} items.`); await reload();
  }
  async function onFile(f: File) {
    setBusy('import');
    try {
      const text = await f.text(); const texts = parseFile(f.name.toLowerCase(), text);
      if (!texts.length) throw new Error('No items found in that file.');
      await sb.storage.from('datasets').upload(`${userId}/${project.id}/${Date.now()}-${f.name.replace(/[^\w.\-]/g, '_')}`, f); // keep original upload
      await addTexts(texts);
    } catch (e: any) { setErr(e.message); } finally { setBusy(''); if (file.current) file.current.value = ''; }
  }
  async function runAI() {
    setBusy('ai'); setErr(''); setInfo('');
    try {
      let total = 0;
      for (let n = 0; n < 5; n++) {
        const r = await fetch('/api/annotate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projectId: project.id, limit: 20 }) });
        const j = await r.json(); if (!r.ok) { if (j.done) total += j.done; throw new Error(j.error); }
        total += j.done; setInfo(`Annotated ${total} items…`); await reload(); if (!j.remaining) break;
      }
      setInfo(`Annotated ${total} items.`);
    } catch (e: any) { setErr(e.message); } finally { setBusy(''); await reload(); }
  }
  async function review(it: Item, label: string | null) {
    const patch = label ? { human_label: label, status: 'reviewed' as const } : { human_label: null, status: 'annotated' as const };
    setItems(prev => prev.map(x => x.id === it.id ? { ...x, ...patch } : x));
    const { error } = await sb.from('items').update(patch).eq('id', it.id); if (error) { setErr(error.message); reload(); }
  }
  async function removeItem(id: string) { setItems(p => p.filter(x => x.id !== id)); await sb.from('items').delete().eq('id', id); }

  const counts = { pending: items.filter(i => i.status === 'pending').length, annotated: items.filter(i => i.status === 'annotated').length, reviewed: items.filter(i => i.status === 'reviewed').length };
  const reviewed = items.filter(i => i.status === 'reviewed' && i.ai_label);
  const agree = reviewed.length ? reviewed.filter(i => i.human_label === i.ai_label).length / reviewed.length : null;
  const perLabel = project.labels.map(l => { const ai = reviewed.filter(i => i.ai_label === l); return { l, n: ai.length, ok: ai.filter(i => i.human_label === l).length }; }).filter(x => x.n);
  const shown = items.filter(i => filter === 'all' || i.status === filter);
  const final = (i: Item) => i.human_label ?? i.ai_label ?? '';
  const exportCSV = () => download(`${project.name}.csv`, 'text,label,source,ai_label,ai_confidence,ai_rationale\n' + items.map(i => [i.content, final(i), i.human_label ? 'human' : i.ai_label ? 'ai' : '', i.ai_label, i.ai_confidence, i.ai_rationale].map(csvCell).join(',')).join('\n'), 'text/csv');
  const exportJSONL = () => download(`${project.name}.jsonl`, items.map(i => JSON.stringify({ text: i.content, label: final(i) || null, source: i.human_label ? 'human' : i.ai_label ? 'ai' : null, ai_label: i.ai_label, ai_confidence: i.ai_confidence, ai_rationale: i.ai_rationale })).join('\n'), 'application/jsonl');

  return (<div className="mt-8 space-y-6">
    <div className="grid gap-4 sm:grid-cols-4">{[['Pending', counts.pending], ['AI-annotated', counts.annotated], ['Reviewed', counts.reviewed], ['AI ↔ human agreement', agree === null ? '—' : `${Math.round(agree * 100)}%`]].map(([l, v]) => <div key={l as string} className="rounded-2xl bg-white p-5 ring-1 ring-ink/10"><div className="text-sm text-ink/55">{l}</div><div className="mt-1 text-[32px] font-light">{v}</div></div>)}</div>
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/10"><h2 className="text-[20px]">Import data</h2><p className="mt-1 text-sm text-ink/55">CSV (column named text/content/review/message), JSONL or TXT (one item per line).</p>
        <input ref={file} type="file" accept=".csv,.jsonl,.txt" className="mt-4 block w-full text-sm" onChange={e => e.target.files?.[0] && onFile(e.target.files[0])} disabled={!!busy} />
        <textarea value={paste} onChange={e => setPaste(e.target.value)} rows={4} className="input mt-4" placeholder="…or paste items, one per line" />
        <button className="btn-ghost mt-3 !py-2" disabled={!paste.trim() || !!busy} onClick={async () => { setBusy('import'); try { await addTexts(paste.split('\n').map(s => s.trim()).filter(Boolean)); setPaste(''); } catch (e: any) { setErr(e.message); } finally { setBusy(''); } }}>Add pasted items</button></div>
      <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/10"><h2 className="text-[20px]">Annotate with AI</h2><p className="mt-1 text-sm text-ink/55">Labels are generated against your rubric using Gemini structured output. 1 credit per item.</p>
        <button className="btn-dark mt-5" disabled={!!busy || !counts.pending} onClick={runAI}>{busy === 'ai' ? 'Annotating…' : `Annotate ${Math.min(counts.pending, 100)} pending item${counts.pending === 1 ? '' : 's'}`}</button>
        <div className="mt-5 flex gap-2"><button className="btn-ghost !py-2 text-sm" onClick={exportCSV} disabled={!items.length}>Export CSV</button><button className="btn-ghost !py-2 text-sm" onClick={exportJSONL} disabled={!items.length}>Export JSONL</button></div></div></div>
    {perLabel.length > 0 && <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/10"><h2 className="text-[20px]">Precision by AI label <span className="text-sm text-ink/45">(reviewed items only)</span></h2><div className="mt-4 space-y-3">{perLabel.map(x => <div key={x.l} className="flex items-center gap-3 text-sm"><span className="w-40 truncate">{x.l}</span><div className="h-2 flex-1 rounded bg-paper2"><div className="h-2 rounded bg-indigo" style={{ width: `${(x.ok / x.n) * 100}%` }} /></div><span className="w-24 text-right font-mono text-ink/55">{x.ok}/{x.n} ({Math.round(x.ok / x.n * 100)}%)</span></div>)}</div></div>}
    {err && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}{info && <p className="text-sm text-indigo">{info}</p>}
    <div className="rounded-2xl bg-white ring-1 ring-ink/10">
      <div className="flex gap-2 border-b border-ink/10 p-4 text-sm">{(['all', 'pending', 'annotated', 'reviewed'] as const).map(f => <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3 py-1 capitalize ${filter === f ? 'bg-ink text-white' : 'bg-paper2'}`}>{f}</button>)}</div>
      <div className="divide-y divide-ink/10">{shown.map(i => (
        <div key={i.id} className="grid gap-3 p-4 md:grid-cols-[1fr_280px]">
          <div><p className="whitespace-pre-wrap text-[15px]">{i.content}</p>{i.ai_rationale && <p className="mt-2 text-xs text-ink/50">AI: {i.ai_rationale}</p>}</div>
          <div className="space-y-2">
            {i.ai_label ? <div className="flex items-center gap-2 text-sm"><span className="rounded-full bg-indigo/10 px-3 py-1 text-indigo">{i.ai_label}</span><span className="font-mono text-xs text-ink/45">{Math.round((i.ai_confidence ?? 0) * 100)}%</span></div> : <span className="text-sm text-ink/40">Pending</span>}
            <div className="flex items-center gap-2"><select className="input !py-1.5 !text-sm" value={i.human_label ?? ''} onChange={e => review(i, e.target.value || null)} disabled={!i.ai_label}><option value="">{i.ai_label ? 'Review: choose label…' : '—'}</option>{project.labels.map(l => <option key={l}>{l}</option>)}</select>
              {i.ai_label && i.status !== 'reviewed' && <button className="rounded-lg border border-ink/20 px-2 py-1.5 text-xs hover:bg-ink hover:text-white" onClick={() => review(i, i.ai_label)}>Accept</button>}
              <button aria-label="Delete item" className="text-ink/30 hover:text-red-600" onClick={() => removeItem(i.id)}>✕</button></div></div></div>))}
        {!shown.length && <p className="p-8 text-center text-ink/50">No items{filter !== 'all' ? ` in “${filter}”` : ' yet — import some data above'}.</p>}</div></div></div>);
}
