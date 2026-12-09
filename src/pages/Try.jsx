import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useStore } from '../lib/store.jsx';
import { GROUPS, MOVES, moveById, GROUP_SHORT } from '../data/moves.js';
import { SEES_ITEMS } from '../data/sees.js';
import { RateRow } from '../components/ui.jsx';
import { answered, moveResult, fmt1, signed } from '../lib/score.js';

export const STEPS = [
  { path: '/try', label: 'Before you start' },
  { path: '/try/moves', label: 'Pick moves' },
  { path: '/try/rest-1', label: 'Rest 5 min' },
  { path: '/try/move-1', label: 'Move 1 · 2 min' },
  { path: '/try/feelings', label: 'How you feel' },
  { path: '/try/rest-2', label: 'Rest 10 min' },
  { path: '/try/move-2', label: 'Move 2 · 2 min' },
  { path: '/try/feelings-2', label: 'How you feel' },
  { path: '/try/summary', label: 'Summary' },
];

// How far a visitor has got: index of the furthest step they may open.
function reached(s) {
  if (!s.consent) return 0;
  if (s.moves.length < 2) return 1;
  const [a, b] = s.m;
  if (a.rest === '') return 2;
  if (a.after === '') return 3;
  if (answered(a.feel) < 12) return 4;
  if (b.rest === '') return 5;
  if (b.after === '') return 6;
  if (answered(b.feel) < 12) return 7;
  return 8;
}

function Shell({ step, title, lede, children }) {
  const { state } = useStore();
  const max = reached(state);
  if (step > max) return <Navigate to={STEPS[max].path} replace />;
  return (
    <div className="page"><div className="wrap fade-in">
      <div className="eyebrow">Try it yourself · about 30 minutes today + 2 minutes tomorrow</div>
      <h1 className="h1" style={{ fontSize: 40 }}>{title}</h1>
      <p className="lede" style={{ fontSize: 19, marginTop: 10 }}>{lede}</p>
      <div className="stepper">
        {STEPS.map((s, i) => {
          const cls = i === step ? 'current' : i < max ? 'done' : '';
          const inner = <><b>{cls === 'done' ? <span style={{ color: 'var(--teal)' }}>✓</span> : i + 1}</b>{s.label}</>;
          return i !== step && i <= max ? <Link key={s.path} to={s.path} className={`step ${cls}`}>{inner}</Link>
            : <div key={s.path} className={`step ${cls}`}>{inner}</div>;
        })}
      </div>
      <div className="mt32">{children}</div>
    </div></div>
  );
}

// ---------- 1 ----------
export function TryStart() {
  const { state, update } = useStore();
  const nav = useNavigate();
  const items = [
    ['A heart rate reading', 'A watch or chest strap, or count your pulse at your wrist for 15 seconds and multiply by 4.'],
    ['Room to move', 'Enough space to jog in place, squat or do a short yoga flow.'],
    ['About 30 minutes today', 'Two 2-minute moves, with rests in between. Most of it is sitting still.'],
    ['2 minutes tomorrow morning', 'A quick check-in on soreness, energy, sleep and mood, before you exercise again.'],
  ];
  return (
    <Shell step={0} title="Compare how two moves feel and what your heart does" lede="Most of this check is resting. You can stop at any point.">
      <div className="grid side-wide">
        <div className="card" style={{ padding: 32 }}>
          <div className="eyebrow">Step 1 of 9 · Before you start</div>
          <div className="divider-list mt16">
            {items.map(([t, d]) => (
              <div key={t} style={{ padding: '16px 0' }}>
                <h3 className="h3">{t}</h3><p className="muted small mt8" style={{ marginTop: 4 }}>{d}</p>
              </div>
            ))}
            <div style={{ padding: '20px 0 0' }}>
              <label className="check">
                <input type="checkbox" checked={state.consent} onChange={(e) => update({ consent: e.target.checked })} />
                <span>I can safely do moderate exercise, and I’ll stop if I feel unwell. I understand this is a class prototype, not medical advice.</span>
              </label>
            </div>
          </div>
          <div className="btn-row mt24">
            <button className="btn" disabled={!state.consent} onClick={() => nav('/try/moves')}>Next: pick your moves</button>
            <Link className="btn ghost" to="/">Back to home</Link>
          </div>
        </div>
        <div className="card teal">
          <h3 className="h3">Why both heart rate and feelings?</h3>
          <p className="mt12">Heart rate shows how hard your heart worked. Your feelings show how hard the move was for you. They don’t always match, and the gap tells you something useful about what to do next.</p>
          <p className="mt16"><Link className="link" to="/learn/squats-vs-jogging">Read more about perceived effort</Link></p>
        </div>
      </div>
    </Shell>
  );
}

// ---------- 2 ----------
export function TryMoves() {
  const { state, update } = useStore();
  const nav = useNavigate();
  const picked = state.moves;
  const toggle = (id) => update((s) => {
    const has = s.moves.includes(id);
    if (!has && s.moves.length >= 2) return s;
    const moves = has ? s.moves.filter((x) => x !== id) : [...s.moves, id];
    // changing the pair invalidates anything logged for it
    return { ...s, moves, m: [{ rest: '', after: '', feel: {} }, { rest: '', after: '', feel: {} }], day1At: null, day2At: null };
  });
  const names = picked.map((id) => moveById(id).name);
  return (
    <Shell step={1} title="Pick two moves to compare" lede="Choose any two. Each one lasts exactly 2 minutes, at home, with no equipment.">
      <div className="card dark" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', borderRadius: 14 }}>
        <b style={{ fontWeight: 500 }}>{picked.length} of 2 picked{names.length ? `: ${names.join(' and ')}` : ''}</b>
        <span className="small" style={{ color: '#cfc8bf' }}>Tip: pick from two different groups for the clearest contrast. The first one you pick is move 1.</span>
      </div>
      {GROUPS.map((g) => (
        <section key={g.id} className="mt32">
          <h3 className="h3">{g.label}</h3>
          <p className="muted small" style={{ marginTop: 2 }}>{g.blurb}</p>
          <div className="grid g4 mt16" style={{ gap: 16 }}>
            {MOVES.filter((m) => m.group === g.id).map((m) => {
              const on = picked.includes(m.id);
              return (
                <button key={m.id} type="button" className={`move ${on ? 'on' : ''}`} disabled={!on && picked.length >= 2} onClick={() => toggle(m.id)} aria-pressed={on}>
                  <div className="top"><span className="name">{m.name}</span><span className="radio" /></div>
                  <span className="muted small">{m.how}</span>
                  <span className="chip small" style={{ marginTop: 'auto' }}>Effort: {m.effort}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <div className="card mt32">
        <h3 className="h3">Why not a swim or a 5K?</h3>
        <p className="mt16">A 30-minute swim and 10 jumping jacks would give very different numbers just because of length and setting. Here every move is done at home, with no equipment, for exactly 2 minutes, so if your heart rate or feelings differ, it’s because of the move itself. Logging longer workouts like runs, swims and classes is on our list: see <Link className="link" to="/future">What’s next</Link>.</p>
      </div>
      <div className="btn-row mt32">
        <Link className="btn ghost" to="/try">Back</Link>
        <button className="btn" disabled={picked.length < 2} onClick={() => nav('/try/rest-1')}>Next: rest 5 min</button>
      </div>
    </Shell>
  );
}

// ---------- timer ----------
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function Timer({ seconds, color = 'var(--teal)', onDone, startLabel }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  const done = left === 0;
  const ref = useRef();
  useEffect(() => {
    if (!running) return undefined;
    ref.current = setInterval(() => setLeft((l) => (l <= 1 ? 0 : l - 1)), 1000);
    return () => clearInterval(ref.current);
  }, [running]);
  useEffect(() => { if (done) { setRunning(false); onDone?.(); } }, [done]); // eslint-disable-line
  const R = 120, C = 2 * Math.PI * R, frac = left / seconds;
  return (
    <div className="timer">
      <div className="ring">
        <svg viewBox="0 0 260 260"><circle cx="130" cy="130" r={R} fill="none" stroke="#f0ebe4" strokeWidth="10" />
          <circle cx="130" cy="130" r={R} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - frac)} style={{ transition: 'stroke-dashoffset 1s linear' }} /></svg>
        <div>
          <div className="clock">{mmss(left)}</div>
          <div className="muted small mt8">{done ? 'Done' : running ? 'Keep going' : 'Ready'}</div>
        </div>
      </div>
      <div className="btn-row mt32" style={{ justifyContent: 'center' }}>
        {!done && <button className="btn" onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : left < seconds ? 'Resume' : startLabel}</button>}
        {!done && <button className="btn ghost" onClick={() => setLeft(0)}>Skip timer</button>}
        {done && <button className="btn ghost" onClick={() => { setLeft(seconds); }}>Restart timer</button>}
      </div>
    </div>
  );
}

function HrBox({ title, sub, value, onChange, hint, disabled }) {
  const n = Number(value);
  const bad = value !== '' && (n < 35 || n > 220);
  return (
    <div className="card">
      <h3 className="h3">{title}</h3>
      <label className="field mt12">{sub}
        <input className="input" inputMode="numeric" placeholder="e.g. 72" value={value} disabled={disabled}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 3))} />
      </label>
      {bad ? <p className="small mt8" style={{ color: 'var(--coral)' }}>That looks off. Enter beats per minute between 35 and 220.</p>
        : <p className="muted small mt12">{hint}</p>}
    </div>
  );
}
const hrOk = (v) => v !== '' && Number(v) >= 35 && Number(v) <= 220;

function PulseHelp() {
  return (
    <div className="card teal mt16">
      <h3 className="h3">No watch?</h3>
      <p className="small mt8">Put two fingers on the thumb side of your wrist. Count the beats for 15 seconds, then multiply by 4.</p>
    </div>
  );
}

// ---------- 3 & 6: rest ----------
function RestStep({ step, i, minutes }) {
  const { state, setMove } = useStore();
  const nav = useNavigate();
  const move = moveById(state.moves[i]);
  const [hr, setHr] = useState(state.m[i].rest === '' ? '' : String(state.m[i].rest));
  const [timerDone, setTimerDone] = useState(state.m[i].rest !== '');
  const next = () => { setMove(i, { rest: Number(hr) }); nav(STEPS[step + 1].path); };
  return (
    <Shell step={step} title={i === 0 ? 'Sit and rest for 5 minutes' : 'Rest for 10 minutes'}
      lede={i === 0 ? 'Sit comfortably and breathe normally. At the end, take your resting heart rate.' : 'Let your heart rate settle before move 2. At the end, take your resting heart rate again.'}>
      <div className="grid side">
        <div className="card" style={{ padding: 32 }}>
          <div className="eyebrow">Step {step + 1} of 9 · Before move {i + 1}: {move?.name}</div>
          <Timer seconds={minutes * 60} startLabel="Start resting" onDone={() => setTimerDone(true)} />
        </div>
        <div>
          <HrBox title="Your resting heart rate" sub="Beats per minute, after resting" value={hr} onChange={setHr} disabled={!timerDone}
            hint={timerDone ? 'Measure now, while still sitting.' : 'You can enter this when the timer ends.'} />
          <PulseHelp />
        </div>
      </div>
      <div className="btn-row mt32">
        <Link className="btn ghost" to={STEPS[step - 1].path}>Back</Link>
        <button className="btn" disabled={!hrOk(hr)} onClick={next}>Next: move {i + 1} · 2 min</button>
      </div>
    </Shell>
  );
}
export const TryRest1 = () => <RestStep step={2} i={0} minutes={5} />;
export const TryRest2 = () => <RestStep step={5} i={1} minutes={10} />;

// ---------- 4 & 7: move ----------
function MoveStep({ step, i }) {
  const { state, setMove } = useStore();
  const nav = useNavigate();
  const move = moveById(state.moves[i]);
  const [hr, setHr] = useState(state.m[i].after === '' ? '' : String(state.m[i].after));
  const [timerDone, setTimerDone] = useState(state.m[i].after !== '');
  const next = () => { setMove(i, { after: Number(hr) }); nav(STEPS[step + 1].path); };
  return (
    <Shell step={step} title={`Move ${i + 1}: ${move?.name}`} lede="Keep going for the full 2 minutes. Then measure your heart rate straight away.">
      <div className="grid side">
        <div className="card" style={{ padding: 32 }}>
          <div className="eyebrow">Step {step + 1} of 9 · {GROUP_SHORT[move?.group]} · Effort: {move?.effort}</div>
          <p className="mt12" style={{ fontSize: 18 }}>{move?.cue}</p>
          <Timer seconds={120} color="var(--coral)" startLabel="Start moving" onDone={() => setTimerDone(true)} />
        </div>
        <div>
          <HrBox title="Your heart rate right after the move" sub="Beats per minute" value={hr} onChange={setHr} disabled={!timerDone}
            hint={timerDone ? `Measure within 15 seconds of stopping. Resting before this move: ${state.m[i].rest} bpm.` : 'You can enter this when the 2 minutes are up.'} />
          <div className="card coral mt16">
            <h3 className="h3">Stop if you feel unwell</h3>
            <p className="small mt8">Dizziness, chest pain or unusual shortness of breath mean stop now. You can still finish the check with what you have.</p>
          </div>
        </div>
      </div>
      <div className="btn-row mt32">
        <Link className="btn ghost" to={STEPS[step - 1].path}>Back</Link>
        <button className="btn" disabled={!hrOk(hr)} onClick={next}>Next: how you feel</button>
      </div>
    </Shell>
  );
}
export const TryMove1 = () => <MoveStep step={3} i={0} />;
export const TryMove2 = () => <MoveStep step={6} i={1} />;

// ---------- 5 & 8: feelings ----------
function FeelStep({ step, i }) {
  const { state, setMove } = useStore();
  const nav = useNavigate();
  const move = moveById(state.moves[i]);
  const feel = state.m[i].feel;
  const n = answered(feel);
  const verb = { march: 'marching in place', jog: 'jogging in place', jacks: 'jumping jacks', knees: 'high knees', squats: 'bodyweight squats', pushups: 'wall push-ups', lunges: 'alternating lunges', yoga: 'sun salutations', dance: 'dancing' }[move?.id];
  const set = (id, v) => setMove(i, (x) => ({ feel: { ...x.feel, [id]: v } }));
  const nextPath = STEPS[step + 1].path;
  return (
    <Shell step={step} title={`How do you feel after ${verb}?`} lede="Rate each word. 1 = Not at all · 4 = Moderately · 7 = Very much so.">
      <div className="grid side">
        <div className="card">
          <div className="eyebrow" style={{ marginBottom: 16 }}>Step {step + 1} of 9 · Move {i + 1}: {move?.name}</div>
          {SEES_ITEMS.map((it) => <RateRow key={it.id} label={it.label} value={feel[it.id]} onChange={(v) => set(it.id, v)} />)}
        </div>
        <div style={{ position: 'sticky', top: 100 }}>
          <div className="card">
            <h3 className="h3">Your heart rate for this move</h3>
            <p className="mt12"><span className="serif" style={{ fontSize: 40, fontWeight: 600, color: 'var(--teal)' }}>{signed(state.m[i].after - state.m[i].rest)}</span> <span className="muted small">bpm rise</span></p>
            <p className="muted small">Resting {state.m[i].rest} → right after {state.m[i].after} bpm</p>
          </div>
          <div className="card teal mt16">
            <h3 className="h3">{n} of 12 answered</h3>
            <p className="small mt8">Tap a number on each row. You can change an answer any time.</p>
          </div>
        </div>
      </div>
      <div className="btn-row mt32">
        <Link className="btn ghost" to={STEPS[step - 1].path}>Back</Link>
        <button className="btn" disabled={n < 12} onClick={() => nav(nextPath)}>{i === 0 ? 'Next: rest 10 min' : 'Next: see your summary'}</button>
      </div>
      <p className="muted small mt32">Feelings questions use the <a className="link" href="https://doi.org/10.1123/jsep.16.2.163" target="_blank" rel="noreferrer">Subjective Exercise Experiences Scale (McAuley &amp; Courneya, 1994)</a>. Nothing you enter leaves this browser unless you choose to share it.</p>
    </Shell>
  );
}
export const TryFeel1 = () => <FeelStep step={4} i={0} />;
export const TryFeel2 = () => <FeelStep step={7} i={1} />;

// ---------- 9 ----------
export function TrySummary() {
  const { state, update, resetCheck } = useStore();
  const nav = useNavigate();
  useEffect(() => { if (reached(state) === 8 && !state.day1At) update({ day1At: new Date().toISOString() }); }, []); // eslint-disable-line
  if (reached(state) < 8) return <Shell step={8} />;
  const rs = [moveResult(state, 0), moveResult(state, 1)];
  return (
    <Shell step={8} title="Here’s what you logged today" lede="Tomorrow morning you’ll add how your body feels a day later.">
      <div className="grid g2" style={{ gap: 24 }}>
        {rs.map((r, i) => (
          <div key={i} className="card">
            <div className="eyebrow">Move {i + 1} · {r.groupLabel}</div>
            <h2 className="h2 mt8" style={{ fontSize: 38 }}>{r.move.name}</h2>
            <div className="grid g2 mt16" style={{ gap: 12 }}>
              <div className="tile teal"><div className="small">Heart rate rise</div><div className="num">{signed(r.rise)}</div><div className="muted small mt8">Resting {r.rest} → right after {r.after} bpm</div></div>
              <div className="tile coral"><div className="small">Fatigue (1–7)</div><div className="num">{fmt1(r.fatigue)}</div><div className="muted small mt8">Positive {fmt1(r.positive)} · Distress {fmt1(r.distress)}</div></div>
            </div>
          </div>
        ))}
      </div>
      <p className="muted small mt32">Scores are averages from 1 to 7. Heart rate rise is the number right after each move minus the resting number before it.</p>
      <div className="btn-row mt24">
        <button className="btn ghost" onClick={() => { resetCheck(); nav('/try'); }}>Start over</button>
        <Link className="btn" to="/result">See my result</Link>
      </div>
    </Shell>
  );
}
