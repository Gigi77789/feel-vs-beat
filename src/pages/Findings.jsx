import { Link } from 'react-router-dom';
import { PARTICIPANTS, QUOTES, findingStats, ILLUSTRATIVE } from '../data/findings.js';
import { moveById } from '../data/moves.js';

// Slope chart: each participant is one line joining (HR rise, Fatigue) for move 1 and move 2.
function Chart() {
  const W = 500, H = 320, P = { l: 44, r: 16, t: 16, b: 40 };
  const x = (v) => P.l + ((v - 10) / 80) * (W - P.l - P.r);
  const y = (v) => H - P.b - ((v - 1) / 6) * (H - P.t - P.b);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Heart rate rise against fatigue for each participant">
      {[1, 2, 3, 4, 5, 6, 7].map((v) => <g key={v}><line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} stroke="#efe9e1" /><text x={P.l - 12} y={y(v) + 4} fontSize="12" textAnchor="end" fill="#6b6560">{v}</text></g>)}
      {[10, 30, 50, 70, 90].map((v) => <text key={v} x={x(v)} y={H - P.b + 20} fontSize="12" textAnchor="middle" fill="#6b6560">+{v}</text>)}
      <text x={(W + P.l) / 2} y={H - 4} fontSize="12" textAnchor="middle" fill="#6b6560">Heart rate rise (bpm)</text>
      <text x={12} y={H / 2 - 10} fontSize="12" textAnchor="middle" fill="#6b6560" transform={`rotate(-90 12 ${H / 2 - 10})`}>Fatigue (1–7)</text>
      {PARTICIPANTS.map((p) => (
        <g key={p.id}>
          <title>{`${p.id}: ${moveById(p.m1).name} +${p.hr[0]} / ${p.fat[0]} → ${moveById(p.m2).name} +${p.hr[1]} / ${p.fat[1]}`}</title>
          <line x1={x(p.hr[0])} y1={y(p.fat[0])} x2={x(p.hr[1])} y2={y(p.fat[1])} stroke="#cfc6bb" strokeWidth="1.5" />
          <circle cx={x(p.hr[0])} cy={y(p.fat[0])} r="6" fill="var(--teal)" />
          <circle cx={x(p.hr[1])} cy={y(p.fat[1])} r="6" fill="var(--coral)" />
        </g>
      ))}
    </svg>
  );
}

export default function Findings() {
  const s = findingStats();
  const cards = [
    [s.cardioBigger, 'had a bigger heart rate rise after the cardio move than the strength or low-impact move'],
    [s.mismatch, 'had a mismatch: the move with the bigger heart rate rise wasn’t the one that felt more tiring'],
    [s.sore, 'felt sore the next morning, every time from the strength move rather than the cardio one'],
  ];
  const timeline = [['Rest 5 min', 'resting heart rate'], ['Move 1 · 2 min', 'heart rate right after', 1], ['12 feelings', '1–7 each'], ['Rest 10 min', 'recover'], ['Move 2 · 2 min', 'heart rate right after', 1], ['12 feelings', '1–7 each'], ['Next morning', 'soreness, energy, sleep']];
  return (
    <div className="page"><div className="wrap fade-in">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <span className="eyebrow">What we found</span>
        {ILLUSTRATIVE && <span className="chip outline">Illustrative numbers</span>}
      </div>
      <h1 className="h1 xl">What happened when {s.n} people tried it</h1>
      <p className="lede">Each person did two different 2-minute moves and told us how they felt right after each. These results describe this group of {s.n}. They show patterns, not proof for everyone.</p>

      <div className="grid g3 mt40">
        {cards.map(([n, t]) => (
          <div key={t} className="card">
            <div className="serif" style={{ color: 'var(--coral)', fontSize: 44, fontWeight: 600, lineHeight: 1.1 }}>{n} of {s.n}</div>
            <p className="mt12">{t}</p>
          </div>
        ))}
      </div>

      <div className="card mt32">
        <h3 className="h3">How each session went</h3>
        <div className="grid mt16" style={{ gridTemplateColumns: 'repeat(7, 1fr)', gap: 10 }}>
          {timeline.map(([t, d, hl], i) => <div key={i} className={`tile ${hl ? 'teal' : ''}`} style={{ background: hl ? undefined : '#f7f3ee' }}><b style={{ fontWeight: 500 }}>{t}</b><div className="muted small mt8" style={{ marginTop: 4 }}>{d}</div></div>)}
        </div>
        <p className="muted small mt16">Moves came from the same list as the at-home check (cardio, strength, low impact). The 12 feelings come from the Subjective Exercise Experiences Scale and are averaged into three scores: Positive, Distress and Fatigue.</p>
      </div>

      <div className="grid mt32" style={{ gridTemplateColumns: '1.2fr 1fr', gap: 24 }}>
        <div className="card">
          <h3 className="h3">Heart rate rise vs. Fatigue, move 1 and move 2</h3>
          <div className="legend mt8"><span><i style={{ background: 'var(--teal)' }} />Move 1 (cardio)</span><span><i style={{ background: 'var(--coral)' }} />Move 2 (strength or low impact)</span></div>
          <p className="muted small mt8">One line per person. Lines that slope up to the left are mismatches: less heart rate, more fatigue.</p>
          <div className="mt16"><Chart /></div>
        </div>
        <div className="card">
          <h3 className="h3">What participants said</h3>
          {QUOTES.map((q) => (
            <figure key={q.id} style={{ margin: '24px 0 0' }}>
              <blockquote className="serif" style={{ margin: 0, fontSize: 21, lineHeight: 1.35, fontWeight: 500 }}>“{q.text}”</blockquote>
              <figcaption className="muted small mt8">{q.id}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="card mt32">
        <h3 className="h3">Honest limits</h3>
        <p className="mt12">Only {s.n} people, so we can describe patterns but not prove them. Everyone did move 1 first, so tiredness or order could explain some differences. People chose different moves, so we can’t rank one move against another.</p>
      </div>

      <p className="muted small mt32">Feelings questions: McAuley, E., &amp; Courneya, K. S. (1994). The Subjective Exercise Experiences Scale (SEES). Journal of Sport and Exercise Psychology, 16(2), 163–177. <a className="link" href="https://doi.org/10.1123/jsep.16.2.163" target="_blank" rel="noreferrer">doi.org/10.1123/jsep.16.2.163</a></p>
      <div className="btn-row mt32"><Link className="btn" to="/try">Try it yourself</Link><Link className="btn ghost" to="/learn">Learn why this happens</Link></div>
    </div></div>
  );
}
