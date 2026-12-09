import { SEES_ITEMS } from '../data/sees.js';
import { moveById, GROUP_SHORT } from '../data/moves.js';

export const r1 = (x) => Math.round(x * 10) / 10;
export const fmt1 = (x) => (x == null || Number.isNaN(x) ? '–' : r1(x).toFixed(1));
export const signed = (x) => (x > 0 ? `+${x}` : `${x}`);

const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

export function seesScores(feel = {}) {
  const by = (scale) => mean(SEES_ITEMS.filter((i) => i.scale === scale && feel[i.id]).map((i) => feel[i.id]));
  return { positive: by('positive'), distress: by('distress'), fatigue: by('fatigue') };
}

export const answered = (feel = {}) => SEES_ITEMS.filter((i) => feel[i.id]).length;

const num = (v) => (v === '' || v == null ? null : Number(v));

export function moveResult(state, i) {
  const move = moveById(state.moves[i]);
  const m = state.m[i];
  const rest = num(m.rest), after = num(m.after);
  return {
    move,
    group: move?.group,
    groupLabel: move ? GROUP_SHORT[move.group] : '',
    rest, after,
    rise: rest != null && after != null ? after - rest : null,
    ...seesScores(m.feel),
  };
}

export function day1Complete(s) {
  return s.moves.length === 2 && [0, 1].every((i) => {
    const m = s.m[i];
    return m.rest !== '' && m.after !== '' && answered(m.feel) === 12;
  });
}
export const day2Complete = (s) => day1Complete(s) && ['soreness', 'stiffness', 'energy', 'sleep', 'mood'].every((k) => s.day2.ratings[k]);

// ---------- example result (shown until a visitor finishes their own check) ----------
const f = (p, d, fa) => {
  const ids = SEES_ITEMS.map((x) => x.id);
  const vals = [...p, ...d, ...fa];
  return Object.fromEntries(ids.map((id, k) => [id, vals[k]]));
};
export const EXAMPLE = {
  consent: true,
  moves: ['jog', 'squats'],
  m: [
    { rest: 72, after: 130, feel: f([5, 5, 4, 4], [1, 2, 1, 1], [4, 4, 4, 3]) },
    { rest: 74, after: 115, feel: f([4, 4, 3, 3.4], [2, 2, 2, 1], [5, 5, 5, 4.6]) } // decimals only so the example matches the design,
  ],
  day2: { ratings: { soreness: 5, stiffness: 4, energy: 5, sleep: 6, mood: 5 }, areas: ['Legs', 'Glutes'], cause: 'm2', morningHR: 66 },
  posts: [],
};

// ---------- interpretation ----------
export const riseLevel = (r) => (r == null ? '' : r >= 50 ? 'big' : r >= 25 ? 'moderate' : 'small');

const WHY = {
  strength: (n) => `That’s common with strength moves: your muscles do a lot of local work without pushing your heart as hard. Your feelings are picking up muscle effort that heart rate alone misses. Tomorrow’s check-in will show whether it turns into soreness.`,
  low: () => 'Slower moves can still feel demanding: balance, holding positions and learning a new sequence all take effort that doesn’t show up as heartbeats. Your feelings caught something your heart rate didn’t.',
  cardio: () => 'Two cardio moves can feel different for reasons beyond your heart: impact on your legs, coordination, or how fresh you were. How it felt is real information too.',
};

export function interpretDay1(a, b) {
  const [hi, lo] = a.rise >= b.rise ? [a, b] : [b, a];
  const riseGap = hi.rise - lo.rise;
  const fatGap = r1(a.fatigue - b.fatigue);
  const lower = (x) => x.move.short;
  const cap = (x) => x.move.short.charAt(0).toUpperCase() + x.move.short.slice(1);

  if (riseGap < 8 && Math.abs(fatGap) < 0.5) {
    return {
      kind: 'same',
      headline: `${cap(a)} and ${lower(b)} hit you about the same.`,
      body: 'Your heart rate rose by a similar amount and both moves felt similarly tiring. For you, these two moves are close to interchangeable. Try pairing one with something from a different group next time for a clearer contrast.',
    };
  }
  const tiringer = a.fatigue >= b.fatigue ? a : b;
  if (tiringer === lo && Math.abs(fatGap) >= 0.3) {
    return {
      kind: 'mismatch',
      headline: `${cap(lo)} raised your heart rate less than ${lower(hi)}, but felt more tiring.`,
      body: (WHY[lo.group] || WHY.cardio)(lower(lo)),
    };
  }
  return {
    kind: 'agree',
    headline: `${cap(hi)} raised your heart rate more, and it felt more tiring too.`,
    body: `Here your feel and your beat agree: ${lower(hi)} asked more of your heart and you noticed it. ${cap(lo)} was the gentler move for you today. Tomorrow’s check-in shows whether either one left your muscles sore.`,
  };
}

export function nextStepsDay1(a, b) {
  const card = (x) => {
    const lvl = riseLevel(x.rise);
    const name = x.move.short;
    if (x.group === 'strength') {
      return x.fatigue >= 4
        ? { tag: `For ${name}`, title: 'Expect to feel it in your muscles', text: 'A new strength move often feels harder than your heart rate suggests. Start with fewer reps next time and build up over a week.', link: { to: '/learn/squats-vs-jogging', label: 'Why moves feel harder than HR says' } }
        : { tag: `For ${name}`, title: 'Room to add a little more', text: 'It felt manageable. Next time try a slower tempo or a few more reps to give your muscles more work.', link: { to: '/learn/squats-vs-jogging', label: 'Why moves feel harder than HR says' } };
    }
    if (x.group === 'low') {
      return { tag: `For ${name}`, title: x.fatigue < 3.5 ? 'A good easy-day option' : 'Gentle on joints, not on effort', text: x.fatigue < 3.5 ? 'Low heart rate and low fatigue make this a good choice for rest days or warm-ups.' : 'It didn’t push your heart much but still felt like work. That’s normal while a flow is new.', link: { to: '/learn/talk-test', label: 'Ways to judge a workout' } };
    }
    return lvl === 'big' && x.fatigue < 4.5
      ? { tag: `For ${name}`, title: 'Use it as your steady cardio', text: `A big heart rate rise with moderate fatigue means ${name} works your heart without wearing you out. Keep it at a pace where you can still talk.`, link: { href: 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/target-heart-rates', label: 'Heart rate zones explained' } }
      : lvl === 'big'
        ? { tag: `For ${name}`, title: 'A hard one for you', text: 'Big heart rate rise and high fatigue. Shorter bursts with rests in between are a good way to build up to it.', link: { href: 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/target-heart-rates', label: 'Heart rate zones explained' } }
        : { tag: `For ${name}`, title: 'Push the pace a little', text: `Your heart rate rose only a ${lvl} amount. If it felt easy, a slightly faster pace will give your heart more work.`, link: { to: '/learn/talk-test', label: 'Ways to judge a workout' } };
  };
  return [
    { tag: 'Tomorrow morning', tagColor: 'coral', title: 'Do your 2-minute check-in', text: 'Rate soreness, energy, sleep and mood before you exercise again. Your result updates with day 2.', link: { to: '/next-day', label: 'Open the next-day check-in' } },
    { ...card(b), tagColor: 'coral' },
    { ...card(a), tagColor: 'coral' },
  ];
}

// ---------- day 2 ----------
export function day2Summary(s, a, b) {
  const d = s.day2, R = d.ratings;
  const sore = R.soreness || 0;
  const where = d.areas.filter((x) => x !== 'Nowhere').join(' and ').toLowerCase();
  const felt = sore >= 3 && d.cause !== '' ;
  const soreFor = (k) => {
    if (sore <= 2 || d.areas.includes('Nowhere')) return 'Little or none';
    if (d.cause === 'both' || d.cause === k) return `${where ? where.charAt(0).toUpperCase() + where.slice(1) : 'Sore'} · ${sore} / 7`;
    if (d.cause === 'notsure') return `Not sure · ${sore} / 7 overall`;
    return 'Not felt';
  };
  const suggests = (x, k) => {
    const s0 = soreFor(k);
    if (/· \d/.test(s0) && !s0.startsWith('Not sure')) return 'Your muscles did the work';
    if (riseLevel(x.rise) === 'big') return 'Your heart did the work';
    if (x.fatigue >= 4) return 'Felt harder than your heart showed';
    return 'An easy move for you today';
  };
  const recovery = (R.energy + R.sleep + R.mood) / 3;
  const restAvg = (a.rest + b.rest) / 2;
  const mhr = d.morningHR === '' || d.morningHR == null ? null : Number(d.morningHR);
  const hrHigh = mhr != null && mhr > restAvg + 7;

  const soreMove = !felt || d.areas.includes('Nowhere') ? null : d.cause === 'm1' ? a : d.cause === 'm2' ? b : null;
  const lower = (x) => x.move.short;
  const cap = (x) => x.move.short.charAt(0).toUpperCase() + x.move.short.slice(1);
  let takeaway;
  if (soreMove && felt) {
    const other = soreMove === a ? b : a;
    const pl = (x) => /s$/.test(x.move.short);
    const be = (x, now) => (now ? (pl(x) ? 'are' : 'is') : (pl(x) ? 'were' : 'was'));
    takeaway = `${cap(other)} ${riseLevel(other.rise) === 'big' ? `${be(other, 1)} your heart workout` : `${be(other)} the easier move`}. ${cap(soreMove)} ${soreMove.group === 'strength' ? `${be(soreMove, 1)} your muscle workout` : 'worked your muscles most'}, and ${pl(soreMove) ? 'they’re' : 'it’s'} still new to your ${where || 'body'}.`;
  } else if (felt) {
    takeaway = `Both moves left a mark. Your ${where || 'muscles'} felt it the next day, so give them a lighter day before you repeat either one.`;
  } else {
    const hi = a.rise >= b.rise ? a : b;
    takeaway = `No real soreness: your body handled both moves well. ${cap(hi)} gave your heart the most work, so it’s the better pick when you want cardio.`;
  }
  const recoveryLine = mhr != null
    ? `Your morning resting heart rate (${mhr} bpm) is ${hrHigh ? 'noticeably higher than yesterday’s resting readings, which can mean your body is still recovering' : 'in line with yesterday’s resting readings, so your body recovered overall'}.`
    : 'You didn’t log a morning heart rate, so this is based on how you feel.';

  const steps = [
    sore >= 4
      ? { tag: 'Today', title: `Go easy on your ${where || 'sore muscles'}`, text: 'A walk or an easy jog is fine. Soreness like this usually fades in 2 to 3 days.' }
      : recovery < 3.5
        ? { tag: 'Today', title: 'Take a lighter day', text: 'Low energy, sleep or mood can make any workout feel harder. A short walk is plenty.' }
        : { tag: 'Today', title: 'You’re good to go', text: 'Little soreness and good recovery. Exercise as you normally would.' },
    soreMove
      ? { tag: 'In 2–3 days', title: `Try ${lower(soreMove)} again`, text: 'Do the same 2 minutes, or a bit less. The second time usually brings much less soreness as muscles adapt.' }
      : { tag: 'In 2–3 days', title: 'Repeat your favourite', text: 'Do the move you liked best again and see if it feels easier the second time.' },
    { tag: 'Next check', title: 'Compare a new pair', text: newPairTip(a, b), link: { to: '/try/moves', label: 'Pick new moves' } },
    { tag: 'Stop and get help if', title: 'Something feels wrong', text: 'Sharp pain, heavy swelling or dark urine are not normal soreness. Stop and talk to a doctor.' },
  ];

  return {
    rows: [
      ['Heart rate rise (day 1)', `${signed(a.rise)} bpm · ${riseLevel(a.rise)}`, `${signed(b.rise)} bpm · ${riseLevel(b.rise)}`],
      ['Fatigue right after (day 1)', `${fmt1(a.fatigue)} / 7`, `${fmt1(b.fatigue)} / 7`],
      ['Next-morning soreness (day 2)', soreFor('m1'), soreFor('m2')],
      ['What it suggests', suggests(a, 'm1'), suggests(b, 'm2')],
    ],
    takeaway, recoveryLine,
    recovery: {
      line: `Energy ${R.energy} / 7 · Sleep ${R.sleep} / 7 · Mood ${R.mood} / 7`,
      text: recovery >= 4.5 && !hrHigh ? 'Good overall. Nothing here suggests you overdid it.'
        : recovery >= 3.5 ? 'Okay overall. Keep today on the lighter side.'
          : 'Lower than ideal. Rest, sleep and food matter more than another workout today.',
    },
    steps,
  };
}

function newPairTip(a, b) {
  const tried = new Set([a.group, b.group]);
  if (!tried.has('low')) return 'Try a cardio move against a low-impact one, like jumping jacks vs yoga flow.';
  if (!tried.has('strength')) return 'Try a cardio move against a strength one, like high knees vs alternating lunges.';
  return 'Try two moves from the same group, like march in place vs high knees, to see how much intensity matters.';
}

export const pairKind = (g1, g2) => {
  const k = [g1, g2].sort().join('-');
  return { 'cardio-strength': 'cs', 'cardio-low': 'cl', 'low-strength': 'sl', 'cardio-cardio': 'cc', 'strength-strength': 'ss', 'low-low': 'll' }[k];
};
