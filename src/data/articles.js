// In-house "Read from Feel vs. Beat" articles. General information, not medical advice.
// body: array of blocks — string = paragraph, { h } = heading, { ul: [] } = list.
export const ARTICLES = [
  {
    slug: 'squats-vs-jogging', badge: '+58', color: 'teal', tag: 'Feel vs. Beat', mins: 4,
    title: 'Why squats can feel harder than jogging',
    dek: 'Your heart and your muscles tell different stories. Here’s how to read both.',
    body: [
      'In our check, jogging in place often raises heart rate by 50 beats per minute or more, while bodyweight squats raise it by 30 or 40. Yet many people rate the squats as more tiring. Both readings are correct. They are measuring different things.',
      { h: 'What heart rate measures' },
      'Heart rate tells you how hard your heart and lungs are working to deliver oxygen. Moves that use many large muscles continuously, like jogging or high knees, demand a lot of oxygen, so your heart speeds up quickly.',
      { h: 'What your feelings measure' },
      'How tiring a move feels also reflects local muscle effort. A slow squat makes your thigh and glute muscles work hard against your body weight. Those muscles get tired and send strong “this is hard” signals, even though the total oxygen demand stays moderate. Newness matters too: an unfamiliar move takes more attention and coordination, which adds to how hard it feels.',
      { h: 'How to read both' },
      { ul: [
        'Big heart rate rise, moderate fatigue: a good cardio move for you.',
        'Smaller heart rate rise, high fatigue: a muscle workout. Expect possible soreness tomorrow.',
        'Both high: a hard session. Give yourself more rest afterward.',
        'Both low: an easy move, useful for warm-ups and rest days.',
      ] },
      'Neither number is the “real” one. Together they tell you what kind of work a move is for your body, which is more useful than either alone.',
    ],
  },
  {
    slug: 'sore-next-day', badge: '5/7', color: 'coral', tag: 'Next day', mins: 5,
    title: 'Sore the next day? When to rest and when to move',
    dek: 'How to tell normal next-day soreness from a sign you overdid it.',
    body: [
      'Delayed onset muscle soreness (DOMS) is the stiff, achy feeling that shows up 12 to 24 hours after an unfamiliar or harder-than-usual move. It usually peaks around 24 to 72 hours and fades on its own within a few days.',
      { h: 'Why it happens' },
      'Moves where muscles work while lengthening, like lowering into a squat or lunge, cause tiny amounts of strain in the muscle fibres. The repair process brings soreness. It is a normal part of adapting, and the same move usually causes much less soreness the second time.',
      { h: 'Moving while sore' },
      { ul: [
        'Light activity like walking or easy cycling often helps soreness feel better.',
        'You can train other muscle groups as usual.',
        'Wait until the soreness has mostly faded before repeating a hard session for the same muscles.',
      ] },
      { h: 'When it isn’t normal soreness' },
      'Sharp or sudden pain, pain in a joint rather than a muscle, heavy swelling, soreness that keeps getting worse after 3 days, or dark-coloured urine are not normal. Stop exercising and talk to a doctor.',
    ],
  },
  {
    slug: 'talk-test', badge: 'RPE', color: 'teal', tag: 'Effort', mins: 3,
    title: 'Talk test, effort scale and heart rate: 3 ways to judge a workout',
    dek: 'No watch? You can still tell moderate from vigorous.',
    body: [
      'You don’t need a heart rate monitor to know how hard you’re working. Health organizations recommend three simple methods, and they work best together.',
      { h: '1. The talk test' },
      'During moderate activity you can talk but not sing. During vigorous activity you can only say a few words before pausing for breath.',
      { h: '2. Rating of perceived exertion (RPE)' },
      'Rate how hard the activity feels on a scale from 0 (sitting still) to 10 (the hardest you can go). Around 5 to 6 is moderate; 7 to 8 is vigorous. It takes practice, but it becomes surprisingly reliable.',
      { h: '3. Heart rate' },
      'Count your pulse for 15 seconds and multiply by 4, or use a watch. Moderate activity is roughly 50 to 70% of your maximum heart rate and vigorous is about 70 to 85%. Age-based maximum estimates can be off for individuals, which is one reason to use the other two methods as well.',
      'Feel vs. Beat combines heart rate with a feelings questionnaire for the same reason: each method misses something the others catch.',
    ],
  },
  {
    slug: 'morning-heart-rate', badge: '66', color: 'ochre', tag: 'Recovery', mins: 4,
    title: 'What your morning heart rate says about recovery',
    dek: 'A simple daily number that hints whether you’re ready for another hard day.',
    body: [
      'Your resting heart rate is lowest and most consistent right after you wake up, before you get out of bed, drink coffee or check your phone. That makes it a useful daily signal.',
      { h: 'How to measure it' },
      { ul: [
        'Measure at the same time each morning, lying down, before getting up.',
        'Count your pulse for 30 seconds and double it, or read it from a watch.',
        'Track it for a week or two to learn your normal range.',
      ] },
      { h: 'What changes can mean' },
      'A reading that is noticeably higher than your usual, often 5 to 10 beats per minute or more, can mean your body is still recovering from hard exercise, poor sleep, stress, alcohol or an oncoming illness. It is a hint, not a diagnosis.',
      'If your morning number is up and you also feel low on energy, a lighter day is a sensible choice. Over months, a falling resting heart rate is often a sign of improving fitness.',
    ],
  },
  {
    slug: 'pick-two-moves', badge: '2×2', color: 'coral', tag: 'How to', mins: 3,
    title: 'How to pick two moves for a fair comparison',
    dek: 'Same length, same place, one change. A quick guide to setting up your own check.',
    body: [
      'A comparison only tells you something if the moves are the only thing that changed. That’s why every move in our check lasts exactly 2 minutes, at home, with no equipment.',
      { h: 'Keep everything else the same' },
      { ul: [
        'Same length: 2 minutes each.',
        'Same place and time of day.',
        'Rest until your heart rate settles before each move: 5 minutes before the first, 10 before the second.',
        'Measure heart rate the same way both times.',
      ] },
      { h: 'Pick for contrast' },
      'You learn the most when the two moves come from different groups: one cardio move and one strength or low-impact move. Two cardio moves are useful later, to see how much intensity alone matters.',
      { h: 'Watch out for order' },
      'Whatever you do second, you do slightly more tired. If you repeat the check, swap the order to see whether your results hold up.',
    ],
  },
  {
    slug: 'hrv-explained', badge: 'HRV', color: 'ochre', tag: 'Coming soon', mins: 6,
    title: 'HRV, explained without the jargon',
    dek: 'What heart rate variability is and why we plan to add it.',
    body: [
      'Your heart doesn’t beat like a metronome. The time between beats changes slightly from one beat to the next. Heart rate variability (HRV) is a measure of how much it changes.',
      { h: 'Why it matters' },
      'When you’re rested and relaxed, the time between beats tends to vary more, which shows up as a higher HRV. Stress, hard training, poor sleep or illness tend to lower it. That’s why many athletes use a morning HRV reading to decide whether to train hard or take it easy.',
      { h: 'How it’s measured' },
      'HRV needs a precise beat-to-beat signal, usually from a chest strap or a smartwatch worn overnight. Counting your pulse by hand can’t measure it, which is why it isn’t part of today’s check.',
      { h: 'How to read it' },
      'HRV varies a lot between people, so comparing your number to someone else’s isn’t useful. What matters is your own trend over days and weeks. We plan to add HRV through wearable sync, so your next-day check-in can show how recovered you are.',
    ],
  },
];

export const articleBySlug = (s) => ARTICLES.find((a) => a.slug === s);
