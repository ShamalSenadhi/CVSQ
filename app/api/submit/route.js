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
  const url = process.env.SHEET_WEBHOOK_URL;
  const fail = reason => { console.log('Save failed:', reason); return Response.json({ error: reason }, { status: 502 }); };
  if (!url || !process.env.SHEET_SECRET) return fail('.env.local is missing or not loaded. Restart npm run dev after creating it.');
  const res = await fetch(url, {
    method: 'POST',
    body: JSON.stringify({ secret: process.env.SHEET_SECRET, row: [name, age, gender, job, score, positive ? 'Yes' : 'No', ...cells], ids: QUESTIONS.map(q => q[0]) }),
  }).catch(() => null);
  if (!res) return fail('Could not reach Google. Check the URL and your internet connection.');
  const reply = await res.text();
  if (reply === 'denied') return fail('The secret does not match the Apps Script.');
  if (reply !== 'ok') return fail(/accounts\.google|Sign in/i.test(reply) || res.status === 401 || res.status === 403
    ? 'Google asks for sign-in. Set "Who has access" to Anyone and deploy a new version.'
    : 'Unexpected reply from Google (status ' + res.status + '). Check the /exec URL and the script deployment.');
  return Response.json({ score, positive });
}
