const red = '#d9480f', blue = '#1c7ed6', ink = '#14324a';
const eye = <><path d="M6 32Q32 8 58 32Q32 56 6 32Z" fill="#fff" stroke={ink} strokeWidth="3"/><circle cx="32" cy="32" r="9" fill={blue}/><circle cx="32" cy="32" r="4" fill={ink}/></>;
const line = (d, c = red) => <path d={d} fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round"/>;
const art = {
  burning: <>{eye}<path d="M50 4q10 10 3 18q-10 2-9-7q5 1 6-11" fill="#f76707"/></>,
  itching: <>{eye}{line('M44 48l8 12M52 45l8 12M36 51l6 11')}</>,
  foreign: <>{eye}<circle cx="43" cy="29" r="4" fill={red}/>{line('M56 8L46 24M46 24v-9M46 24l8-3')}</>,
  tearing: <>{eye}<path d="M19 42q10 14 0 18q-10-4 0-18M47 42q8 12 0 15q-8-3 0-15" fill={blue}/></>,
  blinking: <>{line('M8 26Q32 46 56 26M16 34l-5 8M32 37v10M48 34l5 8', ink)}{line('M22 16l-4-8M32 14V5M42 16l4-8')}</>,
  redness: <>{eye}{line('M10 32l10-3 3 4M54 32l-10 3-3-5M17 25l6 2')}</>,
  pain: <>{eye}<path d="M52 2L40 20h8l-4 14 16-22h-9l6-10z" fill={red}/></>,
  heavy: <><path d="M6 36Q32 56 58 36Z" fill="#fff" stroke={ink} strokeWidth="3"/><path d="M6 36Q32 8 58 36Z" fill="#a5b4c3" stroke={ink} strokeWidth="3"/>{line('M32 3v13M27 11l5 6 5-6')}</>,
  dryness: <>{eye}{line('M20 50l6 5-4 6M26 55l9 1M44 50l-4 6 6 5', '#a6712c')}</>,
  blur: <g style={{filter:'blur(2.5px)'}}>{eye}</g>,
  double: <><g transform="translate(-7 -7) scale(.9)" opacity=".5">{eye}</g><g transform="translate(11 11) scale(.9)">{eye}</g></>,
  near: <><rect x="6" y="10" width="34" height="44" rx="3" fill="#fff" stroke={ink} strokeWidth="3"/><g style={{filter:'blur(1.5px)'}}>{line('M13 22h20M13 30h20M13 38h14', ink)}</g><circle cx="44" cy="40" r="11" fill="none" stroke={red} strokeWidth="4"/>{line('M52 49l8 9')}</>,
  light: <><circle cx="32" cy="32" r="12" fill="#fcc419"/>{line('M32 4v10M32 50v10M4 32h10M50 32h10M12 12l7 7M45 45l7 7M12 52l7-7M45 19l7-7', '#f59f00')}</>,
  halos: <>{[['#e03131',28],['#f59f00',22],['#2f9e44',16],[blue,10]].map(([c,r]) => <circle key={c} cx="32" cy="32" r={r} fill="none" stroke={c} strokeWidth="4"/>)}<circle cx="32" cy="32" r="4" fill="#fcc419"/></>,
  worse: <>{line('M8 10v42h50', ink)}{line('M14 18l12 10 10-3 18 20M54 45V34M54 45H43')}</>,
  headache: <><circle cx="32" cy="36" r="22" fill="#ffd8a8" stroke={ink} strokeWidth="3"/>{line('M21 34l8 3M43 34l-8 3M24 49q8-6 16 0', ink)}{line('M10 14l8 5M32 2v8M54 14l-8 5')}</>,
};
export default function Icon({ id }) {
  return <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">{art[id]}</svg>;
}
