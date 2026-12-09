// Sample posts shown in the prototype community. Visitors' own posts are added
// from localStorage on their device only.
export const SAMPLE_POSTS = [
  { id: 's1', m1: 'jog', m2: 'squats', hr: [58, 41], fat: [3.8, 4.9], next: 'legs sore 5/7', note: 'Barely raised my heart rate, but my legs were sore the next day.' },
  { id: 's2', m1: 'jacks', m2: 'yoga', hr: [71, 22], fat: [4.6, 2.1], next: 'fresh, energy 6/7', note: 'Yoga felt easy and my heart agreed.' },
  { id: 's3', m1: 'march', m2: 'knees', hr: [30, 76], fat: [2.4, 5.6], next: 'no soreness', note: 'High knees wrecked me, and my heart showed it.' },
  { id: 's4', m1: 'jog', m2: 'lunges', hr: [55, 48], fat: [3.5, 5.2], next: 'thighs sore 6/7', note: 'Lunges felt harder than my heart rate said.' },
  { id: 's5', m1: 'dance', m2: 'pushups', hr: [49, 27], fat: [2.8, 4.0], next: 'arms a bit sore 3/7', note: 'Dancing was fun, push-ups were not.' },
  { id: 's6', m1: 'jacks', m2: 'knees', hr: [70, 74], fat: [4.8, 5.0], next: 'calves sore 2/7', note: 'Basically the same for me.' },
  { id: 's7', m1: 'march', m2: 'yoga', hr: [26, 19], fat: [2.0, 3.1], next: null, note: 'Yoga was slower but somehow harder.' },
  { id: 's8', m1: 'squats', m2: 'pushups', hr: [38, 24], fat: [4.4, 3.6], next: 'glutes sore 4/7', note: 'Squats got my heart going more than I expected.' },
  { id: 's9', m1: 'knees', m2: 'dance', hr: [81, 44], fat: [5.9, 2.7], next: 'fresh, energy 5/7', note: 'Same song length, totally different day.' },
  { id: 's10', m1: 'jog', m2: 'yoga', hr: [52, 18], fat: [3.0, 2.2], next: null, note: 'Both felt fine. My heart clearly preferred yoga.' },
  { id: 's11', m1: 'lunges', m2: 'dance', hr: [46, 50], fat: [5.0, 3.2], next: 'legs sore 5/7', note: 'Similar heart rate, but lunges felt twice as hard.' },
  { id: 's12', m1: 'jacks', m2: 'squats', hr: [64, 37], fat: [4.1, 4.3], next: 'quads sore 3/7', note: 'Felt about equal, heart said otherwise.' },
];

export const FILTERS = [
  { id: 'all', label: 'All pairs' },
  { id: 'cs', label: 'Cardio vs strength' },
  { id: 'cl', label: 'Cardio vs low impact' },
  { id: 'sl', label: 'Strength vs low impact' },
  { id: 'cc', label: 'Cardio vs cardio' },
  { id: 'next', label: 'Has next-day check-in' },
];
