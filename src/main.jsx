import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import './styles.css';
import { StoreProvider } from './lib/store.jsx';
import { Nav, Footer, ScrollToTop } from './components/ui.jsx';
import Home from './pages/Home.jsx';
import { TryStart, TryMoves, TryRest1, TryMove1, TryFeel1, TryRest2, TryMove2, TryFeel2, TrySummary } from './pages/Try.jsx';
import { Result, NextDay, NextDayResult } from './pages/Result.jsx';
import { Share, SharePosted, Community } from './pages/Community.jsx';
import Findings from './pages/Findings.jsx';
import { Learn, Article, Future, Privacy, Team } from './pages/Info.jsx';

// GitHub Pages serves 404.html for deep links; it is a copy of index.html,
// so the router below takes over and renders the right page.
function NotFound() {
  return (
    <div className="page"><div className="wrap" style={{ textAlign: 'center' }}>
      <h1 className="h1">Page not found</h1>
      <div className="btn-row mt32" style={{ justifyContent: 'center' }}><Link className="btn" to="/">Back to home</Link></div>
    </div></div>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <StoreProvider>
        <ScrollToTop />
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/try" element={<TryStart />} />
            <Route path="/try/moves" element={<TryMoves />} />
            <Route path="/try/rest-1" element={<TryRest1 />} />
            <Route path="/try/move-1" element={<TryMove1 />} />
            <Route path="/try/feelings" element={<TryFeel1 />} />
            <Route path="/try/rest-2" element={<TryRest2 />} />
            <Route path="/try/move-2" element={<TryMove2 />} />
            <Route path="/try/feelings-2" element={<TryFeel2 />} />
            <Route path="/try/summary" element={<TrySummary />} />
            <Route path="/result" element={<Result />} />
            <Route path="/next-day" element={<NextDay />} />
            <Route path="/next-day/result" element={<NextDayResult />} />
            <Route path="/share" element={<Share />} />
            <Route path="/share/posted" element={<SharePosted />} />
            <Route path="/findings" element={<Findings />} />
            <Route path="/community" element={<Community />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:slug" element={<Article />} />
            <Route path="/future" element={<Future />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/team" element={<Team />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </StoreProvider>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
