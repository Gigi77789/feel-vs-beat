import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import { day1Complete, day2Complete, EXAMPLE, moveResult, interpretDay1, nextStepsDay1, day2Summary, fmt1, signed } from '../lib/score.js';
import { DAY2_ITEMS, AREAS } from '../data/sees.js';
import { RateRow, SourceCard } from '../components/ui.jsx';
import { SOURCES } from '../data/site.js';

// Use the visitor's own data when complete, otherwise the example.
export function useResultData(needDay2 = false) {
  const { state } = useStore();
  const own = needDay2 ? day2Complete(state) : day1Complete(state);
  const s = own ? state : EXAMPLE;
  return { s, own, a: moveResult(s, 0), b: moveResult(s, 1) };
}

function ExampleNotice({ own, what = 'your result' }) {
  if (own) return null;
  return (
    <div className="notice mt24" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span>This is an example. Finish the check to see {what} here.</span>
      <Link className="btn sm" to="/try">Start the check</Link>
    </div>
  );
}

function StepCard({ c }) {
  const color = c.tagColor || 'coral';
  return (
    <div className="card" style={{ padding: 24 }}>
      <div className={`eyebrow ${color}`}>{c.tag}</div>
      <h3 className="h3 mt8">{c.title}</h3>
      <p className="small mt8">{c.text}</p>
      {c.link && (c.link.to
        ? <p className="mt12"><Link className="link" to={c.link.to}>{c.link.label}</Link></p>
        : <p className="mt12"><a className="link" href={c.link.href} target="_blank" rel="noreferrer">{c.link.label}</a></p>)}
    </div>
  );
}

export function Result() {
  const { own, a, b } = useResultData();
  const insight = interpretDay1(a, b);
  const steps = nextStepsDay1(a, b);
  const bars = [['Positive', 'positive'], ['Distress', 'distress'], ['Fatigue', 'fatigue']];
  return (
    <div className="page"><div className="wrap fade-in">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <span className="eyebrow">Your result · Day 1</span>
        {!own && <span className="chip outline">Example result</span>}
      </div>
      <h1 className="h1 xl">Your feel vs. your beat</h1>
      <p className="lede">Here’s how your heart and your feelings reacted to each move today.</p>
      <ExampleNotice own={own} />

      <div className="grid g2 mt32" style={{ gap: 24 }}>
        {[a, b].map((r, i) => (
          <div key={i} className="card">
            <div className="eyebrow">Move {i + 1} · {r.groupLabel}</div>
            <h2 className="h2 mt8" style={{ fontSize: 36 }}>{r.move.name}</h2>
            <p className="mt8"><span className="serif" style={{ fontSize: 40, fontWeight: 600, color: 'var(--teal)' }}>{signed(r.rise)}</span> <span className="muted small">bpm heart rate rise</span></p>
            <p className="muted small">Resting {r.rest} → right after {r.after} bpm</p>
          </div>
        ))}
      </div>

      <div className="grid mt32" style={{ gridTemplateColumns: '1fr 440px', gap: 24 }}>
        <div className="card">
          <h3 className="h3">How you felt right after (1–7)</h3>
          <div className="legend mt12"><span><i style={{ background: 'var(--teal)' }} />{a.move.name}</span><span><i style={{ background: 'var(--coral)' }} />{b.move.name}</span></div>
          {bars.map(([label, k]) => (
            <div key={k} className="mt24">
              <div style={{ fontWeight: 500 }}>{label}</div>
              {[[a, 'var(--teal)'], [b, 'var(--coral)']].map(([r, c], j) => (
                <div key={j} className="bar-row"><div className="bar"><i style={{ width: `${((r[k] - 1) / 6) * 100}%`, minWidth: 12, background: c }} /></div><span>{fmt1(r[k])}</span></div>
              ))}
            </div>
          ))}
        </div>
        <div className="card dark">
          <div className="eyebrow light">What this means</div>
          <h3 className="h3 mt12" style={{ fontSize: 22 }}>{insight.headline}</h3>
          <p className="muted mt16" style={{ lineHeight: 1.65 }}>{insight.body}</p>
        </div>
      </div>

      <h2 className="h2 mt48">What you can do next</h2>
      <div className="grid g3 mt24">{steps.map((c, i) => <StepCard key={i} c={c} />)}</div>

      <h3 className="h3 mt48">Learn more about your numbers</h3>
      <div className="grid g2 mt16"><SourceCard s={SOURCES.cdc} /><SourceCard s={SOURCES.aha} /></div>

      <div className="btn-row mt32">
        <Link className="btn" to="/next-day">Next-day check-in</Link>
        <Link className="btn ghost" to="/share">Share this result</Link>
        <Link className="btn ghost" to="/community">Compare with community</Link>
        <Link className="btn ghost" to="/try">Start over</Link>
      </div>
      <p className="muted small mt24">Not medical advice. Heart rate and feelings vary from day to day.</p>
    </div></div>
  );
}

export function NextDay() {
  const { state, update } = useStore();
  const nav = useNavigate();
  const ready = day1Complete(state);
  const d = state.day2;
  const set = (patch) => update((s) => ({ ...s, day2: { ...s.day2, ...patch } }));
  const names = ready ? state.moves : EXAMPLE.moves;
  const r0 = moveResult(ready ? state : EXAMPLE, 0), r1 = moveResult(ready ? state : EXAMPLE, 1);
  const toggleArea = (x) => {
    if (x === 'Nowhere') return set({ areas: d.areas.includes('Nowhere') ? [] : ['Nowhere'] });
    const rest = d.areas.filter((y) => y !== 'Nowhere');
    set({ areas: rest.includes(x) ? rest.filter((y) => y !== x) : [...rest, x] });
  };
  const allRated = DAY2_ITEMS.every((i) => d.ratings[i.id]);
  const hours = state.day1At ? (Date.now() - new Date(state.day1At)) / 36e5 : null;
  return (
    <div className="page"><div className="wrap fade-in">
      <div className="eyebrow">Next-day check-in · Day 2</div>
      <h1 className="h1 xl">How does your body feel this morning?</h1>
      <p className="lede">Do this about 24 hours after your check, before you exercise again. It takes 2 minutes.</p>
      {!ready && <div className="notice mt24" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>You haven’t done day 1 yet. Do the check first, then come back tomorrow morning.</span><Link className="btn sm" to="/try">Start the check</Link></div>}
      {ready && hours != null && hours < 12 && <div className="notice mt24">You finished day 1 {hours < 1 ? 'less than an hour' : `about ${Math.round(hours)} hour${Math.round(hours) === 1 ? '' : 's'}`} ago. Soreness usually shows up 12 to 24 hours later, so tomorrow morning gives the most useful answer.</div>}

      <div className="grid side mt32" style={{ opacity: ready ? 1 : 0.55, pointerEvents: ready ? 'auto' : 'none' }}>
        <div className="card">
          <div className="eyebrow" style={{ marginBottom: 16 }}>Rate each one. 1 = not at all · 7 = very much</div>
          {DAY2_ITEMS.map((it) => <RateRow key={it.id} label={it.label} value={d.ratings[it.id]} onChange={(v) => update((s) => ({ ...s, day2: { ...s.day2, ratings: { ...s.day2.ratings, [it.id]: v } } }))} />)}
          <p className="mt24" style={{ fontWeight: 500 }}>Where do you feel it?</p>
          <div className="chip-row mt12">{AREAS.map((x) => <button key={x} type="button" className={`pill-btn ${d.areas.includes(x) ? 'on' : ''}`} onClick={() => toggleArea(x)}>{x}</button>)}</div>
          <p className="mt24" style={{ fontWeight: 500 }}>Which move do you think caused it?</p>
          <div className="chip-row mt12">
            {[['m1', r0.move.name], ['m2', r1.move.name], ['both', 'Both'], ['notsure', 'Not sure']].map(([k, l]) => (
              <button key={k} type="button" className={`pill-btn ${d.cause === k ? 'on' : ''}`} onClick={() => set({ cause: d.cause === k ? '' : k })}>{l}</button>
            ))}
          </div>
        </div>
        <div>
          <div className="card">
            <h3 className="h3">Morning resting heart rate</h3>
            <label className="field mt12">Beats per minute, before getting up
              <input className="input" inputMode="numeric" placeholder="e.g. 66" value={d.morningHR} onChange={(e) => set({ morningHR: e.target.value.replace(/\D/g, '').slice(0, 3) })} />
            </label>
            <p className="muted small mt12">Optional. A morning reading much higher than usual can be a sign you need more recovery.</p>
          </div>
          <div className="card teal mt16">
            <h3 className="h3">Why check the next day?</h3>
            <p className="small mt8">Soreness from a new or unfamiliar move usually starts 12 to 24 hours later, so how you feel right after only tells half the story.</p>
            <p className="mt12"><Link className="link" to="/learn/sore-next-day">Read about next-day soreness</Link></p>
          </div>
        </div>
      </div>
      <div className="btn-row mt32">
        <Link className="btn ghost" to="/result">Back to day 1 result</Link>
        <button className="btn" disabled={!ready || !allRated} onClick={() => { update({ day2At: new Date().toISOString() }); nav('/next-day/result'); }}>See my day 2 result</button>
      </div>
      {names && null}
    </div></div>
  );
}

export function NextDayResult() {
  const { s, own, a, b } = useResultData(true);
  const sum = day2Summary(s, a, b);
  return (
    <div className="page"><div className="wrap fade-in">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <span className="eyebrow">Your result · Day 1 + Day 2</span>
        {!own && <span className="chip outline">Example result</span>}
      </div>
      <h1 className="h1 xl">What your body told you over two days</h1>
      <p className="lede">Putting it together: right after each move, and the next morning.</p>
      <ExampleNotice own={own} what="your two-day result" />

      <div className="card mt32">
        <table className="table">
          <thead><tr><th style={{ width: '25%' }} /><th className="eyebrow" style={{ width: '37%' }}>{a.move.name}</th><th className="eyebrow coral">{b.move.name}</th></tr></thead>
          <tbody>{sum.rows.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
        </table>
      </div>

      <div className="grid mt32" style={{ gridTemplateColumns: '1fr 360px', gap: 24 }}>
        <div className="card dark" style={{ padding: 28 }}>
          <div className="eyebrow light">Your takeaway</div>
          <h2 className="h2 mt12" style={{ color: '#fff', fontSize: 34 }}>{sum.takeaway}</h2>
          <p className="muted mt16">{sum.recoveryLine}</p>
        </div>
        <div className="card">
          <h3 className="h3">Recovery check</h3>
          <p className="mt8" style={{ fontWeight: 500 }}>{sum.recovery.line}</p>
          <p className="muted small mt8">{sum.recovery.text}</p>
        </div>
      </div>

      <h2 className="h2 mt48">Your next steps</h2>
      <div className="grid g4 mt24">{sum.steps.map((c, i) => <StepCard key={i} c={c} />)}</div>

      <h3 className="h3 mt48">Learn more</h3>
      <div className="grid g2 mt16"><SourceCard s={SOURCES.doms} /><SourceCard s={SOURCES.harvardHr} /></div>

      <div className="btn-row mt32">
        <Link className="btn" to="/share">Share this result</Link>
        <Link className="btn ghost" to="/try/moves">Run another check</Link>
        <Link className="btn ghost" to="/community">Compare with community</Link>
      </div>
      <p className="muted small mt24">Not medical advice. This prototype can’t diagnose anything.</p>
    </div></div>
  );
}
