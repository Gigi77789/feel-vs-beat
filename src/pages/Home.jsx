import { Link } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import { day1Complete, EXAMPLE, moveResult, interpretDay1, fmt1, signed } from '../lib/score.js';
import { SAMPLE_POSTS } from '../data/community.js';
import { findingStats } from '../data/findings.js';
import { PostCard, useToast } from '../components/ui.jsx';

export default function Home() {
  const { state } = useStore();
  const own = day1Complete(state);
  const s = own ? state : EXAMPLE;
  const a = moveResult(s, 0), b = moveResult(s, 1);
  const insight = interpretDay1(a, b);
  const stats = findingStats();
  const [toast, say] = useToast();
  const steps = [
    ['01', 'Pick two moves', 'Choose two at-home moves from our list. Every move lasts the same 2 minutes, so the only thing that changes is the move.'],
    ['02', 'Rest, move, log', 'Rest 5 minutes and note your resting heart rate. Do move one for 2 minutes and note your heart rate right away. Rest 10 minutes, then repeat with move two.'],
    ['03', 'Rate how you feel', 'After each move, rate 12 words like Great, Drained and Strong from 1 to 7. We turn them into three scores: Positive, Distress and Fatigue.'],
    ['04', 'Check in tomorrow', 'The next morning, rate soreness, energy, sleep and mood, and note your resting heart rate. Your result updates with day 2.'],
  ];
  return (
    <>
      <section style={{ padding: '96px 0 88px' }}>
        <div className="wrap grid fade-in" style={{ gridTemplateColumns: '1fr 460px', gap: 72, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">For everyday exercisers</div>
            <h1 className="h1 xl" style={{ fontSize: 56 }}>Learn how your body reacts to different exercise</h1>
            <p className="lede" style={{ fontSize: 19 }}>Pick two moves, like jogging in place and bodyweight squats. Log your heart rate and how you feel right after each, then again the next morning. See where your heartbeat and your feelings agree, and get a clear next step.</p>
            <div className="btn-row mt32"><Link className="btn" to="/try">Try it yourself</Link><Link className="btn ghost" to="/findings">See what we found</Link></div>
          </div>
          <div className="card" style={{ boxShadow: '0 12px 40px rgba(60,40,20,.08)', padding: 30 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="h3">{own ? 'Your result' : 'Your result, at a glance'}</h3>
              <span className="chip small">{own ? 'Yours' : 'Example'}</span>
            </div>
            <div className="grid g2 mt16" style={{ gap: 12 }}>
              {[a, b].map((r) => <div key={r.move.id + 'h'} className="tile teal"><div className="small">{r.move.name} · heart rate rise (bpm)</div><div className="num">{signed(r.rise)}</div></div>)}
              {[a, b].map((r) => <div key={r.move.id + 'f'} className="tile coral"><div className="small">{r.move.name} · fatigue</div><div className="num">{fmt1(r.fatigue)} / 7</div></div>)}
            </div>
            <p className="small mt16" style={{ lineHeight: 1.6 }}>{insight.headline}</p>
            {own && <p className="mt12"><Link className="link small" to="/result">See your full result</Link></p>}
          </div>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '88px 0' }}>
        <div className="wrap">
          <div className="eyebrow">How it works</div>
          <h2 className="h2 mt12" style={{ maxWidth: 720 }}>Four steps, about 30 minutes today and 2 minutes tomorrow</h2>
          <div className="grid g4 mt40">
            {steps.map(([n, t, d]) => (
              <div key={n} className="card" style={{ background: 'var(--bg)', borderColor: 'var(--bg)', minHeight: 268 }}>
                <div className="serif" style={{ color: 'var(--coral)', fontSize: 44, fontWeight: 600, lineHeight: 1 }}>{n}</div>
                <h3 className="h3 mt16">{t}</h3>
                <p className="muted small mt12">{d}</p>
              </div>
            ))}
          </div>
          <div className="card teal mt32" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 32, padding: '20px 24px' }}>
            <p>You’ll need a way to read your heart rate (a watch, chest strap or counting your pulse), room to move, and about 30 minutes. Only take part if you can safely do moderate exercise.</p>
            <Link className="btn" to="/try">Start the check</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '88px 0' }}>
        <div className="wrap grid g2" style={{ gap: 24 }}>
          <div className="card" style={{ padding: 36 }}>
            <div className="eyebrow">What we found</div>
            <h2 className="h2 mt12">We tried it with {stats.n} people first</h2>
            <p className="mt16">{stats.mismatch} of {stats.n} had a mismatch: the move that raised their heart rate more wasn’t the one that felt more tiring.</p>
            <Link className="btn ghost mt32" to="/findings">See what we found</Link>
          </div>
          <div className="card dark" style={{ padding: 36 }}>
            <div className="eyebrow light">Learn more</div>
            <h2 className="h2 mt12" style={{ color: '#fff' }}>Why does a move feel harder than your heart rate says?</h2>
            <p className="muted mt16">Short, trusted reads on heart rate zones, perceived effort, next-day soreness and HRV.</p>
            <Link className="btn light mt32" to="/learn">Read the articles</Link>
          </div>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '88px 0' }}>
        <div className="wrap">
          <div className="eyebrow">Community</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="mt12">
            <h2 className="h2">See how other people’s bodies reacted</h2>
            <Link className="btn ghost" to="/community">Browse community</Link>
          </div>
          <div className="grid g3 mt32">
            {SAMPLE_POSTS.slice(0, 3).map((p) => <PostCard key={p.id} post={p} onReport={() => say('Thanks. We’ll review this post.')} />)}
          </div>
        </div>
      </section>

      <section style={{ padding: '96px 0', textAlign: 'center' }}>
        <div className="wrap">
          <h2 className="h2">Ready to see how your body reacts?</h2>
          <p className="lede" style={{ margin: '14px auto 0' }}>Your result tells you what to do next: go easier, try again, or mix in something new.</p>
          <Link className="btn mt32" to="/try">Try it yourself</Link>
        </div>
      </section>
      {toast}
    </>
  );
}
