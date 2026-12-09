import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { useStore } from '../lib/store.jsx';
import { MOVES, moveById } from '../data/moves.js';
import { SAMPLE_POSTS, FILTERS } from '../data/community.js';
import { PostCard, useToast } from '../components/ui.jsx';
import { day1Complete, day2Complete, EXAMPLE, moveResult, r1, pairKind } from '../lib/score.js';

const newCode = () => {
  const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const d = String(Math.floor(1000 + Math.random() * 9000));
  return `FVB-${d}-${L[Math.floor(Math.random() * 24)]}${L[Math.floor(Math.random() * 24)]}`;
};

function soreText(s) {
  const d = s.day2;
  if (!d.ratings.soreness) return '';
  if (d.ratings.soreness <= 2 || d.areas.includes('Nowhere')) return 'no soreness';
  const where = d.areas.join(' and ').toLowerCase() || 'muscles';
  return `${where} sore ${d.ratings.soreness}/7`;
}

export function Share() {
  const { state, update } = useStore();
  const nav = useNavigate();
  const own = day1Complete(state);
  const src = own ? state : EXAMPLE;
  const a = moveResult(src, 0), b = moveResult(src, 1);
  const [f, setF] = useState(() => ({
    m1: a.move.id, m2: b.move.id, hr1: String(a.rise), hr2: String(b.rise),
    fat1: String(r1(a.fatigue)), fat2: String(r1(b.fatigue)),
    next: own ? (day2Complete(state) ? soreText(state) : '') : 'legs sore 5/7',
    note: own ? '' : 'Barely raised my heart rate, but my legs were sore the next day.',
  }));
  const [ok1, setOk1] = useState(false);
  const [ok2, setOk2] = useState(false);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const fatOk = (v) => v !== '' && Number(v) >= 1 && Number(v) <= 7;
  const hrOk = (v) => /^-?\d{1,3}$/.test(String(v).replace('+', ''));
  const valid = f.m1 && f.m2 && f.m1 !== f.m2 && hrOk(f.hr1) && hrOk(f.hr2) && fatOk(f.fat1) && fatOk(f.fat2) && ok1 && ok2;
  const preview = { m1: f.m1, m2: f.m2, hr: [Number(String(f.hr1).replace('+', '')) || 0, Number(String(f.hr2).replace('+', '')) || 0], fat: [Number(f.fat1) || 0, Number(f.fat2) || 0], next: f.next.trim() || null, note: f.note.trim() };
  const post = () => {
    const p = { ...preview, id: `u${Date.now()}`, code: newCode(), at: new Date().toISOString(), mine: true };
    update((s) => ({ ...s, posts: [p, ...s.posts] }));
    nav(`/share/posted?id=${p.id}`);
  };
  const sel = (k) => (
    <select className="input" value={f[k]} onChange={set(k)}>
      {MOVES.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
    </select>
  );
  return (
    <div className="page"><div className="wrap fade-in">
      <div className="eyebrow">Share your result</div>
      <h1 className="h1 xl">Add your result to the community</h1>
      <p className="lede">Post your numbers anonymously so other people can see how different moves affected different bodies.</p>
      <div className="chip-row mt24">
        <span className="trust">✓&nbsp; No name, email or account</span>
        <span className="trust">✓&nbsp; Only what’s in this form is posted</span>
        <span className="trust">✓&nbsp; Delete it any time with your delete code</span>
      </div>
      {!own && <div className="notice mt24">These are example numbers. <Link className="link" to="/try">Do the check</Link> to share your own, or edit the fields below.</div>}

      <div className="grid mt32" style={{ gridTemplateColumns: '1fr 400px', gap: 24, alignItems: 'start' }}>
        <div className="card">
          <div className="eyebrow">Your post · {own ? 'filled in from your result' : 'example numbers'}</div>
          <div className="grid g2 mt16" style={{ gap: 16 }}>
            <label className="field">Move 1{sel('m1')}</label>
            <label className="field">Move 2{sel('m2')}</label>
            <label className="field">Move 1: heart rate rise<input className="input" value={f.hr1} onChange={set('hr1')} /></label>
            <label className="field">Move 2: heart rate rise<input className="input" value={f.hr2} onChange={set('hr2')} /></label>
            <label className="field">Move 1: Fatigue (1–7)<input className="input" value={f.fat1} onChange={set('fat1')} /></label>
            <label className="field">Move 2: Fatigue (1–7)<input className="input" value={f.fat2} onChange={set('fat2')} /></label>
          </div>
          {f.m1 === f.m2 && <p className="small mt8" style={{ color: 'var(--coral)' }}>Pick two different moves.</p>}
          <label className="field mt16">Next-day soreness (optional)<input className="input" placeholder="e.g. legs sore 5/7" maxLength={40} value={f.next} onChange={set('next')} /></label>
          <label className="field mt16">A short note (optional)<input className="input" maxLength={120} placeholder="What surprised you?" value={f.note} onChange={set('note')} /></label>
          <p className="muted tiny mt8">{f.note.length} / 120 · Don’t include your name or anything that identifies you.</p>
          <label className="check mt16"><input type="checkbox" checked={ok1} onChange={(e) => setOk1(e.target.checked)} /><span>I agree to post these numbers anonymously in the community.</span></label>
          <label className="check mt12"><input type="checkbox" checked={ok2} onChange={(e) => setOk2(e.target.checked)} /><span>I understand anyone visiting the site can see my post. I’ve read the <Link className="link" to="/privacy">privacy page</Link>.</span></label>
          <div className="btn-row mt24">
            <button className="btn" disabled={!valid} onClick={post}>Post anonymously</button>
            <button className="btn ghost" onClick={() => nav(-1)}>Cancel</button>
          </div>
        </div>
        <div style={{ position: 'sticky', top: 100 }}>
          <p style={{ fontWeight: 500, marginBottom: 12 }}>What other people will see</p>
          <PostCard post={preview} badge="Just now" onReport={() => {}} />
        </div>
      </div>
    </div></div>
  );
}

export function SharePosted() {
  const { state } = useStore();
  const [params] = useSearchParams();
  const p = state.posts.find((x) => x.id === params.get('id')) || state.posts[0];
  const [toast, say] = useToast();
  if (!p) {
    return <div className="page"><div className="wrap" style={{ textAlign: 'center' }}>
      <h1 className="h1">Nothing posted yet</h1><p className="lede" style={{ margin: '14px auto 0' }}>Share your result to see it here.</p>
      <div className="btn-row mt32" style={{ justifyContent: 'center' }}><Link className="btn" to="/share">Share your result</Link></div>
    </div></div>;
  }
  return (
    <div className="page"><div className="wrap fade-in" style={{ textAlign: 'center' }}>
      <div className="check-badge">✓</div>
      <h1 className="h1 xl mt32">Thanks! Your result is posted.</h1>
      <p className="lede" style={{ margin: '24px auto 0', maxWidth: 700 }}>It now appears in the community as “Anonymous.” Here’s what other people will see:</p>
      <div style={{ maxWidth: 400, margin: '36px auto 0', textAlign: 'left' }}><PostCard post={p} badge="Just now" onReport={() => {}} /></div>
      <div className="card coral" style={{ maxWidth: 720, margin: '32px auto 0' }}>
        <h3 className="h3">Save your delete code</h3>
        <div className="code mt8">{p.code}</div>
        <p className="small mt8">Posts have no name or account, so this code is the only way to remove your post later.</p>
        <button className="btn ghost sm mt16" onClick={() => { navigator.clipboard?.writeText(p.code); say('Delete code copied'); }}>Copy code</button>
      </div>
      <div className="btn-row mt32" style={{ justifyContent: 'center' }}>
        <Link className="btn" to="/community">See it in Community</Link>
        <Link className="btn ghost" to="/">Back to home</Link>
      </div>
      <p className="muted small mt32">Prototype note: posts are saved in this browser only, so other visitors won’t see them yet.</p>
      {toast}
    </div></div>
  );
}

export function Community() {
  const { state } = useStore();
  const [filter, setFilter] = useState('all');
  const [shown, setShown] = useState(6);
  const [reported, setReported] = useState([]);
  const [toast, say] = useToast();
  const all = useMemo(() => [...state.posts, ...SAMPLE_POSTS], [state.posts]);
  const list = all.filter((p) => !reported.includes(p.id)).filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'next') return !!p.next;
    const a = moveById(p.m1), b = moveById(p.m2);
    return a && b && pairKind(a.group, b.group) === filter;
  });
  const visible = list.slice(0, shown);
  return (
    <div className="page"><div className="wrap fade-in">
      <div className="eyebrow">Community</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 32 }}>
        <div>
          <h1 className="h1 xl" style={{ maxWidth: 640 }}>How did different moves affect different bodies?</h1>
          <p className="lede" style={{ maxWidth: 680 }}>Every post is anonymous. Filter by type of move to see where heart rate and feelings line up, and where they don’t.</p>
        </div>
        <div className="btn-row" style={{ flex: 'none' }}><Link className="btn ghost" to="/share">Share your result</Link><Link className="btn" to="/try">Try it yourself</Link></div>
      </div>
      <div className="chip-row mt32">
        {FILTERS.map((x) => <button key={x.id} type="button" className={`pill-btn ${filter === x.id ? 'on' : ''}`} onClick={() => { setFilter(x.id); setShown(6); }}>{x.label}</button>)}
      </div>
      <p className="muted small mt32">{state.posts.length ? `${state.posts.length} of your post${state.posts.length > 1 ? 's' : ''} + sample posts` : 'Sample posts for the prototype'} · {list.length} post{list.length === 1 ? '' : 's'}</p>
      <div className="grid g3 mt16">
        {visible.map((p) => <PostCard key={p.id} post={p} badge={p.mine ? 'Your post' : 'Sample post'} onReport={() => { setReported((r) => [...r, p.id]); say('Thanks. The post is hidden while we review it.'); }} />)}
      </div>
      {!list.length && <div className="card mt16" style={{ textAlign: 'center' }}><p className="muted">No posts for this pair yet. <Link className="link" to="/try">Be the first</Link>.</p></div>}
      {shown < list.length && <div style={{ textAlign: 'center' }} className="mt32"><button className="btn ghost" onClick={() => setShown((n) => n + 6)}>Load more</button></div>}
      <p className="muted small mt48">A pattern in a small, self-selected gallery isn’t proof of anything. Want your post removed? Use your delete code on the <Link className="link" to="/privacy">Privacy page</Link>.</p>
      {toast}
    </div></div>
  );
}
