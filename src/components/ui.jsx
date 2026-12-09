import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { moveById } from '../data/moves.js';
import { fmt1, signed } from '../lib/score.js';

export function Nav() {
  const links = [
    ['/try', 'Try it yourself'], ['/findings', 'What we found'], ['/community', 'Community'],
    ['/learn', 'Learn more'], ['/future', 'What’s next'],
  ];
  return (
    <header className="nav">
      <div className="wrap">
        <Link to="/" className="logo"><span className="dots"><i /><i /></span>Feel vs. Beat</Link>
        <nav className="nav-links">
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <Link to="/try" className="btn">Start the check</Link>
      </div>
    </header>
  );
}

export function Footer() {
  const col = (title, items) => (
    <div>
      <h5>{title}</h5>
      {items.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
    </div>
  );
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="top">
          <div>
            <div className="brand">Feel vs. Beat</div>
            <p className="small mt12" style={{ color: '#cfc8bf', maxWidth: 330 }}>Learn how your body reacts to different kinds of exercise, so you know what to do next.</p>
          </div>
          <div className="cols">
            {col('The check', [['/try', 'Try it yourself'], ['/next-day', 'Next-day check-in'], ['/result', 'Your result']])}
            {col('Explore', [['/findings', 'What we found'], ['/community', 'Community'], ['/learn', 'Learn more'], ['/future', 'What’s next']])}
            {col('About', [['/', 'Home'], ['/privacy', 'Privacy'], ['/team', 'Team']])}
          </div>
        </div>
        <div className="bottom">A Biometrics of Design class prototype, Northeastern University. Not medical advice.</div>
      </div>
    </footer>
  );
}

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export function Scale({ value, onChange, label }) {
  return (
    <div className="scale" role="radiogroup" aria-label={label}>
      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
        <button key={n} type="button" role="radio" aria-checked={value === n}
          className={value === n ? 'on' : ''} onClick={() => onChange(n)}>{n}</button>
      ))}
    </div>
  );
}

export function RateRow({ label, value, onChange }) {
  return (
    <div className="rate-row">
      <span>{label}</span>
      <Scale value={value} onChange={onChange} label={label} />
    </div>
  );
}

export function PostCard({ post, badge = 'Sample post', onReport }) {
  const a = moveById(post.m1), b = moveById(post.m2);
  return (
    <article className="post">
      <div className="head"><span>{a?.name} vs {b?.name}</span><span className="muted" style={{ fontWeight: 400, whiteSpace: 'nowrap' }}>{badge}</span></div>
      {post.note && <p className="quote">“{post.note}”</p>}
      <div className="chip-row" style={{ marginTop: post.note ? 0 : 14 }}>
        <span className="chip coral">Fatigue {fmt1(post.fat[0])} → {fmt1(post.fat[1])}</span>
        <span className="chip teal">HR rise {signed(post.hr[0])} → {signed(post.hr[1])}</span>
        {post.next && <span className="chip">Next day: {post.next}</span>}
      </div>
      <div className="foot"><span>Anonymous</span><button type="button" onClick={onReport}>Report</button></div>
    </article>
  );
}

export function SourceCard({ s }) {
  return (
    <a className="card" href={s.href} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'block' }}>
      <div className="eyebrow">{s.org}</div>
      <h3 className="h3 mt12">{s.title}</h3>
      <p className="muted small mt8">{s.text}</p>
      <p className="link-plain mt24">Read the article ↗</p>
    </a>
  );
}

export function useToast() {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    if (!msg) return undefined;
    const t = setTimeout(() => setMsg(''), 2600);
    return () => clearTimeout(t);
  }, [msg]);
  const node = msg ? <div className="toast" role="status">{msg}</div> : null;
  return [node, setMsg];
}

export function ExampleChip({ show, children = 'Example result' }) {
  if (!show) return null;
  return <span className="chip outline">{children}</span>;
}
