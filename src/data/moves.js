// The 9 at-home moves. Every move lasts exactly 2 minutes.
export const GROUPS = [
  { id: 'cardio', label: 'Cardio', blurb: 'Gets your heart pumping. Expect a big heart rate rise.' },
  { id: 'strength', label: 'Strength', blurb: 'Works specific muscles. Heart rate may rise less, but muscles can feel it, often the next day.' },
  { id: 'low', label: 'Low impact and flow', blurb: 'Gentle on joints. Good to compare against something harder.' },
];

export const GROUP_SHORT = { cardio: 'Cardio', strength: 'Strength', low: 'Low impact' };

export const MOVES = [
  { id: 'march', short: 'marching in place', group: 'cardio', name: 'March in place', how: 'Lift your knees to hip height at a walking pace.', effort: 'Light',
    cue: 'Lift each knee to hip height, swing your arms, and keep a steady walking pace.' },
  { id: 'jog', short: 'jogging', group: 'cardio', name: 'Jog in place', how: 'Light, quick steps on the balls of your feet, arms swinging.', effort: 'Moderate',
    cue: 'Stay light on the balls of your feet. Keep a pace where you could still talk.' },
  { id: 'jacks', short: 'jumping jacks', group: 'cardio', name: 'Jumping jacks', how: 'Arms overhead, feet out and in, at a steady rhythm.', effort: 'Vigorous',
    cue: 'Keep a steady rhythm. If jumping is too much, step one foot out at a time.' },
  { id: 'knees', short: 'high knees', group: 'cardio', name: 'High knees', how: 'Drive your knees up fast, as if sprinting in place.', effort: 'Vigorous',
    cue: 'Drive your knees up quickly. Slow down if you can’t keep good form.' },
  { id: 'squats', short: 'squats', group: 'strength', name: 'Bodyweight squats', how: 'One slow squat every 3 seconds. Keep a chair behind you if you like.', effort: 'Moderate',
    cue: 'One slow squat every 3 seconds: down for 2, up for 1. Knees follow your toes.' },
  { id: 'pushups', short: 'wall push-ups', group: 'strength', name: 'Wall push-ups', how: 'Hands on a wall, lower your chest toward it, push back. Steady pace.', effort: 'Light to moderate',
    cue: 'Hands at shoulder height on the wall. Lower your chest slowly, then push back.' },
  { id: 'lunges', short: 'lunges', group: 'strength', name: 'Alternating lunges', how: 'Step forward, lower, step back, switch legs.', effort: 'Moderate',
    cue: 'Step forward, lower until both knees bend, push back, switch legs. Hold a wall if needed.' },
  { id: 'yoga', short: 'yoga', group: 'low', name: 'Yoga sun salutations', how: 'Slow flow: stand, fold, plank, down dog, back to standing.', effort: 'Light',
    cue: 'Move slowly with your breath: stand, fold, plank, down dog, back to standing.' },
  { id: 'dance', short: 'dancing', group: 'low', name: 'Dance to one song', how: 'Any upbeat song. Keep moving the whole time.', effort: 'Moderate',
    cue: 'Put on an upbeat song and keep moving the whole time. Any style counts.' },
];

export const moveById = (id) => MOVES.find((m) => m.id === id);
