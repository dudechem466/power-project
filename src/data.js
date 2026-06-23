/* ---------- PROGRAM DATA ----------
   Constants and the 7-session weekly rotation that drives the whole protocol.
   Each exercise: n=name, sc=scheme per week (1-4), note=why, how=how-to, equip=gear. */

export const START_W = 93.6;
export const TARGET_W = 85.5;
export const PAR_DAY28 = 89.5;
export const TOTAL = 28;

export const WEEK_NAME = ['', 'BLOCK 1 · FOUNDATION', 'BLOCK 2 · BUILD', 'BLOCK 3 · PEAK', 'BLOCK 4 · REALIZE'];
export const WEEK_RPE = ['', 'RPE 7', 'RPE 8', 'RPE 8–9', 'TAPER + TEST'];

/** Per-week scheme helper: S(w1, w2, w3, w4) -> { 1, 2, 3, 4 }. */
function S(a, b, c, d) { return { 1: a, 2: b, 3: c, 4: d }; }

export const SESSIONS = [
 {day:'SESSION A',tag:'GYM',min:'mg',title:'Lower Power & Drive',
  focus:'Hip drive and posterior chain — the engine behind a fast run-up and ground-up hitting power.',
  blocks:[
   ['PRIME',[
     {n:'Warm-Up Bike + Hip Mobility',sc:S('8 min','8 min','8 min','8 min'),note:'Warm the joints, don\'t tire yourself.',
      how:'5 min easy on a bike or rower. Then 10 leg swings each leg (front-to-back, then side-to-side), 10 slow bodyweight squats, and 20 ankle rocks (knee over toes).',equip:'Stationary bike or rower'}]],
   ['STRENGTH',[
     {n:'Back Squat',sc:S('4×6','4×6 +load','5×5','4×3 heavy'),note:'Drive through the heels — your bowling-stride power.',
      how:'Bar resting on your upper back, feet shoulder-width. Brace your core, push your hips back and bend your knees until your thighs are parallel to the floor, then drive up through your heels. Chest stays up throughout.',equip:'Barbell + squat rack'},
     {n:'Romanian Deadlift',sc:S('3×10','4×8','4×8','3×8'),note:'Hamstrings = front-foot block & deceleration.',
      how:'Hold a barbell at your thighs, slight knee bend, flat back. Push your hips backward and slide the bar down the front of your legs until you feel a hamstring stretch, then drive your hips forward to stand tall. Bar stays close to your legs.',equip:'Barbell (or dumbbells)'},
     {n:'Bulgarian Split Squat',sc:S('3×8/leg','3×10/leg','4×8/leg','3×8/leg'),note:'Single-leg stability for landing at the crease.',
      how:'Stand about two feet in front of a bench, rest the top of your back foot on it. Lower straight down until your front thigh is parallel to the floor, then drive up through your front heel. Finish all reps on one leg, then switch.',equip:'Bench + optional dumbbells'}]],
   ['POWER',[
     {n:'Box Jump or Broad Jump',sc:S('4×4','5×3','5×3','4×3'),note:'Pure explosive intent — not a breathing drill.',
      how:'Box jump: from a quarter-squat, swing your arms and jump onto a sturdy box, landing softly with bent knees. Step down — never jump down. Broad jump: same, but jump forward for distance. Reset fully between every rep.',equip:'Plyo box, or just open floor'}]],
   ['DURABILITY',[
     {n:'Nordic or Hamstring Curl',sc:S('3×6','3×8','3×8','3×6'),note:'Non-negotiable bowler insurance.',
      how:'Nordic: kneel with your ankles anchored (under a pad or held by a partner). Slowly lower your torso toward the floor, resisting all the way, catch yourself with your hands, push back. Too hard? Use the seated or lying hamstring curl machine instead.',equip:'Anchor/partner, or hamstring curl machine'},
     {n:'Standing Calf Raise',sc:S('3×12','3×15','3×15','3×12'),note:'Ankle stiffness for sprinting and bowling.',
      how:'Balls of your feet on a step or plate, heels hanging off. Rise up onto your toes as high as you can, pause at the top, then lower slowly until you feel a stretch.',equip:'Step or plate, optional dumbbell'},
     {n:'Hanging Leg Raise',sc:S('3×12','3×15','3×15','3×12'),note:'That\'s your hitting trunk.',
      how:'Hang from a pull-up bar. Without swinging, raise your legs until they\'re parallel to the floor (or higher), then lower them slowly under control. Brace your abs hard the whole time.',equip:'Pull-up bar'}]],
   ['FINISHER',[
     {n:'Bike or Sprint Intervals',sc:S('6×20s','8×20s','10×20s','6×20s'),note:'Brief and brutal — the fat strip.',
      how:'Go all-out for 20 seconds (bike sprint, sled push, or flat-out run), then easy or rest for 40 seconds. Repeat for the rounds listed. The 20 seconds should genuinely hurt.',equip:'Air bike, sled, or open ground'}]]
 ]},

 {day:'SESSION B',tag:'SWIM',min:'ms',title:'Endurance Swim & Shoulder Reset',
  focus:'Low-impact engine plus shoulder health — recovers the legs, builds your repeat-sprint base.',
  blocks:[
   ['WARM-UP',[
     {n:'Freestyle + Backstroke (easy)',sc:S('200m','200m','250m','200m'),note:'Loosen the shoulders.',
      how:'Swim easy and relaxed, alternating one lap of <b>freestyle</b> (front crawl) and one lap of <b>backstroke</b> (on your back, arms windmilling). No rush — this just warms you up and opens the shoulders.',equip:'None'}]],
   ['TECHNIQUE',[
     {n:'Freestyle — Catch-Up Drill',sc:S('4×50m','4×50m','6×50m','4×50m'),note:'Builds a long, clean stroke.',
      how:'Swim <b>freestyle</b>, but keep one arm stretched out in front of you. Only start pulling with that arm once your other hand has come all the way forward and "caught up" to it. This forces long, efficient strokes. Hold a kickboard out front if it helps.',equip:'None (optional kickboard)'}]],
   ['MAIN SET',[
     {n:'Freestyle Intervals',sc:S('8×50m','10×50m','6×100m','8×75m'),note:'Your main conditioning. Push, don\'t thrash.',
      how:'Swim each rep <b>freestyle</b> at a controlled-hard pace, resting about 20 seconds between reps. Breathe every 3 strokes if you can. Strong and smooth — fast, not frantic.',equip:'None (pace clock if available)'},
     {n:'Freestyle Pull — Buoy Between Legs',sc:S('4×100m','4×100m','5×100m','4×100m'),note:'Loads the lats & shoulders — exactly what bowling needs.',
      how:'Squeeze the foam <b>pull buoy</b> between your thighs so your legs float and you stop kicking. Now swim <b>freestyle using only your arms</b>. All the work goes to your back and shoulders. Grab a buoy from the pool\'s equipment rack.',equip:'Pull buoy (figure-8 foam float)'}]],
   ['COOL + CORE',[
     {n:'Freestyle Cool-Down (easy)',sc:S('200m','200m','200m','200m'),note:'Flush out.',
      how:'Swim slow, easy <b>freestyle</b> — or <b>breaststroke</b> (frog kick, sweeping arms, head up) if your shoulders are tired. Relaxed breathing, no effort.',equip:'None'},
     {n:'Plank + Side Plank',sc:S('3×45s','3×50s','3×60s','3×45s'),note:'On dry land. Anti-rotation core.',
      how:'Front plank: forearms and toes down, body in a straight line, squeeze glutes and abs, hold. Side plank: balance on one forearm, body straight and side-on, hold, then switch sides.',equip:'Mat'}]]
 ]},

 {day:'SESSION C',tag:'GYM',min:'mg',title:'Upper Strength & Rotational Power',
  focus:'Bat speed and a bullet-proof shoulder — pressing/pulling strength plus violent rotational throws.',
  blocks:[
   ['SHOULDER PRIME',[
     {n:'Band Shoulder Series',sc:S('8 min','8 min','8 min','8 min'),note:'A bowler cares for the shoulders first. Always.',
      how:'With a light resistance band: 15 pull-aparts (band in front, pull your hands apart), 15 dislocates (hold the band wide, take it from in front of you over your head to behind, and back), and 15 external rotations each arm (elbow tucked at your side, rotate your forearm outward).',equip:'Resistance band'}]],
   ['STRENGTH',[
     {n:'Bench Press (or Weighted Push-Up)',sc:S('4×8','4×6','5×5','4×4'),note:'Controlled, full range.',
      how:'Bench: lie back, grip the bar slightly wider than your shoulders, lower it under control to mid-chest, then press up. No bench? Do push-ups with a weight plate on your upper back. Keep elbows about 45° from your body.',equip:'Barbell + bench (or floor + plate)'},
     {n:'Pull-Up (or Lat Pulldown)',sc:S('4×8','4×8','4×6 wtd','3×8'),note:'Lats power your pull shots and bowling pull-down.',
      how:'Pull-up: hang from the bar with palms facing away, pull your chest up toward the bar, lower all the way down. Can\'t do them yet? Use the lat pulldown machine — pull the bar down to your upper chest, control it back up.',equip:'Pull-up bar or lat pulldown machine'},
     {n:'Landmine Press',sc:S('3×8/side','3×8/side','3×6/side','3×8/side'),note:'Shoulder-safe overhead pressing.',
      how:'Wedge one end of a barbell into a corner (or a landmine holder). Hold the free end at your shoulder and press it up and slightly forward at an angle, then lower. One arm at a time. Far kinder to the shoulder than straight overhead.',equip:'Barbell wedged in a corner/landmine'}]],
   ['ROTATIONAL POWER',[
     {n:'Med-Ball Rotational Throw',sc:S('4×5/side','4×6/side','5×5/side','4×5/side'),note:'THE power-hitting builder. Throw with intent.',
      how:'Stand side-on to a solid wall, holding a medicine ball at waist height. Load onto your back hip, then rotate explosively through your hips and core and throw the ball hard into the wall. Catch the rebound, reset, repeat. Drive from the ground up, like a big shot.',equip:'Medicine ball + solid wall'}]],
   ['ACCESSORY + CARE',[
     {n:'One-Arm Dumbbell Row',sc:S('3×10/side','3×10/side','3×8/side','3×10/side'),note:'Back thickness and pulling strength.',
      how:'Put one knee and one hand on a bench, other foot on the floor, dumbbell hanging in your free hand. Pull the dumbbell up to your hip, squeeze your back at the top, lower slowly. Switch sides.',equip:'Dumbbell + bench'},
     {n:'Face Pull + External Rotation',sc:S('3×15','3×15','3×15','3×15'),note:'Rotator-cuff insurance for pace.',
      how:'Face pull: set a cable or band at face height, pull the rope toward your face with your elbows high and wide. External rotation: elbow tucked at your side, rotate your forearm outward against a band. Light weight, clean reps.',equip:'Cable or resistance band'},
     {n:'Wrist Curl + Farmer Carry',sc:S('3 sets','3 sets','3 sets','3 sets'),note:'Grip = bat control and ball grip.',
      how:'Wrist curls: rest your forearms on your thighs holding a bar or dumbbells, curl the weight up using only your wrists. Farmer carry: pick up a heavy dumbbell in each hand and walk 20–30m standing tall.',equip:'Dumbbells or barbell'}]],
   ['FINISHER',[
     {n:'Battle Rope or Row Intervals',sc:S('4×20s','5×20s','6×20s','4×20s'),note:'Conditioning capstone.',
      how:'20 seconds all-out — slam battle ropes alternating arms, or row hard — then rest until your breathing settles. Repeat for the rounds listed.',equip:'Battle ropes or rower'}]]
 ]},

 {day:'SESSION D',tag:'CRICKET',min:'mc',title:'Cricket Lab: Power & Pace',
  focus:'Skill day. Translate the gym into the game — range hitting, bowling mechanics, repeat-sprint engine.',
  blocks:[
   ['PRIME',[
     {n:'Dynamic Warm-Up + Arm Care',sc:S('10 min','10 min','10 min','10 min'),note:'Never bowl cold.',
      how:'Light jog, then dynamic stretches (leg swings, walking lunges, arm circles). Build your bowling arm up gradually with easy throws and slow run-throughs before you go anywhere near full pace.',equip:'None'}]],
   ['POWER HITTING',[
     {n:'Weighted-Bat Swings',sc:S('3×10','3×10','3×12','3×10'),note:'Then your normal bat feels light and fast.',
      how:'Take controlled practice swings with a weighted bat (or two bats held together), driving the swing from your hips, for the reps listed. Then pick up your match bat — it\'ll feel noticeably lighter and quicker.',equip:'Weighted bat (or 2 bats)'},
     {n:'Range Hitting (hip-drive focus)',sc:S('20 balls','24 balls','28 balls','20 balls'),note:'Power comes from the ground, not the arms.',
      how:'Off throwdowns, a feeder, or a bowling machine, hit balls while focusing on loading your back hip and firing through the line of the ball. Aim for clean, powerful contact — quality over wild swinging.',equip:'Bat + feeder / machine / partner'}]],
   ['BOWLING',[
     {n:'Run-Through + Target Bowling',sc:S('4 overs','5 overs','6 overs','4 sharp overs'),note:'Quality reps, not just volume.',
      how:'Bowl the listed overs at a target (a cone or mark on a good length). Focus on a smooth, repeatable run-up and getting your front shoulder and hips working in sequence — hip-shoulder separation is where pace comes from.',equip:'Ball + stumps or target'}]],
   ['ENGINE',[
     {n:'Between-Wicket Sprints (22 yards)',sc:S('10 reps','12 reps','14 reps','10 reps'),note:'This builds the fast fourth spell.',
      how:'Sprint a full pitch length (22 yards), turn hard, sprint back if you like. Rest about 25 seconds, then repeat for the reps listed. This is your repeat-sprint engine for running between the wickets and bowling late in an innings.',equip:'Open space (bat optional)'}]],
   ['FINISHER',[
     {n:'Pallof Press + Cable Chop',sc:S('3×12/side','3×12/side','3×14/side','3×12/side'),note:'Trunk armour — anti-rotation + rotation.',
      how:'Pallof press: stand side-on to a cable or band at chest height, hold the handle at your chest and press it straight out in front, resisting the pull that wants to twist you. Cable chop: pull the cable diagonally across your body, high-to-low and low-to-high.',equip:'Cable or resistance band'}]]
 ]},

 {day:'SESSION E',tag:'GYM',min:'mg',title:'Full-Body Explosive & Speed',
  focus:'Speed-strength. Move heavy things fast and sprint — the run-up gear and total-body power.',
  blocks:[
   ['PRIME',[
     {n:'Plyo Prep + Build-Up Runs',sc:S('8 min','8 min','8 min','8 min'),note:'Primes the nervous system to move fast.',
      how:'Dynamic stretches, then pogo hops (small, fast, stiff-ankle bounces), A-skips (exaggerated marching skip), and 2–3 build-up runs where you accelerate from a jog up to about 80% over 30m.',equip:'None'}]],
   ['EXPLOSIVE STRENGTH',[
     {n:'Trap-Bar Deadlift (or Hang High Pull)',sc:S('5×3','5×3 +load','6×2 heavy','4×3'),note:'Total-body power = run-up acceleration.',
      how:'Trap-bar deadlift: stand inside the hex bar, grip the handles, flat back, then drive through the floor to stand up as fast and powerfully as you can. Lower under control. No trap bar? Hang high pull: from a barbell at your thighs, explosively shrug and pull it up to chest height with your elbows leading.',equip:'Trap (hex) bar, or barbell'},
     {n:'Push Press',sc:S('4×5','4×5','5×3','3×3'),note:'The leg drive is the whole point.',
      how:'Bar resting on the front of your shoulders. Dip slightly at the knees, then explosively drive up with your legs and use that momentum to press the bar overhead. Lower it back to your shoulders and repeat.',equip:'Barbell'}]],
   ['SPEED-STRENGTH',[
     {n:'Trap-Bar or Vertical Jump',sc:S('4×3','4×3','4×3','4×3'),note:'Light load, maximum bar speed.',
      how:'With a light load in the trap bar (or light dumbbells in your hands), dip and explode straight up off the floor, landing soft. If loading feels clumsy, just do max-effort vertical jumps. Speed is the goal, not weight.',equip:'Trap bar or light dumbbells'},
     {n:'Med-Ball Slam',sc:S('4×8','4×10','5×8','4×8'),note:'Violent, full-body, core-driven.',
      how:'Hold a slam ball overhead, then slam it into the floor as hard as you can using your whole body. Catch the bounce or pick it back up, and repeat. Aggressive every rep.',equip:'Slam ball / medicine ball'}]],
   ['SPEED',[
     {n:'Sprints (30–40m)',sc:S('6×30m','8×30m','8×40m','6×30m'),note:'Builds your bowling run-up speed.',
      how:'Sprint the listed distance at near-maximum effort, then walk back slowly for full recovery before the next one. Full recovery matters — these are about top speed, not fatigue. No space? Hard bike sprints work.',equip:'Open space (or bike)'}]],
   ['FINISHER',[
     {n:'Kettlebell Swing + Burpee Circuit',sc:S('3 rounds','3 rounds','4 rounds','3 rounds'),note:'Earn the weekend.',
      how:'15 kettlebell swings (hinge at your hips and snap them forward to swing the bell to chest height — power from the hips, arms just guide it), then 10 burpees. That\'s one round. Rest as needed between rounds.',equip:'Kettlebell'}]]
 ]},

 {day:'SESSION F',tag:'BADMINTON',min:'ms',title:'Badminton: Footwork & React',
  focus:'Reactive agility that doubles as fielding sharpness — high fun, high burn, low nervous-system cost.',
  blocks:[
   ['WARM-UP',[
     {n:'Footwork Ladder',sc:S('8 min','8 min','8 min','8 min'),note:'Stay light on the balls of your feet.',
      how:'Using an agility ladder (or imaginary lines on the floor), run quick-feet drills: in-in-out-out, lateral side-steps, and single-foot quick steps. Light and fast, not heavy.',equip:'Agility ladder (optional)'}]],
   ['PLAY',[
     {n:'Match / Rally Play',sc:S('45 min','60 min','75 min','60 min'),note:'Chase everything — it\'s reactive cricket movement.',
      how:'Play singles or doubles and genuinely chase every shuttle. The explosive lunges and constant direction changes are exactly the reactive movement that sharpens your fielding range and crease work.',equip:'Racket + shuttles + partner'}]],
   ['SHARPEN',[
     {n:'Shadow Footwork Drills',sc:S('3×1 min','3×1 min','4×1 min','3×1 min'),note:'Explode back to the centre each time.',
      how:'No shuttle. Move to all four corners of the court as if returning shots — fast and reactive — for the time listed, exploding back to the middle between each. Imagine the rally.',equip:'None'}]],
   ['COOL',[
     {n:'Mobility Flow',sc:S('10 min','10 min','10 min','10 min'),note:'Cool the engine down.',
      how:'Easy stretches for your hips, calves, and shoulders. Slow and relaxed.',equip:'None'}]]
 ]},

 {day:'SESSION G',tag:'RECOVERY',min:'mc',title:'Recovery & Shoulder Care',
  focus:'Mandatory. This is where muscle is protected and adaptation banks. Earn next week.',
  blocks:[
   ['FLUSH',[
     {n:'Easy Freestyle Swim or Walk',sc:S('800m / 45min','900m / 45min','1000m / 45min','800m / 45min'),note:'Finish fresher, not tired.',
      how:'Very easy <b>freestyle</b> swimming, or a brisk walk. The whole point is to gently flush your legs and boost recovery — keep the effort genuinely light.',equip:'None'}]],
   ['MOBILITY',[
     {n:'Full Mobility Flow',sc:S('20 min','20 min','20 min','20 min'),note:'Move slowly through comfortable ranges.',
      how:'Spend time on hip openers, thoracic (upper-back) rotations, shoulder circles, and ankle mobility. Slow and controlled, never forcing a stretch.',equip:'Mat'},
     {n:'Foam Roll',sc:S('10 min','10 min','10 min','10 min'),note:'Pause on the tight spots.',
      how:'Roll slowly over your quads, glutes, lats, and calves. When you find a tight or tender spot, pause on it for 20–30 seconds and breathe.',equip:'Foam roller'}]],
   ['BOWLER MAINTENANCE',[
     {n:'Shoulder Care Band Series',sc:S('10 min','10 min','10 min','10 min'),note:'Keep the cuff healthy through the load.',
      how:'Light resistance-band work: pull-aparts, external rotations, and dislocates. Same as your gym shoulder prime — this keeps the rotator cuff resilient across a heavy training week.',equip:'Resistance band'},
     {n:'Down-Regulation Breathing',sc:S('5 min','5 min','5 min','5 min'),note:'Drops the heart rate, primes sleep.',
      how:'Lie down. Breathe in slowly through your nose for 4 seconds, then out for 6–8 seconds. Repeat for 5 minutes. This shifts you into recovery mode and sets up better sleep.',equip:'None'}]]
 ]}
];
