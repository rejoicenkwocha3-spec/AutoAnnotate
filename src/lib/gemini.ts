import { z } from 'zod';

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

export const LabelSet = z.array(z.string().min(1)).min(2).max(30);
export type Annotation = { label: string; confidence: number; rationale: string };

/** Calls Gemini with a JSON response schema and validates the result with zod. */
export async function annotateBatch(opts: { task: string; labels: string[]; rubric?: string; items: string[] }): Promise<Annotation[]> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY is not configured on the server.');
  const prompt =
    `You are an expert data annotator.\nTask: ${opts.task}\nAllowed labels: ${opts.labels.join(' | ')}\n` +
    (opts.rubric ? `Rubric / guidelines:\n${opts.rubric}\n` : '') +
    `Annotate each numbered item. Return one result per item, in order. confidence is 0-1.\n\n` +
    opts.items.map((t, i) => `[${i}] ${t}`).join('\n\n');
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.1,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'ARRAY',
        items: { type: 'OBJECT', properties: {
          label: { type: 'STRING', enum: opts.labels }, confidence: { type: 'NUMBER' }, rationale: { type: 'STRING' },
        }, required: ['label', 'confidence', 'rationale'] },
      },
    },
  };
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`Gemini error ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const j = await r.json();
  const text = j?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned no content.');
  const parsed = z.array(z.object({ label: z.string(), confidence: z.number().min(0).max(1), rationale: z.string() })).parse(JSON.parse(text));
  if (parsed.length !== opts.items.length) throw new Error('Gemini returned a different number of annotations than items.');
  return parsed.map(a => ({ ...a, label: opts.labels.includes(a.label) ? a.label : opts.labels[0] }));
}
