import { QUESTIONS } from '../../questions';

export async function POST(req) {
  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? '').slice(0, 80).replace(/^[=+\-@\s]+/, '');
  let score = 0;
  const cells = [];
  for (const [id] of QUESTIONS) {
    const { f, i } = body?.answers?.[id] ?? {};
    if (![0, 1, 2].includes(f) || (f > 0 && ![1, 2].includes(i))) return Response.json({ error: 'Incomplete' }, { status: 400 });
    const p = f === 0 ? 0 : f * i;
    score += p === 4 ? 2 : p > 0 ? 1 : 0;
    cells.push(f, f > 0 ? i : 0);
  }
  const positive = score >= 6;
  const res = await fetch(process.env.SHEET_WEBHOOK_URL, {
    method: 'POST',
    body: JSON.stringify({ secret: process.env.SHEET_SECRET, row: [name, score, positive ? 'Yes' : 'No', ...cells], ids: QUESTIONS.map(q => q[0]) }),
  }).catch(() => null);
  const saved = res?.ok && (await res.text()) === 'ok';
  if (!saved) return Response.json({ error: 'Save failed' }, { status: 502 });
  return Response.json({ score, positive });
}
