import { QUESTIONS } from '../../questions';

export async function POST(req) {
  const body = await req.json().catch(() => null);
  const clean = v => String(v ?? '').slice(0, 80).replace(/^[=+\-@\s]+/, '');
  const name = clean(body?.name);
  const job = clean(body?.job);
  const age = Number(body?.age);
  const gender = body?.gender;
  if (!['Female', 'Male', 'Other', 'Prefer not to say'].includes(gender) || !name || !job || !Number.isInteger(age) || age < 5 || age > 100) return Response.json({ error: 'Check your details' }, { status: 400 });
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
    body: JSON.stringify({ secret: process.env.SHEET_SECRET, row: [name, age, gender, job, score, positive ? 'Yes' : 'No', ...cells], ids: QUESTIONS.map(q => q[0]) }),
  }).catch(() => null);
  const reply = res ? await res.text() : 'no response';
console.log('Sheet reply:', res?.status, reply.slice(0, 300), process.env.SHEET_WEBHOOK_URL ? 'URL set' : 'URL missing');
const saved = res?.ok && reply === 'ok';
}
