import { Link, useParams, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { useStore } from '../lib/store.jsx';
import { ARTICLES, articleBySlug } from '../data/articles.js';
import { SOURCES, SITE, TEAM } from '../data/site.js';
import { SourceCard } from '../components/ui.jsx';

const soft = { teal: ['var(--teal-soft)', 'var(--teal)'], coral: ['var(--coral-soft)', 'var(--coral)'], ochre: ['var(--ochre-soft)', 'var(--ochre)'] };

// ---------------- Learn ----------------
export function Learn() {
  const intro = [
    ['Your beat', 'teal', 'Heart rate shows how hard your heart and lungs are working. Cardio moves like jogging or high knees push it up the most.'],
    ['Your feel', 'coral', 'How tiring or good a move feels also reflects your muscles, your mood and how new the move is. Strength moves can feel hard with a smaller heart rate rise.'],
    ['The next day', '', 'Soreness from an unfamiliar move often shows up 12 to 24 hours later. It tells you which muscles did the work and how much recovery they need.'],
  ];
  const groups = [['Heart rate', ['aha', 'harvardHr']], ['How hard it feels', ['cdc', 'sees']], ['Next-day soreness and recovery', ['doms', 'hrv']]];
  return (
    <div className="page"><div className="wrap fade-in">
      <div className="eyebrow">Learn more</div>
      <h1 className="h1 xl" style={{ maxWidth: 800 }}>Why your feel and your beat can disagree</h1>
      <p className="lede" style={{ maxWidth: 780 }}>Short, trusted reads that explain what your numbers mean, so you can decide what to do next.</p>
      <div className="grid g3 mt40">
        {intro.map(([t, c, d]) => (
          <div key={t} className={`card ${c}`} style={{ minHeight: 228 }}>
            <h2 className="h2">{t}</h2><p className="mt12">{d}</p>
          </div>
        ))}
      </div>

      <h2 className="h2 mt64">Read from Feel vs. Beat</h2>
      <p className="muted mt8">Short reads from our team that turn your result into a next step.</p>
      <div className="grid g3 mt24">
        {ARTICLES.map((a) => {
          const [bg, fg] = soft[a.color];
          return (
            <Link key={a.slug} to={`/learn/${a.slug}`} className="card" style={{ padding: 0, overflow: 'hidden', textDecoration: 'none', display: 'flex', flexDirection: 'column' }}>
              <div style={{ background: bg, height: 150, display: 'flex', alignItems: 'flex-end', padding: '0 24px 18px' }}>
                <span className="serif" style={{ color: fg, fontSize: 44, fontWeight: 600 }}>{a.badge}</span>
              </div>
              <div style={{ padding: '20px 24px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div className="eyebrow" style={{ color: fg, fontSize: 12 }}>{a.tag}</div>
                <h3 className="h3 mt8" style={{ fontSize: 20 }}>{a.title}</h3>
                <p className="muted small mt8">{a.dek}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 18 }} className="small">
                  <span className="muted">{a.mins} min read</span><span className="link-plain">Read →</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <h2 className="h2 mt64">Trusted sources</h2>
      <p className="muted mt8">Outside articles from health organizations and research. These open in a new tab.</p>
      {groups.map(([g, keys]) => (
        <section key={g} className="mt32">
          <h3 className="h3">{g}</h3>
          <div className="grid g2 mt16">{keys.map((k) => <SourceCard key={k} s={SOURCES[k]} />)}</div>
        </section>
      ))}
      <p className="muted small mt32">We’re not affiliated with these organizations. These articles are general information, not medical advice.</p>
      <div className="btn-row mt24"><Link className="btn" to="/try">Try it yourself</Link><Link className="btn ghost" to="/future">See what’s next</Link></div>
    </div></div>
  );
}

export function Article() {
  const { slug } = useParams();
  const a = articleBySlug(slug);
  if (!a) return <Navigate to="/learn" replace />;
  const [bg, fg] = soft[a.color];
  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <div className="page"><div className="wrap fade-in">
      <Link to="/learn" className="link-plain small">← All articles</Link>
      <div className="grid mt24" style={{ gridTemplateColumns: '1fr 300px', gap: 64, alignItems: 'start' }}>
        <article className="article">
          <div className="eyebrow" style={{ color: fg }}>{a.tag} · {a.mins} min read</div>
          <h1 className="h1" style={{ fontSize: 46 }}>{a.title}</h1>
          <p className="lede">{a.dek}</p>
          {a.body.map((b, i) => (typeof b === 'string' ? <p key={i}>{b}</p>
            : b.h ? <h2 key={i}>{b.h}</h2>
              : <ul key={i}>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>))}
          <div className="card mt48" style={{ background: 'var(--teal-soft)', borderColor: 'var(--teal-soft)' }}>
            <h3 className="h3">See it in your own body</h3>
            <p className="mt8">The 30-minute check compares two moves on heart rate and 12 feelings, then checks in the next morning.</p>
            <Link className="btn mt16" to="/try">Try it yourself</Link>
          </div>
          <p className="muted small mt24">General information, not medical advice.</p>
        </article>
        <aside style={{ position: 'sticky', top: 100 }}>
          <div style={{ background: bg, borderRadius: 'var(--radius)', height: 180, display: 'grid', placeItems: 'center' }}>
            <span className="serif" style={{ color: fg, fontSize: 64, fontWeight: 600 }}>{a.badge}</span>
          </div>
          <p className="eyebrow mt32">More reads</p>
          {others.map((o) => <Link key={o.slug} to={`/learn/${o.slug}`} style={{ display: 'block', textDecoration: 'none', padding: '14px 0', borderBottom: '1px solid var(--line)' }}><b style={{ fontWeight: 500 }}>{o.title}</b><div className="muted tiny mt8" style={{ marginTop: 2 }}>{o.mins} min read</div></Link>)}
        </aside>
      </div>
    </div></div>
  );
}

// ---------------- What's next ----------------
export function Future() {
  const measure = [['Heart rate', 'teal'], ['12 feelings', 'teal'], ['Next-day soreness', 'teal'], ['Workout length', 'coral'], ['Heart rate curve', 'coral'], ['HRV', 'ochre'], ['Sleep', 'ochre'], ['Resting HR trend', 'ochre']];
  const dot = { teal: 'var(--teal)', coral: 'var(--coral)', ochre: 'var(--ochre)' };
  const softBg = { teal: 'var(--teal-soft)', coral: 'var(--coral-soft)', ochre: 'var(--ochre-soft)' };
  const stages = [
    ['Now · in this prototype', 'teal', [
      ['The at-home check', 'Compare two 2-minute moves on heart rate and 12 feelings.', 'See which kinds of exercise your heart feels most, and which your muscles feel most.'],
      ['Next-day check-in', 'Soreness, energy, sleep, mood and morning heart rate, 24 hours later.', 'Know whether to rest, repeat or switch moves tomorrow.'],
    ]],
    ['Next', 'coral', [
      ['Personalized exercise analysis', 'Your results across many checks, explained in plain language: which moves give you the most cardio for the least strain, and which ones you’re still adapting to.', 'Get a short plan built from your own data, not averages.'],
      ['Wearable sync', 'Import heart rate automatically from Apple Watch, Fitbit, Garmin or Polar instead of typing it in.', 'More accurate numbers, less effort, and the full heart rate curve instead of one reading.'],
      ['Log any workout', 'Add longer and real-world workouts like runs, swims, rides and classes, with their length and setting.', 'Compare the exercise you actually do, fairly, by accounting for duration.'],
    ]],
    ['Later', 'ochre', [
      ['Heart rate variability (HRV)', 'The small changes in time between heartbeats, measured each morning by a watch or strap.', 'A daily signal of how recovered you are, so you know when to push and when to ease off.'],
      ['Recovery and sleep', 'Track sleep and morning resting heart rate alongside your workouts.', 'Spot when your body needs a rest day before soreness or tiredness tells you.'],
      ['Progress over time', 'A history of how your heart rate, feelings and soreness change for the same move over weeks.', 'See your body adapt: the same squats that left you sore in week 1 feeling easy by week 4.'],
      ['Next-step suggestions', 'Clear actions after every check, like “go easier tomorrow,” “try this move again in 3 days” or “mix in something low impact.”', 'Turn your result into a decision, not just a number.'],
    ]],
  ];
  const table = [
    ['Heart rate variability (HRV)', 'How recovered your nervous system is', 'Morning reading from a watch or chest strap'],
    ['Heart rate recovery', 'How fast your heart rate drops 1 minute after a move, a sign of fitness', 'Wearable sync during the check'],
    ['Resting heart rate trend', 'Whether you’re recovering well or carrying fatigue across days', 'Daily morning reading'],
    ['Sleep', 'How rest affects how hard moves feel', 'Sleep tracker or a quick morning rating'],
  ];
  return (
    <div className="page"><div className="wrap fade-in">
      <div className="eyebrow">What’s next</div>
      <h1 className="h1 xl">Where Feel vs. Beat is going</h1>
      <p className="lede">Today’s check compares two short moves. Next, we want to help you understand your body over time and tell you exactly what to do next.</p>

      <div className="card mt40" style={{ padding: 40 }}>
        <div className="eyebrow">How it fits together</div>
        <h2 className="h2 mt8">More signals in, clearer next steps out</h2>
        <div className="grid g3 mt32" style={{ gap: 8 }}>
          {[['Now', 'teal', 'In this prototype: heart rate, 12 feelings, next-day check-in'], ['Next', 'coral', 'Wearable sync, any workout, personalized analysis'], ['Later', 'ochre', 'HRV, sleep and recovery, progress over time, suggestions']].map(([t, c, d]) => (
            <div key={t}><div style={{ height: 6, borderRadius: 3, background: dot[c] }} /><p className="mt12" style={{ color: dot[c], fontWeight: 500 }}>● {t}</p><p className="muted small mt8" style={{ marginTop: 4 }}>{d}</p></div>
          ))}
        </div>
        <div className="mt40" style={{ display: 'grid', gridTemplateColumns: '1fr auto 230px auto 1fr', gap: 24, alignItems: 'center' }}>
          <div>
            <p style={{ fontWeight: 500 }}>What we measure</p>
            <div className="grid g2 mt12" style={{ gap: 8 }}>{measure.map(([m, c]) => <span key={m} className="chip small" style={{ background: softBg[c] }}><span style={{ color: dot[c] }}>●</span> {m}</span>)}</div>
          </div>
          <span style={{ fontSize: 28, color: 'var(--muted)' }}>⟶</span>
          <div style={{ width: 230, height: 230, borderRadius: '50%', background: 'var(--ink)', color: '#fff', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 28 }}>
            <div><h3 className="h3">Personalized analysis</h3><p className="small mt8" style={{ color: '#cfc8bf' }}>Compares how each move felt with what your body did, across weeks</p></div>
          </div>
          <span style={{ fontSize: 28, color: 'var(--muted)' }}>⟶</span>
          <div>
            <p style={{ fontWeight: 500 }}>What you get</p>
            {['Go easier tomorrow', 'Repeat this move in 3 days', 'Mix in something low impact', 'Ready to push a little harder'].map((x) => <div key={x} className="tile mt12" style={{ background: 'var(--bg)', padding: '12px 14px' }}><span style={{ color: 'var(--teal)' }}>✓</span>&nbsp; {x}</div>)}
          </div>
        </div>
      </div>

      <h2 className="h2 mt64">Stage by stage</h2>
      <div className="grid g3 mt24" style={{ alignItems: 'start' }}>
        {stages.map(([label, c, items]) => (
          <div key={label}>
            <span className="chip" style={{ background: dot[c], color: '#fff', fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', fontSize: 12 }}>● {label}</span>
            {items.map(([t, d, h]) => (
              <div key={t} className="card mt16" style={{ background: softBg[c], borderColor: dot[c], borderTopWidth: 3, padding: 22 }}>
                <h3 className="h3">{t}</h3>
                <p className="small mt8">{d}</p>
                <div className="tile mt12" style={{ background: '#fff', padding: '12px 14px' }}><b style={{ color: dot[c], fontWeight: 500 }}>How it helps you</b><p className="muted small" style={{ marginTop: 2 }}>{h}</p></div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="card mt48">
        <table className="table">
          <thead><tr><th className="eyebrow">Measurement</th><th className="eyebrow">What it tells you</th><th className="eyebrow">How we’d get it</th></tr></thead>
          <tbody>{table.map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="small">{r[1]}</td><td className="small">{r[2]}</td></tr>)}</tbody>
        </table>
      </div>

      <div className="card dark mt32" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 36 }}>
        <div><h2 className="h2" style={{ color: '#fff' }}>Start with today’s check</h2><p className="muted mt8">Everything above builds on the same idea: compare how a move feels with what your body did.</p></div>
        <div className="btn-row"><Link className="btn light" to="/learn/hrv-explained">Read about HRV</Link><Link className="btn light" to="/try">Try it yourself</Link></div>
      </div>
    </div></div>
  );
}

// ---------------- Privacy ----------------
export function Privacy() {
  const { state, update } = useStore();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState(null);
  const del = () => {
    const c = code.trim().toUpperCase();
    const hit = state.posts.find((p) => p.code === c);
    if (hit) {
      update((s) => ({ ...s, posts: s.posts.filter((p) => p.code !== c) }));
      setMsg(['ok', 'Your post has been deleted.']); setCode('');
    } else setMsg(['bad', 'We couldn’t find a post with that code. Check it and try again.']);
  };
  const clearAll = () => {
    update((s) => ({ ...s, consent: false, moves: [], m: [{ rest: '', after: '', feel: {} }, { rest: '', after: '', feel: {} }], day1At: null, day2: { ratings: {}, areas: [], cause: '', morningHR: '' }, day2At: null }));
    setMsg(['ok', 'Your check data has been cleared from this browser.']);
  };
  return (
    <div className="page"><div className="wrap fade-in">
      <div className="eyebrow">Privacy</div>
      <h1 className="h1 xl" style={{ maxWidth: 800 }}>Your heart data is personal. We treat it that way.</h1>
      <p className="lede">Heart rate, soreness and how you feel are health-related information. Here’s exactly what we keep, what we don’t, and the choices you have.</p>
      <div className="grid g2 mt40" style={{ gap: 24 }}>
        <div className="card">
          <h3 className="h3">What we keep</h3>
          {['Study participants: heart rate readings and questionnaire answers, stored under an ID, never your name', 'Community posts: only the numbers and note you choose to post'].map((t) => <div key={t} className="mini mt16"><span className="mark yes">✓</span><span>{t}</span></div>)}
        </div>
        <div className="card">
          <h3 className="h3">What we don’t keep</h3>
          {['Anything you enter in Try it yourself or the next-day check-in. It stays in your own browser unless you choose to share it', 'Names, emails or accounts for community posts'].map((t) => <div key={t} className="mini mt16"><span className="mark no">✕</span><span>{t}</span></div>)}
        </div>
        <div className="card dark">
          <h3 className="h3">Not medical advice</h3>
          <p className="muted mt12">Feel vs. Beat is a class prototype. It can’t diagnose anything, detect heart problems or tell you how hard you should exercise. If something feels wrong, stop and talk to a doctor.</p>
        </div>
        <div className="card">
          <h3 className="h3">Delete a community post</h3>
          <p className="muted small mt8">Enter the delete code you got after posting.</p>
          <label className="field mt16">Delete code<input className="input" placeholder="FVB-____-__" value={code} onChange={(e) => { setCode(e.target.value); setMsg(null); }} /></label>
          <button className="btn mt16" disabled={!code.trim()} onClick={del}>Delete my post</button>
          {msg && <p className="small mt12" style={{ color: msg[0] === 'ok' ? 'var(--teal)' : 'var(--coral)' }}>{msg[1]}</p>}
        </div>
      </div>
      <div className="card mt24">
        <h3 className="h3">Your choices</h3>
        <ul className="mt12" style={{ paddingLeft: 20, lineHeight: 2 }}>
          <li>Stop at any point, for any reason.</li>
          <li>Taking part doesn’t mean you have to post.</li>
          <li>Clear everything you entered in the check from this browser: <button className="link" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer' }} onClick={clearAll}>clear my check data</button>.</li>
          <li>Study participants can ask to have their data removed{SITE.teamEmail ? <>: <a className="link" href={`mailto:${SITE.teamEmail}`}>{SITE.teamEmail}</a></> : ' by contacting any member of the team'}.</li>
          <li>This is a class project in the Biometrics of Design course at Northeastern University, not a formal research study.</li>
        </ul>
      </div>
    </div></div>
  );
}

// ---------------- Team ----------------
export function Team() {
  const initials = (r) => r.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join('');
  const colors = [['var(--teal-soft)', 'var(--teal)'], ['var(--coral-soft)', 'var(--coral)'], ['var(--ochre-soft)', 'var(--ochre)']];
  return (
    <div className="page"><div className="wrap fade-in">
      <div className="eyebrow">Team</div>
      <h1 className="h1 xl">Who made Feel vs. Beat</h1>
      <p className="lede">We’re a three-person team in the Biometrics of Design course at Northeastern University.</p>
      <div className="grid g3 mt40">
        {TEAM.map((m, i) => (
          <div key={i} className="card">
            <div style={{ background: colors[i][0], height: 200, borderRadius: 14, display: 'grid', placeItems: 'center' }}>
              <span className="serif" style={{ color: colors[i][1], fontSize: 56, fontWeight: 600 }}>{m.photo ? <img src={m.photo} alt="" /> : initials(m.role)}</span>
            </div>
            <h3 className="h3 mt16">{m.name}</h3>
            <p style={{ color: 'var(--teal)', fontWeight: 500 }} className="mt8">{m.role}</p>
            <p className="muted small mt8">{m.bio}</p>
            {m.link && <p className="mt12"><a className="link" href={m.link} target="_blank" rel="noreferrer">LinkedIn / portfolio</a></p>}
          </div>
        ))}
      </div>
      <div className="card teal mt32">
        <h3 className="h3">Thank you</h3>
        <p className="mt8">To our 10 participants, who gave up an afternoon and a sore morning, and to {SITE.instructor} for feedback throughout.</p>
      </div>
    </div></div>
  );
}
