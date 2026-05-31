import { Exercise, WorkoutTemplate } from '@/services/storage';

export const INITIAL_EXERCISES: Exercise[] = [
  // --- CHEST ---
  {
    id: 'incline-db-press',
    name: 'Incline Dumbbell Press',
    category: 'Chest',
    primaryMuscles: ['Upper Chest'],
    secondaryMuscles: ['Front Deltoids', 'Triceps'],
    purpose: 'Build upper chest size, strength, and structural balance.',
    instructions: [
      'Set an adjustable bench to a 30-45 degree incline.',
      'Sit on the bench, lean back, and hold dumbbells over your chest with arms fully extended.',
      'Slowly lower the dumbbells to your upper chest while keeping your elbows at roughly a 45-degree angle to your torso.',
      'Push the dumbbells back up to the starting position, contracting your chest at the top.'
    ],
    commonMistakes: [
      'Bench angle too high (shifts load to front shoulders).',
      'Flaring elbows out to 90 degrees (excessive shoulder stress).',
      'Bouncing dumbbells off the chest at the bottom.'
    ],
    alternatives: ['Incline Machine Press', 'Machine Chest Press', 'Overhead Press']
  },
  {
    id: 'machine-chest-press',
    name: 'Machine Chest Press',
    category: 'Chest',
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front Deltoids', 'Triceps'],
    purpose: 'Isolate the pectoral muscles safely under a fixed path.',
    instructions: [
      'Adjust the seat height so the handles align with your mid-to-lower chest.',
      'Keep your feet flat on the floor, upper back pressed against the pad, and shoulders retracted.',
      'Grasp handles and push forward until arms are extended but not locked.',
      'Slowly return to the start position, feeling a stretch in the chest.'
    ],
    commonMistakes: [
      'Letting shoulders roll forward off the back pad.',
      'Using a partial range of motion.',
      'Allowing the weight stack to slam down between reps.'
    ],
    alternatives: ['Incline Dumbbell Press', 'Incline Machine Press', 'Cable Fly']
  },
  {
    id: 'cable-fly',
    name: 'Cable Fly',
    category: 'Chest',
    primaryMuscles: ['Chest'],
    secondaryMuscles: ['Front Deltoids'],
    purpose: 'Maintain continuous tension on the chest, focusing on the contraction.',
    instructions: [
      'Set the pulleys at shoulder height and grab both handles.',
      'Step forward to create tension, with a slight bend in your elbows.',
      'Bring your hands together in a wide arc in front of your chest.',
      'Squeeze your chest muscles at the peak contraction before slowly returning.'
    ],
    commonMistakes: [
      'Bending the elbows too much (turning it into a press).',
      'Leaning too far forward or using momentum.',
      'Letting hands go behind the shoulder line at the start.'
    ],
    alternatives: ['Dumbbell Fly', 'Machine Chest Press']
  },
  {
    id: 'incline-machine-press',
    name: 'Incline Machine Press',
    category: 'Chest',
    primaryMuscles: ['Upper Chest'],
    secondaryMuscles: ['Front Deltoids', 'Triceps'],
    purpose: 'Target the upper chest without having to stabilize free weights.',
    instructions: [
      'Adjust seat height so the handles sit just below collarbone level.',
      'Press handles up/outwards following the machine track.',
      'Keep shoulder blades retracted and chest up throughout the movement.',
      'Control the eccentric phase back to the starting stretch position.'
    ],
    commonMistakes: [
      'Not maintaining shoulder blade retraction.',
      'Allowing elbows to flare up excessively.'
    ],
    alternatives: ['Incline Dumbbell Press', 'Machine Chest Press']
  },

  // --- SHOULDERS ---
  {
    id: 'db-lateral-raise',
    name: 'Dumbbell Lateral Raise',
    category: 'Shoulders',
    primaryMuscles: ['Lateral Deltoids'],
    secondaryMuscles: ['Trapezius'],
    purpose: 'Develop the side deltoids to create shoulder width.',
    instructions: [
      'Stand tall holding dumbbells at your sides, chest out, shoulders back.',
      'Slightly lean forward and bend your elbows slightly.',
      'Raise dumbbells out to the sides in a wide arc until arms are parallel to the floor.',
      'Control the descent back to the starting position.'
    ],
    commonMistakes: [
      'Using momentum or swinging the body.',
      'Leading the movement with the hands rather than the elbows.',
      'Shrugging the neck (engaging traps too much).'
    ],
    alternatives: ['Cable Y Raise', 'Machine Shoulder Press']
  },
  {
    id: 'overhead-press',
    name: 'Overhead Press',
    category: 'Shoulders',
    primaryMuscles: ['Front Deltoids'],
    secondaryMuscles: ['Triceps', 'Upper Chest', 'Core'],
    purpose: 'Build general upper body pressing power and shoulder density.',
    instructions: [
      'Set a barbell on a rack at upper chest height. Rest bar on front shoulders.',
      'Keep legs locked, core braced, glutes squeezed.',
      'Press the bar straight up overhead, moving your face back to let the bar pass.',
      'Lock out arms at the top, pushing your head slightly forward through the "window".',
      'Lower the bar back to your shoulders under control.'
    ],
    commonMistakes: [
      'Arching the lower back excessively.',
      'Not locking out the elbows at the top.',
      'Bending the knees to press (turning it into a push press).'
    ],
    alternatives: ['Machine Shoulder Press', 'Incline Dumbbell Press']
  },
  {
    id: 'machine-shoulder-press',
    name: 'Machine Shoulder Press',
    category: 'Shoulders',
    primaryMuscles: ['Front Deltoids'],
    secondaryMuscles: ['Triceps', 'Lateral Deltoids'],
    purpose: 'Develop shoulder power and size with minimal stabilization requirement.',
    instructions: [
      'Adjust the seat so the handles align with your ears or chin.',
      'Grasp handles and push upwards, extending arms fully without locking.',
      'Keep your core tight and back flat against the pad.',
      'Control the handles back down to the starting depth.'
    ],
    commonMistakes: [
      'Letting the lower back arch away from the pad.',
      'Allowing elbows to flare backwards.'
    ],
    alternatives: ['Overhead Press', 'Incline Dumbbell Press']
  },
  {
    id: 'cable-y-raise',
    name: 'Cable Y Raise',
    category: 'Shoulders',
    primaryMuscles: ['Lateral Deltoids'],
    secondaryMuscles: ['Lower Trapezius', 'Rear Deltoids'],
    purpose: 'Target lateral delts and lower traps through a continuous line of resistance.',
    instructions: [
      'Set double low cables, cross them, and hold left handle in right hand (and vice versa).',
      'Raise arms up and out at roughly a 45-degree angle (forming a "Y" shape).',
      'Squeeze the side shoulders at the top, then slowly lower to the crossed start position.'
    ],
    commonMistakes: [
      'Using a weight that causes shrugging.',
      'Standing too close or too far from the machine.'
    ],
    alternatives: ['Dumbbell Lateral Raise']
  },
  {
    id: 'rear-delt-fly',
    name: 'Rear Delt Fly',
    category: 'Shoulders',
    primaryMuscles: ['Rear Deltoids'],
    secondaryMuscles: ['Trapezius', 'Rhomboids'],
    purpose: 'Target the rear shoulders for shoulder health and a complete aesthetic look.',
    instructions: [
      'Adjust fly machine handles backward or sit bent forward holding light dumbbells.',
      'Keep chest pressed against seat pad if using machine.',
      'Fly arms back in a wide arc, leading with the elbows.',
      'Squeeze the back of your shoulders at the peak, resisting the return path.'
    ],
    commonMistakes: [
      'Using too much weight and pulling with the back/lats.',
      'Bending elbows too much.'
    ],
    alternatives: ['Cable Y Raise', 'Chest Supported Row']
  },

  // --- LEGS ---
  {
    id: 'hack-squat',
    name: 'Hack Squat',
    category: 'Legs',
    primaryMuscles: ['Quadriceps'],
    secondaryMuscles: ['Glutes', 'Hamstrings'],
    purpose: 'Maximize quad recruitment under high stability.',
    instructions: [
      'Position shoulders and back flat against the machine pads.',
      'Place feet shoulder-width apart on the platform.',
      'Release safety handles and lower yourself down until thighs are past parallel.',
      'Drive through the heels to push back up, avoiding knee lockout.'
    ],
    commonMistakes: [
      'Lifting heels off the platform.',
      'Stopping short of parallel depth.',
      'Letting knees cave inward.'
    ],
    alternatives: ['Smith Squat', 'Leg Extension']
  },
  {
    id: 'smith-squat',
    name: 'Smith Squat',
    category: 'Legs',
    primaryMuscles: ['Quadriceps'],
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Core'],
    purpose: 'Build leg muscle with a fixed plane of balance.',
    instructions: [
      'Position the barbell across your upper back/traps.',
      'Place feet slightly forward from your hips to target the quads.',
      'Rotate bar to unhook, then squat down until thighs are parallel.',
      'Drive back up to the starting position.'
    ],
    commonMistakes: [
      'Placing feet too far back, putting pressure on knees.',
      'Not squatting deep enough.'
    ],
    alternatives: ['Hack Squat', 'Leg Extension']
  },
  {
    id: 'romanian-deadlift',
    name: 'Romanian Deadlift',
    category: 'Legs',
    primaryMuscles: ['Hamstrings'],
    secondaryMuscles: ['Glutes', 'Lower Back', 'Erectors'],
    purpose: 'Strengthen the posterior chain through hip hinge loading.',
    instructions: [
      'Stand holding dumbbells or a barbell at hip level, feet shoulder-width.',
      'Push your hips backward, keeping a micro-bend in the knees.',
      'Slide the weights down your thighs, keeping your back flat and chest up.',
      'Stop when you feel a deep stretch in hamstrings, drive hips forward to stand.'
    ],
    commonMistakes: [
      'Rounding the lower back (extremely risky).',
      'Bending the knees too much (turns into a regular squat).',
      'Looking up instead of keeping neck neutral.'
    ],
    alternatives: ['Lying Leg Curl', 'Seated Leg Curl']
  },
  {
    id: 'hip-thrust',
    name: 'Hip Thrust',
    category: 'Legs',
    primaryMuscles: ['Glutes'],
    secondaryMuscles: ['Hamstrings'],
    purpose: 'Isolate the glutes with maximum tension in the shortened position.',
    instructions: [
      'Place your upper back against a bench and a padded bar/dumbbell on your lap.',
      'Keep feet flat, knees at 90 degrees at the top of the movement.',
      'Drive hips up, squeezing glutes hard, keeping chin tucked down.',
      'Lower hips back down under control.'
    ],
    commonMistakes: [
      'Arching lower back instead of hinging hips.',
      'Heels lifting off the ground.',
      'Not squeezing at the top.'
    ],
    alternatives: ['Romanian Deadlift', 'Hack Squat']
  },
  {
    id: 'lying-leg-curl',
    name: 'Lying Leg Curl',
    category: 'Legs',
    primaryMuscles: ['Hamstrings'],
    secondaryMuscles: ['Calves'],
    purpose: 'Isolate the hamstrings through knee flexion.',
    instructions: [
      'Lie face down on the machine, positioning the roller pad just below calf muscles.',
      'Grasp handles and keep your hips flat on the pad.',
      'Curl the weight up toward your glutes, keeping movement controlled.',
      'Slowly return to the start position.'
    ],
    commonMistakes: [
      'Hips lifting off the bench to assist.',
      'Jerking or swinging the weight.'
    ],
    alternatives: ['Seated Leg Curl', 'Romanian Deadlift']
  },
  {
    id: 'seated-leg-curl',
    name: 'Seated Leg Curl',
    category: 'Legs',
    primaryMuscles: ['Hamstrings'],
    secondaryMuscles: ['Calves'],
    purpose: 'Isolate the hamstrings in a seated position where they are pre-stretched.',
    instructions: [
      'Sit in machine, back supported, thigh pad locked tightly on your legs.',
      'Position leg roller just below your calves.',
      'Curl the roller downwards and backwards under the seat.',
      'Resist the weight on the way up, stretching fully.'
    ],
    commonMistakes: [
      'Not adjusting the thigh pad tightly enough.',
      'Partial range of motion.'
    ],
    alternatives: ['Lying Leg Curl', 'Romanian Deadlift']
  },
  {
    id: 'leg-extension',
    name: 'Leg Extension',
    category: 'Legs',
    primaryMuscles: ['Quadriceps'],
    secondaryMuscles: [],
    purpose: 'Isolate the quads, particularly the rectus femoris.',
    instructions: [
      'Sit in machine, lower pad resting on top of ankles.',
      'Grasp side handles and fully extend knees up.',
      'Pause and squeeze quads at lockout, then lower under total control.'
    ],
    commonMistakes: [
      'Letting the weight plates crash at the bottom.',
      'Using momentum.'
    ],
    alternatives: ['Hack Squat', 'Smith Squat']
  },
  {
    id: 'standing-calf-raise',
    name: 'Standing Calf Raise',
    category: 'Legs',
    primaryMuscles: ['Gastrocnemius (Calves)'],
    secondaryMuscles: [],
    purpose: 'Build calf size and ankle strength.',
    instructions: [
      'Stand on a platform with the balls of your feet, heels hanging off.',
      'Lower heels as far as possible to feel a deep calf stretch.',
      'Push up through the big toe to raise heels as high as possible.',
      'Hold peak squeeze for a count before lowering.'
    ],
    commonMistakes: [
      'Bouncing or skipping the stretch phase.',
      'Bending the knees (shifts focus away from gastrocnemius).'
    ],
    alternatives: ['Seated Calf Raise']
  },
  {
    id: 'seated-calf-raise',
    name: 'Seated Calf Raise',
    category: 'Legs',
    primaryMuscles: ['Soleus (Calves)'],
    secondaryMuscles: [],
    purpose: 'Target the soleus muscle under the calf.',
    instructions: [
      'Sit on machine with pad across lower thighs, balls of feet on step.',
      'Lower heels fully to get a deep calf stretch.',
      'Press up through the toes, lift weight, and hold the contraction.'
    ],
    commonMistakes: [
      'Bouncing the load.',
      'Partial reps.'
    ],
    alternatives: ['Standing Calf Raise']
  },

  // --- BACK ---
  {
    id: 'pull-ups',
    name: 'Pull-Ups',
    category: 'Back',
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Upper Back', 'Rear Deltoids'],
    purpose: 'Ultimate upper body pulling movement for back width and arm strength.',
    instructions: [
      'Hang from a pull-up bar with an overhand grip, slightly wider than shoulder-width.',
      'Depress your shoulders and pull yourself up by driving your elbows down.',
      'Get your chin over the bar, squeezing your lats.',
      'Lower yourself slowly back to a dead hang.'
    ],
    commonMistakes: [
      'Using a kicking/kipping motion (reduces muscle tension).',
      'Not completing a full range of motion.',
      'Shoulders shrugging at the top.'
    ],
    alternatives: ['Lat Pulldown', 'Chest Supported Row']
  },
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    category: 'Back',
    primaryMuscles: ['Lats'],
    secondaryMuscles: ['Biceps', 'Rhomboids', 'Rear Deltoids'],
    purpose: 'Isolate the latissimus dorsi safely with load adjustment.',
    instructions: [
      'Sit at pulldown station and adjust knee pad.',
      'Grip the bar slightly wider than shoulder-width, palms forward.',
      'Pull the bar down to your upper chest while leaning slightly back.',
      'Control the bar back up to the starting position.'
    ],
    commonMistakes: [
      'Pulling the bar behind the neck.',
      'Leaning too far back and using bodyweight momentum.'
    ],
    alternatives: ['Pull-Ups', 'Cable Row']
  },
  {
    id: 'chest-supported-row',
    name: 'Chest Supported Row',
    category: 'Back',
    primaryMuscles: ['Upper Back', 'Rhomboids'],
    secondaryMuscles: ['Lats', 'Rear Deltoids', 'Biceps'],
    purpose: 'Build mid-back thickness without lower back fatigue.',
    instructions: [
      'Adjust chest pad so handles are at arm length.',
      'Press chest firmly against pad and pull handles backward.',
      'Drive elbows behind torso, squeezing shoulder blades together.',
      'Control the extension back out.'
    ],
    commonMistakes: [
      'Lifting chest off the pad.',
      'Using biceps rather than back muscles to pull.'
    ],
    alternatives: ['Cable Row', 'Pull-Ups']
  },
  {
    id: 'cable-row',
    name: 'Cable Row',
    category: 'Back',
    primaryMuscles: ['Lats', 'Mid-Back'],
    secondaryMuscles: ['Biceps', 'Rear Deltoids', 'Erectors'],
    purpose: 'Develop back thickness with constant tension.',
    instructions: [
      'Sit at row station, feet on footrests, knees slightly bent.',
      'Grasp handle, push back to upright sitting posture.',
      'Pull handle to lower stomach, squeezing lats and mid back.',
      'Return handle under control, letting shoulders stretch forward slightly.'
    ],
    commonMistakes: [
      'Swinging torso back and forth.',
      'Rounding the lower back.'
    ],
    alternatives: ['Chest Supported Row', 'Lat Pulldown']
  },

  // --- ARMS ---
  {
    id: 'rope-tricep-pushdown',
    name: 'Rope Tricep Pushdown',
    category: 'Arms',
    primaryMuscles: ['Triceps'],
    secondaryMuscles: [],
    purpose: 'Develop triceps size and elbow lock power.',
    instructions: [
      'Attach a rope to a high pulley. Stand close, elbows at sides.',
      'Push rope down, spreading the ends at the bottom lockout.',
      'Squeeze triceps, then return slowly to starting elbow bend.'
    ],
    commonMistakes: [
      'Elbows flare outwards or move forward/backward.',
      'Leaning bodyweight onto the rope.'
    ],
    alternatives: ['Overhead Tricep Extension']
  },
  {
    id: 'overhead-tricep-extension',
    name: 'Overhead Tricep Extension',
    category: 'Arms',
    primaryMuscles: ['Triceps (Long Head)'],
    secondaryMuscles: [],
    purpose: 'Target the long head of the triceps in a stretched position.',
    instructions: [
      'Stand holding a dumbbell with both hands overhead or set low cable.',
      'Keeping upper arms vertical and close to ears, bend elbows to lower weight behind head.',
      'Extend elbows to return to overhead lockout.'
    ],
    commonMistakes: [
      'Letting elbows flare wide out to the sides.',
      'Lower back arching excessively.'
    ],
    alternatives: ['Rope Tricep Pushdown']
  },
  {
    id: 'incline-db-curl',
    name: 'Incline Dumbbell Curl',
    category: 'Arms',
    primaryMuscles: ['Biceps'],
    secondaryMuscles: ['Brachialis'],
    purpose: 'Put the biceps under a maximum stretch for optimal growth.',
    instructions: [
      'Sit on an incline bench set to 45 degrees, dumbbells hanging straight down.',
      'Keep elbows back and locked in position.',
      'Curl dumbbells up, supinating (rotating) wrists at top.',
      'Slowly lower to full stretch.'
    ],
    commonMistakes: [
      'Swinging elbows forward (shifts load to front delt).',
      'Failing to reach full extension at the bottom.'
    ],
    alternatives: ['Hammer Curl', 'Reverse Curl']
  },
  {
    id: 'hammer-curl',
    name: 'Hammer Curl',
    category: 'Arms',
    primaryMuscles: ['Brachioradialis', 'Brachialis'],
    secondaryMuscles: ['Biceps'],
    purpose: 'Build upper forearm mass and thicker biceps.',
    instructions: [
      'Stand holding dumbbells with palms facing each other (neutral grip).',
      'Keep elbows fixed at sides and curl weights up.',
      'Squeeze at the top, then slowly lower.'
    ],
    commonMistakes: [
      'Swinging the body to lift the weight.',
      'Not fully extending arms.'
    ],
    alternatives: ['Incline Dumbbell Curl', 'Reverse Curl']
  },
  {
    id: 'reverse-curl',
    name: 'Reverse Curl',
    category: 'Arms',
    primaryMuscles: ['Forearms', 'Brachioradialis'],
    secondaryMuscles: ['Biceps'],
    purpose: 'Strengthen forearms, wrist stability, and brachioradialis.',
    instructions: [
      'Hold barbell or dumbbells with an overhand (pronated) grip.',
      'Keeping elbows tucked, curl the bar up toward shoulders.',
      'Lower under control to starting stretch.'
    ],
    commonMistakes: [
      'Lifting elbows up at the top.',
      'Using wrists to flick the weight.'
    ],
    alternatives: ['Reverse Wrist Curl', 'Hammer Curl']
  },
  {
    id: 'reverse-wrist-curl',
    name: 'Reverse Wrist Curl',
    category: 'Arms',
    primaryMuscles: ['Wrist Extensors'],
    secondaryMuscles: [],
    purpose: 'Build direct wrist extensor strength.',
    instructions: [
      'Rest forearms on a bench or your thighs, holding a light barbell, palms down.',
      'Let wrists hang off edge, then extend wrists to raise bar.',
      'Lower weight under control back to stretch position.'
    ],
    commonMistakes: [
      'Using a weight that is too heavy (causes wrist strain).',
      'Using full arm movement.'
    ],
    alternatives: ['Reverse Curl']
  },

  // --- CORE & NECK ---
  {
    id: 'cable-crunch',
    name: 'Cable Crunch',
    category: 'Core',
    primaryMuscles: ['Rectus Abdominis'],
    secondaryMuscles: [],
    purpose: 'Overload the abdominal muscles through weighted flexion.',
    instructions: [
      'Kneel below a high cable pulley with a rope attachment.',
      'Hold rope at sides of head. Flex hips slightly and keep them locked.',
      'Contract abs, drawing elbows down toward thighs in a crunch.',
      'Slowly return to upright torso stretch.'
    ],
    commonMistakes: [
      'Using hip flexors instead of abs (moving hips back and forth).',
      'Pulling with the arms/hands.'
    ],
    alternatives: ['Hanging Leg Raise', 'Ab Wheel']
  },
  {
    id: 'hanging-leg-raise',
    name: 'Hanging Leg Raise',
    category: 'Core',
    primaryMuscles: ['Lower Abs', 'Hip Flexors'],
    secondaryMuscles: ['Forearms (Grip)'],
    purpose: 'Target lower abs and improve grip strength.',
    instructions: [
      'Hang from a pull-up bar, body straight.',
      'Raise legs up to 90 degrees, keeping them straight if possible, or bend knees.',
      'Control the descent to avoid swinging.'
    ],
    commonMistakes: [
      'Swinging back and forth.',
      'Using leg weight momentum.'
    ],
    alternatives: ['Cable Crunch', 'Ab Wheel']
  },
  {
    id: 'ab-wheel',
    name: 'Ab Wheel',
    category: 'Core',
    primaryMuscles: ['Core', 'Rectus Abdominis'],
    secondaryMuscles: ['Triceps', 'Lats'],
    purpose: 'Train core anti-extension strength.',
    instructions: [
      'Kneel on the floor with your hands on the ab roller.',
      'Brace core and slowly roll forward, keeping hips tucked.',
      'Roll out as far as possible without arching lower back.',
      'Contract abs to pull yourself back to start.'
    ],
    commonMistakes: [
      'Arching or dipping the lower back (very dangerous).',
      'Pulling back with hip flexors rather than core.'
    ],
    alternatives: ['Plank', 'Hanging Leg Raise']
  },
  {
    id: 'plank',
    name: 'Plank',
    category: 'Core',
    primaryMuscles: ['Transverse Abdominis', 'Core'],
    secondaryMuscles: ['Shoulders', 'Glutes'],
    purpose: 'Develop baseline core endurance and stability.',
    instructions: [
      'Place forearms on the floor, elbows under shoulders.',
      'Extend legs straight back, resting on toes. Keep body in a straight line.',
      'Squeeze glutes, quads, and pull belly button in. Hold.'
    ],
    commonMistakes: [
      'Hips sagging down or lifting up high.',
      'Holding breath.'
    ],
    alternatives: ['Ab Wheel', 'Cable Crunch']
  },
  {
    id: 'neck-flexion-extension',
    name: 'Neck Flexion / Extension',
    category: 'Neck',
    primaryMuscles: ['Neck Extensors', 'Sternocleidomastoid'],
    secondaryMuscles: [],
    purpose: 'Strengthen neck muscles for safety and size.',
    instructions: [
      'Lie face down (extension) or face up (flexion) on a flat bench, head off the edge.',
      'Place a light weight plate wrapped in a towel on back or front of head.',
      'Slowly nod your head down, then lift it back up through a full comfortable range of motion.'
    ],
    commonMistakes: [
      'Using a weight that is too heavy (critical safety hazard).',
      'Jerking or rapid movement.'
    ],
    alternatives: ['Plank']
  }
];

export const INITIAL_TEMPLATES: WorkoutTemplate[] = [
  // WEEK A
  {
    id: 'week-a-mon',
    name: 'Upper Chest, Shoulders, Arms (Week A)',
    weekType: 'A',
    dayOfWeek: 'Monday',
    focus: 'Hypertrophy upper body focus',
    exercises: [
      { exerciseId: 'incline-db-press', targetSets: 3, targetRepRange: '8-12', restSeconds: 90 },
      { exerciseId: 'machine-chest-press', targetSets: 3, targetRepRange: '10-15', restSeconds: 90 },
      { exerciseId: 'cable-fly', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'db-lateral-raise', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'rope-tricep-pushdown', targetSets: 3, targetRepRange: '10-15', restSeconds: 60 },
      { exerciseId: 'overhead-tricep-extension', targetSets: 3, targetRepRange: '10-15', restSeconds: 60 },
      { exerciseId: 'incline-db-curl', targetSets: 3, targetRepRange: '10-12', restSeconds: 60 }
    ]
  },
  {
    id: 'week-a-wed',
    name: 'Legs & Core (Week A)',
    weekType: 'A',
    dayOfWeek: 'Wednesday',
    focus: 'Leg hypertrophy & posterior chain focus',
    exercises: [
      { exerciseId: 'hack-squat', targetSets: 3, targetRepRange: '8-12', restSeconds: 120 },
      { exerciseId: 'romanian-deadlift', targetSets: 3, targetRepRange: '8-12', restSeconds: 120 },
      { exerciseId: 'hip-thrust', targetSets: 3, targetRepRange: '10-15', restSeconds: 90 },
      { exerciseId: 'lying-leg-curl', targetSets: 3, targetRepRange: '10-12', restSeconds: 90 },
      { exerciseId: 'standing-calf-raise', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'cable-crunch', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'hanging-leg-raise', targetSets: 3, targetRepRange: '10-15', restSeconds: 60 }
    ]
  },
  {
    id: 'week-a-fri',
    name: 'Back, Arms & Neck (Week A)',
    weekType: 'A',
    dayOfWeek: 'Friday',
    focus: 'Back width, thickness, arm & neck growth',
    exercises: [
      { exerciseId: 'pull-ups', targetSets: 3, targetRepRange: '8-12', restSeconds: 90 },
      { exerciseId: 'lat-pulldown', targetSets: 3, targetRepRange: '10-15', restSeconds: 90 },
      { exerciseId: 'chest-supported-row', targetSets: 3, targetRepRange: '8-12', restSeconds: 90 },
      { exerciseId: 'rear-delt-fly', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'hammer-curl', targetSets: 3, targetRepRange: '10-15', restSeconds: 60 },
      { exerciseId: 'reverse-curl', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'neck-flexion-extension', targetSets: 3, targetRepRange: '15-20', restSeconds: 60 }
    ]
  },

  // WEEK B
  {
    id: 'week-b-mon',
    name: 'Shoulders, Upper Chest, Triceps (Week B)',
    weekType: 'B',
    dayOfWeek: 'Monday',
    focus: 'Shoulder push power and triceps pump focus',
    exercises: [
      { exerciseId: 'overhead-press', targetSets: 3, targetRepRange: '8-12', restSeconds: 120 },
      { exerciseId: 'machine-shoulder-press', targetSets: 3, targetRepRange: '10-12', restSeconds: 90 },
      { exerciseId: 'db-lateral-raise', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'cable-y-raise', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'incline-machine-press', targetSets: 3, targetRepRange: '10-12', restSeconds: 90 },
      { exerciseId: 'rope-tricep-pushdown', targetSets: 3, targetRepRange: '10-15', restSeconds: 60 },
      { exerciseId: 'overhead-tricep-extension', targetSets: 3, targetRepRange: '10-15', restSeconds: 60 }
    ]
  },
  {
    id: 'week-b-wed',
    name: 'Legs, Core & Calves (Week B)',
    weekType: 'B',
    dayOfWeek: 'Wednesday',
    focus: 'Quad and calf overload & core strength',
    exercises: [
      { exerciseId: 'smith-squat', targetSets: 3, targetRepRange: '8-12', restSeconds: 120 },
      { exerciseId: 'romanian-deadlift', targetSets: 3, targetRepRange: '8-12', restSeconds: 120 },
      { exerciseId: 'seated-leg-curl', targetSets: 3, targetRepRange: '10-12', restSeconds: 90 },
      { exerciseId: 'leg-extension', targetSets: 3, targetRepRange: '12-15', restSeconds: 90 },
      { exerciseId: 'seated-calf-raise', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'ab-wheel', targetSets: 3, targetRepRange: '8-12', restSeconds: 60 },
      { exerciseId: 'plank', targetSets: 3, targetRepRange: 'Hold 60s', restSeconds: 60 }
    ]
  },
  {
    id: 'week-b-fri',
    name: 'Back, Biceps, Forearms & Core (Week B)',
    weekType: 'B',
    dayOfWeek: 'Friday',
    focus: 'Back pulling and biceps peak load focus',
    exercises: [
      { exerciseId: 'pull-ups', targetSets: 3, targetRepRange: '8-12', restSeconds: 90 },
      { exerciseId: 'lat-pulldown', targetSets: 3, targetRepRange: '10-15', restSeconds: 90 },
      { exerciseId: 'chest-supported-row', targetSets: 3, targetRepRange: '8-12', restSeconds: 90 },
      { exerciseId: 'cable-row', targetSets: 3, targetRepRange: '10-12', restSeconds: 90 },
      { exerciseId: 'incline-db-curl', targetSets: 3, targetRepRange: '10-12', restSeconds: 60 },
      { exerciseId: 'hammer-curl', targetSets: 3, targetRepRange: '10-15', restSeconds: 60 },
      { exerciseId: 'reverse-wrist-curl', targetSets: 3, targetRepRange: '12-15', restSeconds: 60 },
      { exerciseId: 'hanging-leg-raise', targetSets: 3, targetRepRange: '10-15', restSeconds: 60 }
    ]
  }
];
