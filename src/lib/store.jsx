import { createContext, useContext, useEffect, useState, useCallback } from 'react';

// Everything a visitor enters lives only in their own browser (localStorage).
// Nothing is sent anywhere — this matches the Privacy page.
const KEY = 'feel-vs-beat:v1';

const emptyMove = () => ({ rest: '', after: '', feel: {} });
export const initialState = () => ({
  consent: false,
  moves: [],            // two move ids, in the order they are done
  m: [emptyMove(), emptyMove()],
  day1At: null,         // ISO time the summary was reached
  day2: { ratings: {}, areas: [], cause: '', morningHR: '' },
  day2At: null,
  posts: [],            // this visitor's own community posts
});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initialState();
    return { ...initialState(), ...JSON.parse(raw) };
  } catch {
    return initialState();
  }
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode etc. */ }
  }, [state]);

  const update = useCallback((fn) => setState((s) => (typeof fn === 'function' ? fn(s) : { ...s, ...fn })), []);
  const setMove = useCallback((i, patch) => setState((s) => {
    const m = s.m.map((x, j) => (j === i ? { ...x, ...(typeof patch === 'function' ? patch(x) : patch) } : x));
    return { ...s, m };
  }), []);
  const resetCheck = useCallback(() => setState((s) => ({ ...initialState(), posts: s.posts })), []);

  return <Ctx.Provider value={{ state, update, setMove, resetCheck }}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
