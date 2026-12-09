// Results from the 10 in-person sessions.
// NOTE: these are illustrative numbers filled in for the prototype.
// Replace each row with the real session data; every number on the
// "What we found" page and the home teaser is computed from this list.
export const ILLUSTRATIVE = true;

// m1 is always the cardio move (everyone did cardio first), m2 the strength or low-impact move.
// hr = heart rate rise (bpm), fat = SEES Fatigue (1–7), sore = next-morning soreness (1–7) blamed on m2 (0 = none).
export const PARTICIPANTS = [
  { id: 'P01', m1: 'jog', m2: 'squats', hr: [58, 41], fat: [3.8, 4.9], sore: 5 },
  { id: 'P02', m1: 'jacks', m2: 'yoga', hr: [71, 22], fat: [4.6, 2.1], sore: 0 },
  { id: 'P03', m1: 'march', m2: 'lunges', hr: [31, 44], fat: [2.6, 4.8], sore: 6 },
  { id: 'P04', m1: 'knees', m2: 'pushups', hr: [79, 26], fat: [5.4, 3.9], sore: 3 },
  { id: 'P05', m1: 'jog', m2: 'yoga', hr: [54, 20], fat: [3.2, 3.6], sore: 0 },
  { id: 'P06', m1: 'jacks', m2: 'squats', hr: [66, 39], fat: [4.2, 4.7], sore: 4 },
  { id: 'P07', m1: 'march', m2: 'dance', hr: [28, 47], fat: [2.2, 3.0], sore: 0 },
  { id: 'P08', m1: 'jog', m2: 'lunges', hr: [57, 46], fat: [3.6, 5.1], sore: 5 },
  { id: 'P09', m1: 'knees', m2: 'yoga', hr: [82, 24], fat: [5.8, 2.4], sore: 0 },
  { id: 'P10', m1: 'jacks', m2: 'pushups', hr: [68, 29], fat: [4.4, 4.5], sore: 3 },
];

export const QUOTES = [
  { id: 'P01', text: 'My watch said squats were nothing. My legs the next morning disagreed.' },
  { id: 'P05', text: 'I thought yoga would be the easy one. Holding plank was harder than jogging.' },
  { id: 'P09', text: 'High knees felt exactly as hard as my heart rate said. No surprises there.' },
];

export function findingStats() {
  const n = PARTICIPANTS.length;
  const cardioBigger = PARTICIPANTS.filter((p) => p.hr[0] > p.hr[1]).length;
  const mismatch = PARTICIPANTS.filter((p) => {
    const lowHr = p.hr[0] < p.hr[1] ? 0 : 1;
    return p.fat[lowHr] > p.fat[1 - lowHr];
  }).length;
  const sore = PARTICIPANTS.filter((p) => p.sore >= 3).length;
  return { n, cardioBigger, mismatch, sore };
}
