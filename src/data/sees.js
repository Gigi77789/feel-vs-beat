// Subjective Exercise Experiences Scale (McAuley & Courneya, 1994): 12 items, each 1–7.
// Each subscale is the mean of its 4 items.
export const SEES_ITEMS = [
  { id: 'great', label: 'Great', scale: 'positive' },
  { id: 'positive', label: 'Positive', scale: 'positive' },
  { id: 'strong', label: 'Strong', scale: 'positive' },
  { id: 'terrific', label: 'Terrific', scale: 'positive' },
  { id: 'awful', label: 'Awful', scale: 'distress' },
  { id: 'crummy', label: 'Crummy', scale: 'distress' },
  { id: 'discouraged', label: 'Discouraged', scale: 'distress' },
  { id: 'miserable', label: 'Miserable', scale: 'distress' },
  { id: 'drained', label: 'Drained', scale: 'fatigue' },
  { id: 'exhausted', label: 'Exhausted', scale: 'fatigue' },
  { id: 'fatigued', label: 'Fatigued', scale: 'fatigue' },
  { id: 'tired', label: 'Tired', scale: 'fatigue' },
];

export const DAY2_ITEMS = [
  { id: 'soreness', label: 'Muscle soreness' },
  { id: 'stiffness', label: 'Stiffness' },
  { id: 'energy', label: 'Energy' },
  { id: 'sleep', label: 'Sleep quality' },
  { id: 'mood', label: 'Good mood' },
];

export const AREAS = ['Legs', 'Glutes', 'Arms', 'Core', 'Back', 'Nowhere'];
