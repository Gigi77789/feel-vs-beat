# Feel vs. Beat

A Biometrics of Design class prototype (Northeastern University). It compares how two 2-minute at-home moves *feel*
(the 12-item Subjective Exercise Experiences Scale) with what your heart rate does, then checks in the next morning.

Built with Vite + React and deployed to GitHub Pages. There is no backend: everything a visitor enters stays in their own browser's localStorage.

## Run locally
```
npm install
npm run dev      # http://localhost:5173/feel-vs-beat/
npm run build    # outputs dist/ (index.html is copied to 404.html so deep links work on Pages)
```
Every push to `main` deploys through `.github/workflows/deploy.yml`.

## Where to edit content
| What | File |
|---|---|
| Team names, roles, bios, links; team email | `src/data/site.js` |
| 10-session study results and quotes (currently **illustrative numbers**) | `src/data/findings.js` |
| Moves | `src/data/moves.js` |
| Community sample posts | `src/data/community.js` |
| Learn articles | `src/data/articles.js` |
| Scoring and result wording | `src/lib/score.js` |
| Colors and fonts | `src/styles.css` (`:root`) |
