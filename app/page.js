'use client';
import { useState } from 'react';
import { QUESTIONS } from './questions';
import Icon from './Icon';

export default function Page() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [job, setJob] = useState('');
  const [a, setA] = useState({});
  const [state, setState] = useState({});
  const done = QUESTIONS.filter(([id]) => a[id] && (a[id].f === 0 || a[id].i)).length;
  const set = (id, v) => setA(p => ({ ...p, [id]: { ...p[id], ...v } }));

  async function submit(e) {
    e.preventDefault();
    setState({ busy: true });
    try {
      const res = await fetch('/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, age, gender, job, answers: a }) });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setState({ error: 'Not saved. ' + (data.error || 'Server error ' + res.status + '. Check the terminal.') });
        return;
      }
      setState({ result: await res.json() });
    } catch {
      setState({ error: 'Your answers were not saved. Check your connection and send again.' });
    }
  }

  if (state.result) {
    const { score, positive } = state.result;
    return <main className="result">
      <h1>Your score: {score} of 32</h1>
      <p>{positive ? 'A score of 6 or more suggests computer vision syndrome. Please see an eye care professional.' : 'Your score is below the cut-off of 6. See an eye care professional if symptoms bother you.'}</p>
      <p>This is a screening tool, not a diagnosis.</p>
    </main>;
  }

  const choices = (id, key, list) => <div className="choices">
    {list.map(([v, label]) => <label key={v}>
      <input type="radio" name={id + key} required checked={a[id]?.[key] === v} onChange={() => set(id, { [key]: v })}/>
      <span>{label}</span>
    </label>)}
  </div>;

  return <main>
    <h1>How do your eyes feel at the screen?</h1>
    <p>For each symptom, choose how often you have it while using a computer. If you have it, also choose how strong it is.</p>
    <p className="key">Occasionally: now and then, or about once a week. Often: 2 or 3 times a week, or almost every day.</p>
    <div className="progress"><progress value={done} max="16"/> {done} of 16</div>
    <form onSubmit={submit}>
      <label className="name">Name
        <input value={name} onChange={e => setName(e.target.value)} required maxLength={80}/>
      </label>
      <label className="name">Age (years)
        <input type="number" min="5" max="100" value={age} onChange={e => setAge(e.target.value)} required/>
      </label>
      <label className="name">Gender
        <select value={gender} onChange={e => setGender(e.target.value)} required>
          <option value="">Choose one</option>
          {['Female', 'Male', 'Other', 'Prefer not to say'].map(g => <option key={g}>{g}</option>)}
        </select>
      </label>
      <label className="name">Occupation
        <input value={job} onChange={e => setJob(e.target.value)} required maxLength={80}/>
      </label>
      {QUESTIONS.map(([id, text]) => <fieldset key={id}>
        <legend className="sr">{text}</legend>
        <Icon id={id}/>
        <div>
          <h2>{text}</h2>
          {choices(id, 'f', [[0,'Never'],[1,'Occasionally'],[2,'Often or always']])}
          {a[id]?.f > 0 && choices(id, 'i', [[1,'Moderate'],[2,'Intense']])}
        </div>
      </fieldset>)}
      <label className="consent"><input type="checkbox" required/> I agree to my details and answers being saved.</label>
      {state.error && <p role="alert">{state.error}</p>}
      <button disabled={state.busy}>{state.busy ? 'Sending…' : 'Send answers'}</button>
    </form>
  </main>;
}
