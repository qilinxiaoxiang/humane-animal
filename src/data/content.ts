import { GuideEntry, GuideStep, GuideWorkflow } from '../types';

// ---------------------------------------------------------------------------
// Bird workflows
// ---------------------------------------------------------------------------

const avianStandardWorkflow: GuideWorkflow = {
  id: 'avian-standard-feed',
  title: 'Feed a standard HiPro bird',
  steps: [
    {
      id: 'bird-01',
      title: 'Shut the room doors',
      body: 'Shut every door in the Avian Nursery before you open any cage or incubator.',
      caution: 'No talking. Stress is the number two killer of wildlife in rehab.',
      alert: 'If a bird escapes and flies, shut doors, keep eyes on the bird, post the Loose Bird sign, and radio staff.',
    },
    {
      id: 'bird-02',
      title: 'Check that the bird is warm and alert',
      body: 'Look at the bird before you start. It should be active enough to eat.',
      alert: 'If the bird is cold, puffed up, squinting, breathing hard, or lethargic, do NOT feed it — alert staff immediately.',
    },
    {
      id: 'bird-03',
      title: 'Get a 1 cc luer slip syringe and fill it with HiPro',
      body: 'Use a plain 1 cc luer slip syringe. Fill it with HiPro from the Sanitation Station.',
      caution: 'Never put a cannula tip on a luer slip syringe.',
    },
    {
      id: 'bird-04',
      title: 'Wipe the syringe tip',
      body: 'Wipe excess food off the syringe tip before the first bite.',
    },
    {
      id: 'bird-05',
      title: 'Hold the syringe with hitchhiker grip',
      body: 'Wrap four fingers around the barrel and put your thumb on the plunger.',
    },
    {
      id: 'bird-06',
      title: 'Wait for the bird to gape',
      body: 'Wait for the bird to open its mouth. If it does not gape, move the syringe in front of its face, use a light shadow change, or gently tap the nest edge.',
      alert: 'If the bird still does not gape after several tries, stop and tell staff.',
    },
    {
      id: 'bird-07',
      title: 'Place the tip far back in the mouth and feed slowly',
      body: 'Place the syringe tip past the glottis (the airway opening), far back in the mouth. Dispense about 0.10 cc at a time. Wait for the bird to swallow before giving more.',
      caution: 'If food is coming out of the mouth, go slower and give less.',
      alert: 'If food enters the airway or nares (nostrils), stop immediately and alert staff.',
    },
    {
      id: 'bird-08',
      title: 'Check the crop and stop when full',
      body: 'Watch the crop during the feed. Stop when it looks rounded — about two-thirds the size of the bird\'s head — or when the bird stops gaping.',
      caution: 'Do not overfeed. The crop should digest between feedings.',
    },
    {
      id: 'bird-09',
      title: 'Clean food off the bird and nest',
      body: 'Wipe any food off feathers, skin, or the nest edge with a cotton ball or Q-tip dipped in warm water. Be careful not to get water near the nares.',
      caution: 'Caked food on feathers can cause health issues, delayed release, or death.',
    },
    {
      id: 'bird-10',
      title: 'Wash the syringe',
      body: 'Wash the syringe in soapy water and leave it in the Nolvasan solution at the Sanitation Station.',
    },
  ],
};

const avianWaxwingWorkflow: GuideWorkflow = {
  id: 'avian-waxwing-feed',
  title: 'Feed a cedar waxwing (Fruit / HiPro)',
  steps: [
    {
      id: 'wax-01',
      title: 'Shut the room doors',
      body: 'Shut every door in the Avian Nursery before you open any cage or incubator.',
      caution: 'No talking. Stress is the number two killer of wildlife in rehab.',
      alert: 'If a bird escapes and flies, shut doors, keep eyes on the bird, post the Loose Bird sign, and radio staff.',
    },
    {
      id: 'wax-02',
      title: 'Check that the bird is warm and alert',
      body: 'Look at the bird before you start. It should be active enough to eat.',
      alert: 'If the bird is cold, puffed up, squinting, breathing hard, or lethargic, do NOT feed it — alert staff immediately.',
    },
    {
      id: 'wax-03',
      title: 'Prepare the fruit and HiPro',
      body: 'Get chopped fruit from the mini fridge in the treatment room, and HiPro from the Sanitation Station. Use berries first if available.',
      checklist: [
        'Chopped fruit (berries first, then apples, pears, melon)',
        'HiPro in a 1 cc luer slip syringe',
      ],
      caution: 'Fruit must stay refrigerated between feedings.',
    },
    {
      id: 'wax-04',
      title: 'Feed in a 3:1 ratio — 3 bites fruit, 1 bite HiPro',
      body: 'Alternate 3 bites of fruit with 1 bite of HiPro. Use the same syringe technique as standard birds: tip past the glottis, wait for swallow.',
    },
    {
      id: 'wax-05',
      title: 'Check the crop and stop when full',
      body: 'Watch the crop during the feed. Stop when it looks rounded or the bird stops gaping.',
      caution: 'Do not overfeed.',
    },
    {
      id: 'wax-06',
      title: 'Clean food off the bird and nest',
      body: 'Wipe any food off feathers, skin, or nest edge with a cotton ball or Q-tip dipped in warm water.',
    },
    {
      id: 'wax-07',
      title: 'Add calcium carbonate when fruit is refilled',
      body: 'When the fruit cup is refilled (usually in the morning), add 1/16 teaspoon of calcium carbonate per small specimen cup.',
      alert: 'If you do not have the fruit or supplement ready, ask staff rather than substituting.',
    },
    {
      id: 'wax-08',
      title: 'Wash the syringe',
      body: 'Wash the syringe in soapy water and leave it in the Nolvasan solution.',
    },
  ],
};

// ---------------------------------------------------------------------------
// Squirrel workflows (template-generated)
// ---------------------------------------------------------------------------

function makeSquirrelSteps(formula: string, includeStim: boolean): GuideStep[] {
  const steps: GuideStep[] = [
    {
      id: 'sq-01',
      title: 'Gather your supplies',
      body: 'Collect everything from the Treatment Room shower caddy and the Mammal Nursery before you start.',
      checklist: [
        '1 cc syringes (from shower caddy)',
        'One short mini miracle nipple (not the long one)',
        'Hot water cup',
        'Cotton balls or Q-tips',
        'Specimen cup with tap water (not cold)',
        'Towel or blanket',
      ],
    },
    {
      id: 'sq-02',
      title: 'Read the chart and confirm the details',
      body: `Confirm the chart says ${formula}. Note the feeding amount per baby and the dot ID for each baby in the litter.`,
      checklist: [
        `Formula: ${formula}`,
        'Feeding amount per baby',
        'Dot IDs for each baby',
      ],
    },
    {
      id: 'sq-03',
      title: `Pull ${formula} formula into 1 cc syringes`,
      body: `The chart shows a ratio of spring water (SW) to formula. The first number is always spring water. Pull SW first to avoid contaminating the water container, then formula. This ratio is PER SYRINGE.`,
      caution: 'Round up if you need partial syringes — you will stop feeding at the exact amount from the chart.',
    },
    {
      id: 'sq-04',
      title: 'Warm the syringes',
      body: 'Place the filled syringes in the hot water cup with the tips facing up.',
    },
  ];

  if (includeStim) {
    steps.push({
      id: 'sq-05-stim',
      title: 'Stimulate the squirrel',
      body: 'Use a cotton ball dipped in warm water (from the water cooler or kitchen sink). Lightly dab or gently swipe back and forth on the genital area. Males need genitals and anus stimulated separately; females can be stimulated from both at once.',
      checklist: [
        'Use light pressure — like touching your pinky to your palm',
        'Speed, not pressure, helps the animal go',
        'Continue until the baby stops going, or for a max of 60 seconds',
      ],
      caution: 'If the baby does not go to the bathroom, note it on the chart and tell staff.',
      alert: 'If the skin is very red or bleeding, stop and alert staff immediately.',
    });
  }

  steps.push(
    {
      id: 'sq-06',
      title: 'Sanitize your gloves',
      body: 'Sanitize your nitrile gloves before touching the baby.',
      caution: 'Use leather gloves for squirrels over 6 weeks old.',
    },
    {
      id: 'sq-07',
      title: 'Position the squirrel',
      body: 'Place the squirrel on its stomach on the counter. Use the towel or blanket to prop it up. If you hold the squirrel off the counter, support the hind feet — never let them dangle.',
    },
    {
      id: 'sq-08',
      title: 'Test the formula temperature',
      body: 'Squeeze a drop onto your wrist. It should feel like nothing or slightly warm — never hot or cold.',
      alert: 'Never feed a cold or lethargic baby. If the baby feels cold, heat up a rice sock or heat disc, put it in the enclosure, and wait.',
    },
    {
      id: 'sq-09',
      title: 'Feed slowly',
      body: 'Place the nipple in the squirrel\'s mouth and push the plunger slightly. Go slow. Feed the exact amount from the chart.',
      caution: 'Some squirrels pull the plunger down themselves — hold the plunger to slow them down. Do not force a squirrel to eat.',
      alert: 'If formula pools, exits the sides of the mouth, or comes from the nose, stop immediately and alert staff.',
    },
    {
      id: 'sq-10',
      title: 'Rotate littermates if needed',
      body: 'If one baby is feeding too slowly, move to the next baby and come back. Keep dot IDs and amounts straight.',
    },
    {
      id: 'sq-11',
      title: 'Cross off the feeding time and note anything unusual',
      body: 'Cross off the completed feeding time on the chart. Write notes if a baby did not take the full amount — include the dot ID and the amount it ate.',
      alert: 'If one squirrel feeding reaches 15 minutes, call staff. Do not keep pushing through a long, difficult feed alone.',
    },
  );

  return steps;
}

function makeSquirrelWorkflow(formulaId: string, formulaLabel: string, includeStim: boolean): GuideWorkflow {
  const stimSuffix = includeStim ? '-stim' : '-no-stim';
  return {
    id: `squirrel-${formulaId}${stimSuffix}`,
    title: `Feed a squirrel (${formulaLabel})`,
    steps: makeSquirrelSteps(formulaLabel, includeStim),
  };
}

const squirrelWorkflows = [
  makeSquirrelWorkflow('32-40', '32/40 SQ', true),
  makeSquirrelWorkflow('32-40', '32/40 SQ', false),
  makeSquirrelWorkflow('20-50', '20/50 SQ', true),
  makeSquirrelWorkflow('20-50', '20/50 SQ', false),
];

// ---------------------------------------------------------------------------
// Opossum workflows (template-generated)
// ---------------------------------------------------------------------------

function makeOpossumSteps(formula: string, tubeSize: string, includeStim: boolean): GuideStep[] {
  const steps: GuideStep[] = [
    {
      id: 'op-01',
      title: 'Gather your supplies',
      body: 'Collect everything from the Treatment Room shower caddy and the Mammal Nursery before you start.',
      checklist: [
        'Syringe (1 cc, 3 cc, or 6 cc depending on baby size)',
        `${tubeSize} French catheter tube`,
        'Hot water cup',
        'Lubricant',
        'Cotton balls or Q-tips',
        'Specimen cup with tap water (not cold)',
      ],
    },
    {
      id: 'op-02',
      title: 'Read the chart and confirm the details',
      body: `Confirm the chart says ${formula}. Note the feeding amount per baby and the dot ID for each baby.`,
      checklist: [
        `Formula: ${formula}`,
        'Feeding amount per baby',
        'Dot IDs for each baby',
      ],
    },
    {
      id: 'op-03',
      title: `Pull ${formula} formula into the syringe`,
      body: 'Pull the amount from the chart into the syringe. Point the syringe tip up to remove air bubbles.',
      caution: 'Common syringe sizes are 3 cc, 6 cc, or 10 cc max.',
    },
    {
      id: 'op-04',
      title: 'Warm the syringe',
      body: 'Place the syringe in hot water. If the tube is already attached, the syringe can go tip-down.',
    },
  ];

  if (includeStim) {
    steps.push({
      id: 'op-05-stim',
      title: 'Stimulate the opossum',
      body: 'Use a cotton ball with warm water (or a lubricated Q-tip for incubator neonates). Lightly dab or gently swipe. Males need genitals and anus stimulated separately; females can be done at once.',
      checklist: [
        'Light pressure — like touching your pinky to your palm',
        'Speed, not pressure',
        'Max 60 seconds of urine/feces',
      ],
      caution: 'Opossums should defecate almost every time. If straining or not eliminating, alert staff.',
      alert: 'If the skin is very red or bleeding, stop and alert staff immediately.',
    });
  }

  steps.push(
    {
      id: 'op-06',
      title: 'Sanitize your gloves',
      body: 'Sanitize your nitrile gloves before tube placement.',
      caution: 'Use leather gloves for opossums over 12 weeks old.',
    },
    {
      id: 'op-07',
      title: 'Prime the tube',
      body: 'Push enough formula through the tube to fill it completely — no air in the tube.',
    },
    {
      id: 'op-08',
      title: 'Test the formula temperature',
      body: 'Squeeze a drop onto your wrist. It should feel like nothing or slightly warm — never hot or cold.',
      alert: 'Never feed a cold or lethargic baby. If the baby feels cold, heat up a rice sock or heat disc, put it in the enclosure, and wait.',
    },
    {
      id: 'op-09',
      title: 'Hold the opossum in a modified C grip',
      body: 'Place your thumb and middle finger around the shoulder girdle (NOT the neck). A linen burrito can help with a wiggly or grabby opossum.',
      image: '/guide-images/opossum-tube-feeding.png',
    },
    {
      id: 'op-10',
      title: `Pass the ${tubeSize} tube into the stomach`,
      body: 'Aim the tube toward one side of the back of the mouth. There should be no resistance.',
      alert: 'If the tube catches or you feel resistance, stop immediately and ask staff.',
    },
    {
      id: 'op-11',
      title: 'Hold the base and push a small test amount',
      body: 'Hold where the tube connects to the syringe. Push a small test amount of formula.',
      caution: 'If you do not hold the connection, milk can spray out.',
    },
    {
      id: 'op-12',
      title: 'Check the nose and mouth',
      body: 'Confirm no formula is coming out of the nose or mouth before continuing.',
      alert: 'If milk exits the mouth or nose, or the baby coughs or sneezes formula, stop and alert staff immediately.',
    },
    {
      id: 'op-13',
      title: 'Finish the feed slowly',
      body: 'Continue pushing formula slowly until you reach the chart amount. The baby should not show distress or rapid breathing.',
    },
    {
      id: 'op-14',
      title: 'Pinch the tube and remove it',
      body: 'Pinch the tube and pull it out slowly. Move the fed baby to the "done pile" pouch. Close the incubator door between babies.',
    },
    {
      id: 'op-15',
      title: 'Cross off the feeding time and note anything unusual',
      body: 'Cross off the completed feeding time on the chart. Write notes if a baby did not take the full amount — include the dot ID and the amount it ate.',
    },
  );

  return steps;
}

function makeOpossumWorkflow(formulaId: string, formulaLabel: string, tubeSize: string, tubeSizeId: string, includeStim: boolean): GuideWorkflow {
  const stimSuffix = includeStim ? '-stim' : '-no-stim';
  return {
    id: `opossum-${formulaId}-${tubeSizeId}${stimSuffix}`,
    title: `Feed an opossum (${formulaLabel}, ${tubeSize} tube)`,
    steps: makeOpossumSteps(formulaLabel, tubeSize, includeStim),
  };
}

const opossumWorkflows = [
  makeOpossumWorkflow('32-40', '32/40 Op', '3.5 mm', '3.5', true),
  makeOpossumWorkflow('32-40', '32/40 Op', '3.5 mm', '3.5', false),
  makeOpossumWorkflow('32-40', '32/40 Op', '5 mm', '5', true),
  makeOpossumWorkflow('32-40', '32/40 Op', '5 mm', '5', false),
  makeOpossumWorkflow('25-30', '25/30 Op', '3.5 mm', '3.5', true),
  makeOpossumWorkflow('25-30', '25/30 Op', '3.5 mm', '3.5', false),
  makeOpossumWorkflow('25-30', '25/30 Op', '5 mm', '5', true),
  makeOpossumWorkflow('25-30', '25/30 Op', '5 mm', '5', false),
];

// ---------------------------------------------------------------------------
// Formula workflows (template-generated)
// ---------------------------------------------------------------------------

type FormulaSpecies = { id: string; label: string; water: string; waterDetail: string; lactase: boolean };
type FormulaContainer = { id: string; label: string; mixMethod: string };

const speciesOptions: FormulaSpecies[] = [
  { id: 'sq', label: 'SQ (Squirrel)', water: 'pre-boiled tap water', waterDetail: 'from the black kettles', lactase: false },
  { id: 'op', label: 'Op (Opossum)', water: 'pre-boiled tap water', waterDetail: 'from the black kettles', lactase: true },
  { id: 'bun', label: 'Bun / EACO (Cottontail)', water: 'spring water', waterDetail: 'from the blue labeled kettle (refill from volunteer breakroom cooler)', lactase: false },
  { id: 'other', label: 'Other species', water: 'pre-boiled tap water', waterDetail: 'from the black kettles (ask staff if unsure)', lactase: false },
];

const containerOptions: FormulaContainer[] = [
  { id: 'spec', label: 'Specimen cup (Small/Med/Lg)', mixMethod: 'Shake vigorously with a small metal blender ball inside the cup' },
  { id: 'large', label: 'Magic Bullet / PB jar / Pitcher', mixMethod: 'Blend in the Magic Bullet or blender, then pour into the correct container' },
];

function makeFormulaWorkflow(species: FormulaSpecies, container: FormulaContainer): GuideWorkflow {
  const steps: GuideStep[] = [
    {
      id: 'fm-01',
      title: 'Get the formula list',
      body: 'Start with the staff-made formula list, not memory. If no list has been made, ask any staff member to make one.',
    },
    {
      id: 'fm-02',
      title: `Get the ${container.label.toLowerCase()}`,
      body: `The list says to use a ${container.label.toLowerCase()}. Find the matching container at the formula station.`,
      image: '/guide-images/formula-containers-and-station.png',
    },
    {
      id: 'fm-03',
      title: 'Find the powder',
      body: 'Find the formula powder in the Formula Fridge in the kitchen. The numbers on the jug (like "32/40") are the protein/fat ratio.',
      alert: 'If you need to open a brand-new formula container, alert staff — probiotics need to be added before use.',
    },
    {
      id: 'fm-04',
      title: `Get ${species.water}`,
      body: `For ${species.label}, use ${species.water} ${species.waterDetail}.`,
      caution: species.id === 'bun'
        ? 'Cottontail formula is the only one that uses spring water. All others use pre-boiled tap water.'
        : 'Make sure the water is warm/hot — check with the barista thermometer at the formula station. It should be within 5°F of 100°F.',
    },
    {
      id: 'fm-05',
      title: 'Read the wall mixing chart',
      body: 'Look at the "Formula Mixing Guide" chart on the formula station wall. Find the powder-to-water ratio for this formula.',
      caution: 'Ratios are by VOLUME, not by weight. A 1:1 ratio means 1 cup powder to 1 cup water.',
    },
    {
      id: 'fm-06',
      title: 'Measure powder and water',
      body: 'Measure the powder and water amounts shown on the wall chart. Fill the container to the top unless the formula list says otherwise.',
    },
    {
      id: 'fm-07',
      title: 'Mix the formula',
      body: `${container.mixMethod}.`,
      caution: container.id === 'large'
        ? 'Do NOT fill above the Magic Bullet fill line. Froth and bubbles will form — let it rest and do not count bubbles as volume.'
        : 'Froth and bubbles may form — let it rest and do not count bubbles toward a "full" container.',
    },
  ];

  if (species.lactase) {
    steps.push({
      id: 'fm-08-lactase',
      title: 'Add lactase drops',
      body: 'Opossums are lactose intolerant. Add lactase drops using the "Lactase Drop Amounts" chart on the wall of the formula station.',
      caution: 'The bottle of lactase is in the formula refrigerator on the top shelf of the door.',
    });
  }

  steps.push(
    {
      id: 'fm-09',
      title: 'Label the container',
      body: 'Write on the container: the formula ratio (e.g. "32/40"), the species abbreviation (e.g. "SQ", "Op"), and the expiration.',
      checklist: [
        'Formula ratio + species abbreviation',
        'Exp., today\'s date, and AM or PM (before noon = AM, after noon = PM)',
      ],
      caution: 'The species abbreviation is critical — some species share the same ratio but use different water or supplements.',
    },
    {
      id: 'fm-10',
      title: 'Store in the Formula Fridge',
      body: 'Put the finished formula in the Formula Fridge. Group newest formula together to avoid mix-ups with older batches.',
      caution: 'Fox Valley formula expires 24 hours after mixing. Other powders may differ — check the "Expiry Times" chart at the formula station. Formula should ideally rest 6 hours before use.',
    },
  );

  return {
    id: `formula-${species.id}-${container.id}`,
    title: `Make formula (${species.label}, ${container.label.toLowerCase()})`,
    steps,
  };
}

const formulaWorkflows: GuideWorkflow[] = [];
for (const species of speciesOptions) {
  for (const container of containerOptions) {
    formulaWorkflows.push(makeFormulaWorkflow(species, container));
  }
}

// ---------------------------------------------------------------------------
// Quality care workflows
// ---------------------------------------------------------------------------

const dishesCommonStart: GuideStep[] = [
  {
    id: 'qc-d-01',
    title: 'Put on gloves',
    body: 'Put on gloves before handling anything on the Dirty Dish Cart.',
    image: '/guide-images/quality-care-dishes.png',
  },
  {
    id: 'qc-d-02',
    title: 'Plug the right-side drain and fill with soapy water',
    body: 'Plug the stopper into the drain on the right side of the sink. Fill it with hot water and Dawn dish soap.',
  },
  {
    id: 'qc-d-03',
    title: 'Wash the Formula Containers Only bin first',
    body: 'Wash items in the "Formula Containers Only" bin on the dirty dish cart before anything else.',
  },
  {
    id: 'qc-d-04',
    title: 'Wash the rest of the dishes',
    body: 'Wash remaining dishes, toys, and items from the Dirty Dish Cart with the sponge, soap, and water. When draining and refilling the sink, swap the stopper for the strainer.',
    checklist: [
      'Do NOT soak blades (scissors, knives) — suds make them hard to see',
      'Rinse cans and recyclable plastics before recycling',
    ],
    caution: 'Only water should go down the drain — the building has old pipes.',
  },
];

const dishesCommonEnd: GuideStep[] = [
  {
    id: 'qc-d-end-1',
    title: 'Place dishes on the drying rack',
    body: 'Set all sanitized dishes on the drying rack.',
  },
  {
    id: 'qc-d-end-2',
    title: 'Put away dry dishes',
    body: 'Put away any dishes that are already dry. All shelves and bins in the kitchen and box room are labeled.',
  },
];

const dishesDishwasherWorkflow: GuideWorkflow = {
  id: 'dishes-dishwasher',
  title: 'Wash dishes (dishwasher)',
  steps: [
    ...dishesCommonStart,
    {
      id: 'qc-d-dw-1',
      title: 'Check the dishwasher plunger and cylinder',
      body: 'Make sure the plunger in the silver cylinder on the right-hand side is down and the cylinder is filled with water.',
    },
    {
      id: 'qc-d-dw-2',
      title: 'Load the rack and run the dishwasher',
      body: 'Place clean-washed dishes on a dishwash rack. Slide the rack into the dishwasher and pull the side lever down. It will start automatically and sound when the cycle is complete.',
    },
    {
      id: 'qc-d-dw-3',
      title: 'Unload to the drying rack',
      body: 'When the cycle is done, lift the lever, pull out the rack, and move dishes to the drying rack.',
    },
    ...dishesCommonEnd,
  ],
};

const dishesBleachWorkflow: GuideWorkflow = {
  id: 'dishes-bleach',
  title: 'Wash dishes (bleach soak)',
  steps: [
    ...dishesCommonStart,
    {
      id: 'qc-d-bl-1',
      title: 'Make the bleach dilution',
      body: 'Using the tote bin on the left side of the sink, fill it to the line with water (use the hose — it is faster). Add 4.5 cups of 6% bleach.',
      alert: 'If the bleach concentration is different from 6%, stop and ask staff before mixing.',
    },
    {
      id: 'qc-d-bl-2',
      title: 'Soak dishes for 10 minutes',
      body: 'Place the clean-washed dishes into the bleach dilution. Soak for 10 minutes.',
    },
    {
      id: 'qc-d-bl-3',
      title: 'Rinse in the left sink',
      body: 'Put a stopper in the left-side drain and fill with just water. Rinse all bleach-soaked dishes in this water.',
    },
    ...dishesCommonEnd,
  ],
};

const laundryWorkflow: GuideWorkflow = {
  id: 'laundry',
  title: 'Do laundry',
  steps: [
    {
      id: 'qc-l-01',
      title: 'Put on gloves',
      body: 'Put on gloves before handling dirty linens. Dirty linens are kept in the large yellow bins labeled "Dirty Linens" next to the washing machine.',
    },
    {
      id: 'qc-l-02',
      title: 'Unlock and open the washer',
      body: 'Push the "unlock" button on the washing machine (you may need to push it more than once). Then lift the latch and open the door.',
    },
    {
      id: 'qc-l-03',
      title: 'Load the washer',
      body: 'From the dirty linens bins, shake out each linen and load the washer to about three-quarters full.',
    },
    {
      id: 'qc-l-04',
      title: 'Close the door and start detergent',
      body: 'Close the door and shut the latch. Push "start" on the remote attachment — this runs the detergent. You may need to push it more than once.',
    },
    {
      id: 'qc-l-05',
      title: 'Start the washer',
      body: 'Push "start" on the washing machine itself. Watch for water to begin flowing so you know it started. You may need to push it more than once.',
    },
    {
      id: 'qc-l-06',
      title: 'Move the wash to the dryer',
      body: 'When the washer finishes, pull the door open, and transfer the linens to the dryer.',
    },
    {
      id: 'qc-l-07',
      title: 'Clean the lint trap and start the dryer',
      body: 'Remove the bottom base door of the dryer. Using the broom and dustpan on the left side, reach to the back and remove all lint. Replace the door. Then push "start" on the dryer.',
    },
    {
      id: 'qc-l-08',
      title: 'Fold and put away dry linens',
      body: 'When the dryer finishes, fold the linens and put them on the labeled shelves and bins in the kitchen.',
      caution: 'Throw out any linen that is frayed, has holes, or is damaged.',
    },
  ],
};

const qcOtherWorkflow: GuideWorkflow = {
  id: 'qc-other',
  title: 'Other quality care tasks',
  steps: [
    {
      id: 'qc-o-01',
      title: 'Ask staff for the highest-priority task',
      body: 'Before starting, ask staff what is most urgent. Then pick a task from the list below, or do whatever staff assigns.',
      checklist: [
        'Help with diet refreshes',
        'Make formula or Basic Opossum or HiPro',
        'Take trash carts to the dumpster',
        'Clean dirty mew cages in Storage/Overflow area',
        'Clean kitchen floors (tools in box room — sweep and mop)',
        'Clean Overflow/Runs floors (purple "Patient Tools" — sweep, scrub with hose, Dawn, floor brush, squeegee)',
        'Clean hallway floors (brown tools outside Volunteer Breakroom — sweep, scrub with hose, Dawn, floor brush, squeegee)',
        'Restock shredded paper for mice (kept in Habitat Building basement)',
        'Refill low bins on kitchen shelves (squirrel mix, dry dog food, etc. — from Box Room or Habitat basement)',
        'Refill bird food containers in Avian Nursery (from Box Room or Habitat basement)',
        'Hard boil eggs using the InstaPot',
        'Restock and organize storage shelves',
        'Refold and sort laundry linens (toss frayed ones)',
        'Condense/sort leaves, acorns, and pinecones in the box room',
        'Restock cleaning and husbandry supplies in every room (newspaper, Nolvasan, Accel, etc.)',
        'Sort through and clean the silver refrigerator (toss spoiled or expired food)',
        'Check the "Continually Needs Done Projects" blackboard in Storage/Overflow',
      ],
      caution: 'Use room-specific cleaning tools: kitchen tools in the box room, purple patient tools in the Runs, brown hallway tools outside the Volunteer Breakroom.',
    },
  ],
};

// ---------------------------------------------------------------------------
// Guide entries
// ---------------------------------------------------------------------------

export const guideEntries: GuideEntry[] = [
  {
    id: 'feed-birds',
    title: 'Feed birds',
    description: 'For cages with a green feeding tag on a timer.',
    accent: 'sunrise',
    decisionSteps: [
      {
        key: 'greenTag',
        question: 'Does the cage have a green feeding tag?',
        options: [
          { id: 'yes', label: 'Yes', description: 'I see a green tag on the cage.', nextStepIndex: 1 },
          { id: 'no', label: 'No', description: 'There is no green tag.', stop: {
            type: 'stop',
            title: 'Not a volunteer timer-feed case',
            body: 'Only cages with a green feeding tag are on a volunteer timer. Adult songbirds, waterbirds, pigeons, doves, and birds of prey are handled by staff.',
            actions: ['Check if you have the right cage.', 'Ask staff if you are unsure.'],
          }},
        ],
      },
      {
        key: 'feedType',
        question: 'What does the green tag say to feed?',
        options: [
          { id: 'hipro', label: 'HiPro', description: 'The tag says "Feed HiPro" (most common).', workflowId: 'avian-standard-feed' },
          { id: 'fruit-hipro', label: 'Fruit / HiPro', description: 'The tag says "Feed Fruit/HiPro" with a 3:1 ratio.', workflowId: 'avian-waxwing-feed' },
          { id: 'other', label: 'Something else', description: 'HiPro/Exact, HiPro/Mealies, Nektar, or anything not listed above.', stop: {
            type: 'stop',
            title: 'This bird has a special diet',
            body: 'Special diet birds (finches, wrens, hummingbirds) need staff-specific training before feeding.',
            actions: ['Keep the cage shut.', 'Find or radio staff.', 'Tell them the species code on the tag.'],
          }},
        ],
      },
    ],
    workflows: [avianStandardWorkflow, avianWaxwingWorkflow],
  },
  {
    id: 'feed-mammals',
    title: 'Feed mammals',
    description: 'For squirrels and opossums on a feeding schedule.',
    accent: 'meadow',
    decisionSteps: [
      {
        key: 'animal',
        question: 'What animal are you feeding?',
        options: [
          { id: 'squirrel', label: 'Squirrel', description: 'Eastern gray squirrel, red squirrel, fox squirrel, flying squirrel, or chipmunk.', nextStepIndex: 1 },
          { id: 'opossum', label: 'Opossum', description: 'Virginia opossum (V.Op. on the chart).', nextStepIndex: 3 },
          { id: 'other', label: 'Not sure / other', description: 'I don\'t know or it\'s a different animal.', stop: {
            type: 'stop',
            title: 'Ask staff first',
            body: 'If you are unsure which animal this is or how to feed it, ask staff before starting.',
            actions: ['Find a staff member.', 'Show them the cage chart.', 'Ask who should do this feed.'],
          }},
        ],
      },
      // Squirrel decision steps (indices 1-2)
      {
        key: 'sqFormula',
        question: 'What formula does the chart say?',
        options: [
          { id: '32-40', label: '32/40 SQ', description: 'The chart says 32/40 SQ (younger squirrels, under ~5 weeks).', nextStepIndex: 2 },
          { id: '20-50', label: '20/50 SQ', description: 'The chart says 20/50 SQ (older squirrels, over ~5 weeks).', nextStepIndex: 2 },
          { id: 'unsure', label: 'Not sure', description: 'I can\'t read the chart or the formula isn\'t listed here.', stop: {
            type: 'stop',
            title: 'Ask staff which formula to use',
            body: 'The formula type is critical — using the wrong one can make the baby sick.',
            actions: ['Show the chart to a staff member.', 'Ask them to confirm the formula.'],
          }},
        ],
      },
      {
        key: 'sqEyes',
        question: 'Are the baby\'s eyes open?',
        options: [
          { id: 'closed', label: 'No — eyes closed', description: 'The baby\'s eyes are closed. It will need to be stimulated before feeding.', workflowId: '__squirrel__' },
          { id: 'open', label: 'Yes — eyes open', description: 'The baby\'s eyes are open. No stimulation needed.', workflowId: '__squirrel__' },
        ],
      },
      // Opossum decision steps (indices 3-5)
      {
        key: 'opFormula',
        question: 'What formula does the chart say?',
        options: [
          { id: '32-40', label: '32/40 Op', description: 'The chart says 32/40 Op (smaller opossums, under ~45 grams).', nextStepIndex: 4 },
          { id: '25-30', label: '25/30 Op', description: 'The chart says 25/30 Op (larger opossums, over ~45 grams).', nextStepIndex: 4 },
          { id: 'unsure', label: 'Not sure', description: 'I can\'t read the chart or the formula isn\'t listed here.', stop: {
            type: 'stop',
            title: 'Ask staff which formula to use',
            body: 'The formula type is critical — using the wrong one can make the baby sick.',
            actions: ['Show the chart to a staff member.', 'Ask them to confirm the formula.'],
          }},
        ],
      },
      {
        key: 'opHousing',
        question: 'Where is the baby housed?',
        options: [
          { id: 'incubator', label: 'Incubator or kennel cab', description: 'The baby is in an incubator or a small kennel cab.', nextStepIndex: 5 },
          { id: 'larger', label: 'Larger cage', description: 'The baby is in an aquarium, silver cage, or brown cage.', nextStepIndex: 5 },
        ],
      },
      {
        key: 'opStim',
        question: 'Does the chart say the baby needs stimulation?',
        options: [
          { id: 'yes', label: 'Yes / under 11 weeks', description: 'The chart shows the baby is under 11 weeks or notes stimulation.', workflowId: '__opossum__' },
          { id: 'no', label: 'No / older', description: 'The baby is 11 weeks or older and does not need stimulation.', workflowId: '__opossum__' },
        ],
      },
    ],
    workflows: [...squirrelWorkflows, ...opossumWorkflows],
  },
  {
    id: 'make-formula',
    title: 'Make formula',
    description: 'Mix and label formula using the staff list and wall chart.',
    accent: 'copper',
    decisionSteps: [
      {
        key: 'species',
        question: 'What species does the formula list say?',
        options: [
          { id: 'sq', label: 'SQ (Squirrel)', description: 'The list says SQ or a squirrel species name.', nextStepIndex: 1 },
          { id: 'op', label: 'Op (Opossum)', description: 'The list says Op or opossum.', nextStepIndex: 1 },
          { id: 'bun', label: 'Bun / EACO (Cottontail)', description: 'The list says Bun, EACO, or cottontail rabbit.', nextStepIndex: 1 },
          { id: 'other', label: 'Other / not sure', description: 'Something else like Rac, or I can\'t tell.', nextStepIndex: 1 },
        ],
      },
      {
        key: 'container',
        question: 'What container does the list say?',
        options: [
          { id: 'spec', label: 'Specimen cup', description: 'Small spec, Med spec, or Lg spec.', workflowId: '__formula__' },
          { id: 'large', label: 'Magic Bullet / PB / Pitcher', description: 'Small MB, Lg MB, PB (peanut butter jar), or Pitcher.', workflowId: '__formula__' },
        ],
      },
    ],
    workflows: formulaWorkflows,
  },
  {
    id: 'do-quality-care',
    title: 'Do quality care',
    description: 'Dishes, laundry, and other support tasks.',
    accent: 'harbor',
    decisionSteps: [
      {
        key: 'task',
        question: 'What job are you doing?',
        options: [
          { id: 'dishes', label: 'Wash dishes', description: 'Dirty Dish Cart, sink, and sanitization.', nextStepIndex: 1 },
          { id: 'laundry', label: 'Do laundry', description: 'Washer, dryer, folding, and putting away.', workflowId: 'laundry' },
          { id: 'other', label: 'Other task', description: 'Ask staff first, then do the assigned support task.', workflowId: 'qc-other' },
        ],
      },
      {
        key: 'dishwasher',
        question: 'Is the dishwasher working?',
        options: [
          { id: 'yes', label: 'Yes', description: 'The dishwasher is available and functioning.', workflowId: 'dishes-dishwasher' },
          { id: 'no', label: 'No', description: 'The dishwasher is broken or not available today.', workflowId: 'dishes-bleach' },
          { id: 'unsure', label: 'Not sure', description: 'I don\'t know if the dishwasher is working.', stop: {
            type: 'stop',
            title: 'Ask staff about the dishwasher',
            body: 'The sanitization method depends on whether the dishwasher is working.',
            actions: ['Ask a staff member if the dishwasher is available today.'],
          }},
        ],
      },
    ],
    workflows: [dishesDishwasherWorkflow, dishesBleachWorkflow, laundryWorkflow, qcOtherWorkflow],
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function findGuideEntry(id?: string): GuideEntry | undefined {
  return guideEntries.find((e) => e.id === id);
}

/**
 * Resolve the correct workflow ID from decision answers.
 * For mammals and formula, the workflow ID is computed from the combination of answers
 * rather than stored directly in the decision options (which use placeholder IDs).
 */
export function resolveWorkflowId(entry: GuideEntry, answers: Record<string, string>): string | null {
  if (entry.id === 'feed-mammals') {
    if (answers.animal === 'squirrel' && answers.sqFormula && answers.sqEyes) {
      const stim = answers.sqEyes === 'closed' ? '-stim' : '-no-stim';
      return `squirrel-${answers.sqFormula}${stim}`;
    }
    if (answers.animal === 'opossum' && answers.opFormula && answers.opHousing && answers.opStim) {
      const tube = answers.opHousing === 'incubator' ? '3.5' : '5';
      const stim = answers.opStim === 'yes' ? '-stim' : '-no-stim';
      return `opossum-${answers.opFormula}-${tube}${stim}`;
    }
    return null;
  }

  if (entry.id === 'make-formula') {
    if (answers.species && answers.container) {
      return `formula-${answers.species}-${answers.container}`;
    }
    return null;
  }

  // For other entries, the workflowId is directly on the decision option
  return null;
}
