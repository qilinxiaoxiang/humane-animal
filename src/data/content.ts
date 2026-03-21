import { GuideEntry, GuideWorkflow, ReferenceDoc, SelectorDefinition, SelectorKey } from '../types';

const birdSelectors: SelectorDefinition[] = [
  {
    key: 'speciesGroup',
    label: 'Bird Group',
    helper: 'Start with the species group shown on the chart or cage tag.',
    options: [
      { value: 'songbird-standard', label: 'Songbird - standard timer bird' },
      { value: 'finch', label: 'Finch - staff-only alternate diet' },
      { value: 'insectivore', label: 'Wren / insectivore - staff-only' },
      { value: 'cedar-waxwing', label: 'Cedar waxwing' },
      { value: 'hummingbird', label: 'Hummingbird - staff-specific training' },
      { value: 'not-on-timer', label: 'Bird not on timer / adult / tube-fed group' },
    ],
  },
  {
    key: 'ageStage',
    label: 'Age / Stage',
    helper: 'Pick the broad stage you can identify quickly.',
    options: [
      { value: 'nestling', label: 'Nestling / very young' },
      { value: 'fledgling', label: 'Fledgling / older baby' },
      { value: 'adult', label: 'Adult / recovering adult' },
    ],
  },
  {
    key: 'taskVariant',
    label: 'Task Focus',
    helper: 'Choose the thing you need right now.',
    options: [
      { value: 'feeding', label: 'Feeding workflow' },
      { value: 'handling', label: 'Handling / room rules' },
    ],
  },
  {
    key: 'specialTrainingRequired',
    label: 'Training Status',
    helper: 'This controls whether the guide directs you onward or tells you to stop.',
    options: [
      { value: 'no', label: 'No extra training confirmed' },
      { value: 'yes', label: 'Yes, staff already trained me' },
    ],
  },
];

const mammalSelectors: SelectorDefinition[] = [
  {
    key: 'speciesGroup',
    label: 'Mammal Group',
    helper: 'Choose the animal type from the chart.',
    options: [
      { value: 'squirrel', label: 'Squirrel' },
      { value: 'opossum', label: 'Opossum' },
      { value: 'other-mammal', label: 'Other mammal / handling only' },
    ],
  },
  {
    key: 'ageStage',
    label: 'Age / Stage',
    helper: 'If exact age is unknown, choose the closest visible stage.',
    options: [
      { value: 'eyes-closed', label: 'Eyes closed / incubator baby' },
      { value: 'young', label: 'Young but active / kennel or cage baby' },
      { value: 'older', label: 'Older / larger baby' },
    ],
  },
  {
    key: 'taskVariant',
    label: 'Task Focus',
    helper: 'Choose whether you are feeding or just need core room rules.',
    options: [
      { value: 'feeding', label: 'Feeding workflow' },
      { value: 'handling', label: 'Handling / room rules' },
    ],
  },
  {
    key: 'specialTrainingRequired',
    label: 'Training Status',
    helper: 'Tube feeding and species-specific details require real training.',
    options: [
      { value: 'no', label: 'No extra training confirmed' },
      { value: 'yes', label: 'Yes, staff already trained me' },
    ],
  },
];

const makeSelectionKey = (selection: Partial<Record<SelectorKey, string>>) =>
  (['speciesGroup', 'ageStage', 'taskVariant', 'specialTrainingRequired'] as SelectorKey[])
    .map((key) => `${key}:${selection[key] ?? '*'}`)
    .join('|');

const birdWorkflows: GuideWorkflow[] = [
  {
    id: 'avian-standard-feed',
    title: 'Standard Songbird Timer Feeding',
    summary: 'For common songbirds on a green feeding tag using HiPro.',
    appliesWhen: {
      speciesGroup: 'songbird-standard',
      taskVariant: 'feeding',
    },
    steps: [
      {
        id: 'avian-01-check-green-tag',
        title: 'Check the green feeding tag',
        body: 'Find the green feeding tag before doing anything else.',
        cautions: [
          'Only cages with a green feeding tag are on a timer.',
        ],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Bird Timer Board; Types of Birds/Feedings',
      },
      {
        id: 'avian-02-shut-doors',
        title: 'Shut the room doors',
        body: 'Shut the room doors before opening the cage or incubator.',
        cautions: [
          'Do not talk to animals. Imprinting and stress can make wildlife non-releasable.',
          'Do not peek into cages you are not actively feeding or cleaning.',
        ],
        alerts: [
          'If a bird escapes and flies, shut doors, keep eyes on the bird, post the Loose Bird sign, and radio staff.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Room rules; Animal Escapes and Emergencies',
      },
      {
        id: 'avian-03-read-species',
        title: 'Read the species code on the chart',
        body: 'Read the chart or alpha code so you know exactly which bird group you are feeding.',
        cautions: ['Mixed-species cages are possible.'],
        alerts: [],
        image: '/guide-images/avian-utensils-and-species.png',
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Types of Birds/Feedings; Alpha Codes',
      },
      {
        id: 'avian-04-pull-hipro',
        title: 'Pull up HiPro',
        body: 'Pull up HiPro only for a standard timer songbird.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Types of Birds/Feedings',
      },
      {
        id: 'avian-05-choose-syringe',
        title: 'Choose a 1 cc luer slip syringe',
        body: 'Use a 1 cc luer slip syringe by itself.',
        cautions: [
          'Never put a cannula tip on a luer slip syringe.',
        ],
        alerts: [],
        image: '/guide-images/avian-utensils-and-species.png',
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Syringes',
      },
      {
        id: 'avian-06-wipe-tip',
        title: 'Wipe excess food off the tip',
        body: 'Wipe excess food off the syringe tip before feeding.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'How to Syringe Feed a Bird',
      },
      {
        id: 'avian-07-hold-syringe',
        title: 'Hold the syringe with hitchhiker hands',
        body: 'Wrap four fingers around the barrel and put your thumb on the plunger.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'How to Syringe Feed a Bird',
      },
      {
        id: 'avian-08-wait-for-gape',
        title: 'Wait for the bird to gape',
        body: 'Wait for the bird to open its mouth for food.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'How to Syringe Feed a Bird',
      },
      {
        id: 'avian-09-trigger-gape',
        title: 'Trigger a gape if needed',
        body: 'Move the syringe in front of the face to trigger a gape if the bird does not open its mouth.',
        cautions: [
          'You can also use light shadow changes or tap the nest edge gently.',
        ],
        alerts: [
          'If the bird still does not gape after these prompts, tell staff.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Feeding Tips',
      },
      {
        id: 'avian-10-place-tip',
        title: 'Place the tip far back in the mouth',
        body: 'Place the syringe tip past the glottis, far back in the mouth.',
        cautions: [
          'The glottis is the airway opening.',
        ],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'How to Syringe Feed a Bird',
      },
      {
        id: 'avian-11-dispense-small',
        title: 'Dispense a small amount of food',
        body: 'Dispense a small amount of food, about 0.10 cc for many species.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'How to Syringe Feed a Bird',
      },
      {
        id: 'avian-12-wait-for-swallow',
        title: 'Wait for the swallow',
        body: 'Wait for the bird to swallow before giving more food.',
        cautions: [
          'If food is coming out of the mouth, go slower and give less.',
        ],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'How to Syringe Feed a Bird',
      },
      {
        id: 'avian-13-check-crop',
        title: 'Check the crop',
        body: 'Look at the crop after each few bites.',
        cautions: [
          'A full crop should look rounded, about two-thirds of the bird head size.',
        ],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'When a Bird is Full',
      },
      {
        id: 'avian-14-stop-when-full',
        title: 'Stop when the crop is full',
        body: 'Stop feeding when the bird stops gaping or the crop looks full and rounded.',
        cautions: [
          'Do not overfeed. The crop should digest between feedings.',
        ],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'When a Bird is Full',
      },
      {
        id: 'avian-15-alert-if-unsafe',
        title: 'Stop and alert staff if feeding becomes unsafe',
        body: 'Stop the feed and alert staff if food enters the airway or the bird is cold or lethargic.',
        cautions: [],
        alerts: [
          'Food in the nares, head flicking after a bad swallow, puffed feathers, squinting, labored breathing, lethargy, or decline all mean stop and call staff.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'How to Syringe Feed a Bird; Feeding Tips',
      },
    ],
  },
  {
    id: 'avian-cedar-waxwing',
    title: 'Cedar Waxwing Feeding',
    summary: 'Waxwings need fruit plus HiPro in a set ratio.',
    appliesWhen: {
      speciesGroup: 'cedar-waxwing',
      taskVariant: 'feeding',
    },
    steps: [
      {
        id: 'waxwing-food-check',
        title: 'Set up the fruit and HiPro before feeding',
        body: 'Waxwings are not fed the same way as standard timer songbirds.',
        checklist: [
          'Prepare both chopped fruit and HiPro.',
          'Use a 3 bites fruit to 1 bite HiPro rhythm.',
          'Use berries first if berries are available.',
        ],
        cautions: [
          'Fruit must stay refrigerated between feedings.',
        ],
        alerts: [],
        image: '/guide-images/avian-utensils-and-species.png',
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Types of Birds/Feedings - Cedar Waxwings',
      },
      {
        id: 'waxwing-calcium',
        title: 'Refresh fruit correctly when needed',
        body: 'When fruit is refilled, it also needs the calcium addition described in the guide.',
        checklist: [
          'Add calcium carbonate when fruit is refilled.',
          'Use 1/16 teaspoon per small specimen cup.',
        ],
        cautions: [],
        alerts: [
          'If you do not have the fruit or supplement ready, stop and ask staff rather than substituting.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Types of Birds/Feedings - Cedar Waxwings',
      },
    ],
  },
  {
    id: 'avian-finch-trained',
    title: 'Finch Feeding Path',
    summary: 'Staff-trained path for finches using HiPro and Exact ratios.',
    appliesWhen: {
      speciesGroup: 'finch',
      taskVariant: 'feeding',
      specialTrainingRequired: 'yes',
    },
    steps: [
      {
        id: 'finch-ratio-check',
        title: 'Confirm the exact ratio on the tag before feeding',
        body: 'Finches are tiny enough that the exact ratio matters every time.',
        checklist: [
          'Read the cage tag first.',
          'Use the listed HiPro to Exact ratio, not a default guess.',
          'Common ratios are 50/50, 25/75, or Exact only depending on age.',
        ],
        cautions: [
          'Use the ratio shown for that cage, not a default guess.',
          'These tiny species require the dedicated setup shown near the sanitation station.',
        ],
        alerts: [],
        image: '/guide-images/avian-utensils-and-species.png',
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Types of Birds/Feedings - Finches',
      },
      {
        id: 'finch-syringe',
        title: 'Use the tiny-species syringe setup',
        body: 'Use the tiny-bird hardware, not the normal songbird setup.',
        checklist: [
          'Use a luer lock syringe.',
          'Screw the cannula tip on tightly before feeding.',
          'Sanitize the setup between uses the same way as other bird tools.',
        ],
        cautions: [
          'Do not use a cracked cannula tip.',
          'Do not combine luer slip syringes with cannula tips.',
        ],
        alerts: [
          'If you are not already trained on tiny-species technique, stop and hand off to staff.',
        ],
        image: '/guide-images/avian-utensils-and-species.png',
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Syringes; Types of Birds/Feedings - Finches',
      },
      {
        id: 'finch-stop-early',
        title: 'Watch for overfeeding and stop early when the crop fills',
        body: 'Finches will sometimes beg after they should be done.',
        checklist: [
          'Feed slowly in very small amounts.',
          'Watch crop size closely during the entire feed.',
          'Stop when the crop rounds out, even if the bird is still gaping.',
        ],
        cautions: [
          'Overfeeding finches is a known risk.',
        ],
        alerts: [
          'Any airway contamination or formula at the nares means stop and alert staff.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Types of Birds/Feedings - Finches; When a Bird is Full',
      },
    ],
  },
  {
    id: 'avian-handling-only',
    title: 'Avian Handling and Room Safety',
    summary: 'Fast reference for non-feeding bird tasks.',
    appliesWhen: {
      taskVariant: 'handling',
    },
    steps: [
      {
        id: 'avian-quiet',
        title: 'Start with quiet and escape prevention',
        body: 'For cleaning or non-feeding work, the first job is keeping the room calm and secure.',
        checklist: [
          'Shut the room doors before opening any cage.',
          'Speak only if it is necessary for care coordination.',
          'If a ghillie suit sign is present, wear the listed gear first.',
        ],
        cautions: [
          'No talking except necessary care communication.',
          'If a ghillie suit sign is present, wear both jacket and face mask and do not talk while the cage is open.',
        ],
        alerts: [],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Room rules; Imprinting',
      },
      {
        id: 'avian-hold-and-clean',
        title: 'Block openings and keep babies and nests clean',
        body: 'Move with the assumption that a bird can jump or launch.',
        checklist: [
          'Use your body to block the door or opening while you work.',
          'Clean fast but carefully so babies are not left exposed too long.',
          'Close incubator doors between actions whenever possible.',
        ],
        cautions: [
          'Do not chase birds around the room.',
        ],
        alerts: [
          'If a bird gets loose beyond easy reach, radio staff instead of pursuing it.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Keeping Babies/Nests Clean; Animal Escapes and Emergencies',
      },
    ],
  },
];

const mammalWorkflows: GuideWorkflow[] = [
  {
    id: 'mammal-squirrel-feed',
    title: 'Squirrel Hand Feeding',
    summary: 'Primary feeding path for squirrels with nipple and syringe.',
    appliesWhen: {
      speciesGroup: 'squirrel',
      taskVariant: 'feeding',
      specialTrainingRequired: 'yes',
    },
    steps: [
      {
        id: 'squirrel-01-gather-supplies',
        title: 'Gather squirrel feeding supplies',
        body: 'Gather the squirrel feeding supplies from the treatment room and nursery first.',
        cautions: [
          'Volunteers gather their own supplies.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Feeding Preparation',
      },
      {
        id: 'squirrel-02-read-chart',
        title: 'Read the chart',
        body: 'Read the chart before pulling any formula.',
        cautions: [
          'Check both formula type and ratio.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding',
      },
      {
        id: 'squirrel-03-pull-formula',
        title: 'Pull formula into 1 cc syringes',
        body: 'Pull the formula into 1 cc syringes.',
        cautions: [
          'Under 5 weeks get 32/40 SQ. Over 5 weeks get 20/50 SQ.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding',
      },
      {
        id: 'squirrel-04-get-nipple',
        title: 'Get one short miracle nipple',
        body: 'Get one short miracle nipple for the litter.',
        cautions: [
          'Use the short nipple, not the other size.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding',
      },
      {
        id: 'squirrel-05-warm-syringes',
        title: 'Warm the syringes',
        body: 'Place the syringes in hot water with the tips facing up.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding',
      },
      {
        id: 'squirrel-06-stimulate',
        title: 'Stimulate the squirrel',
        body: 'Stimulate the squirrel before feeding if the age requires it.',
        cautions: [
          'Eyes-closed squirrels need stimulation.',
        ],
        alerts: [
          'If the skin is very red or bleeding, alert staff immediately.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Stimming',
      },
      {
        id: 'squirrel-07-sanitize-gloves',
        title: 'Sanitize your gloves',
        body: 'Sanitize your gloves before the feed starts.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding',
      },
      {
        id: 'squirrel-08-position',
        title: 'Place the squirrel on its stomach',
        body: 'Place the squirrel on its stomach on the counter.',
        cautions: [
          'Use a towel or blanket to prop the baby up.',
          'If you feed off the counter, support the hind feet.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding',
      },
      {
        id: 'squirrel-09-test-temp',
        title: 'Test formula temperature on your wrist',
        body: 'Test the formula temperature on your wrist.',
        cautions: [
          'Formula should feel like nothing or slightly warm, never hot or cold.',
        ],
        alerts: [
          'Never feed a cold or lethargic baby.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Temps; When to Alert Staff; Squirrel Hand Feeding',
      },
      {
        id: 'squirrel-10-place-nipple',
        title: 'Place the nipple in the mouth',
        body: 'Place the nipple in the squirrel mouth.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding',
      },
      {
        id: 'squirrel-11-push-slightly',
        title: 'Push the plunger slightly',
        body: 'Push the syringe plunger slightly to start the feed.',
        cautions: [
          'Start on the slower side.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding; Tips',
      },
      {
        id: 'squirrel-12-go-slow',
        title: 'Go slow',
        body: 'Keep the flow slow enough that formula does not pool or spill.',
        cautions: [
          'Some squirrels will pull the plunger down themselves. Hold the plunger and slow them down.',
        ],
        alerts: [
          'If formula pools, comes out the sides of the mouth, or comes from the nose, stop and alert staff.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding; Tips; Aspiration',
      },
      {
        id: 'squirrel-13-rotate-littermates',
        title: 'Rotate littermates if needed',
        body: 'Rotate to another baby if one baby is feeding too slowly.',
        cautions: [
          'Keep dot IDs and amounts straight.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding; Tips',
      },
      {
        id: 'squirrel-14-call-after-15',
        title: 'Call staff after 15 minutes',
        body: 'Call staff if one squirrel feeding reaches 15 minutes.',
        cautions: [],
        alerts: [
          'Do not keep pushing through a long, difficult feed alone.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding; Tips',
      },
    ],
  },
  {
    id: 'mammal-opossum-feed',
    title: 'Opossum Tube Feeding',
    summary: 'Tube feeding path for opossums with catheter sizing and placement checks.',
    appliesWhen: {
      speciesGroup: 'opossum',
      taskVariant: 'feeding',
      specialTrainingRequired: 'yes',
    },
    steps: [
      {
        id: 'opossum-01-gather-supplies',
        title: 'Gather opossum feeding supplies',
        body: 'Gather the opossum feeding supplies first.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Feeding Preparation',
      },
      {
        id: 'opossum-02-read-chart',
        title: 'Read the chart',
        body: 'Read the chart before choosing formula or tube size.',
        cautions: [
          'Under 45 grams get 32/40 Op. Over 45 grams get 25/30 Op.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-03-pull-formula',
        title: 'Pull the formula',
        body: 'Pull the formula into the syringe.',
        cautions: [
          'Common syringe sizes are 3 cc, 6 cc, or 10 cc max.',
        ],
        alerts: [],
        image: '/guide-images/opossum-tube-feeding.png',
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-04-remove-bubbles',
        title: 'Remove the air bubbles',
        body: 'Point the syringe tip up to remove the air bubbles.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-05-choose-tube',
        title: 'Choose the tube size',
        body: 'Choose the French catheter size for the opossum.',
        cautions: [
          'Most incubator or kennel-cab babies use 3.5 mm. Bigger active babies may need 5 mm.',
        ],
        alerts: [],
        image: '/guide-images/opossum-tube-feeding.png',
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding; Tips',
      },
      {
        id: 'opossum-06-warm-syringe',
        title: 'Warm the syringe',
        body: 'Place the syringe in hot water to warm the formula.',
        cautions: [
          'If the tube is attached, the syringe can go tip-down.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-07-stimulate',
        title: 'Stimulate the opossum if needed',
        body: 'Stimulate the opossum if the age requires it.',
        cautions: [
          'Opossums under 11 weeks need stimulation.',
        ],
        alerts: [
          'If an opossum is straining or not eliminating when expected, alert staff.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Stimming',
      },
      {
        id: 'opossum-08-sanitize-gloves',
        title: 'Sanitize your gloves',
        body: 'Sanitize your gloves before tube placement.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-09-prime-tube',
        title: 'Prime the tube',
        body: 'Push enough formula through the tube to prime it.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-10-test-temp',
        title: 'Test the temperature on your wrist',
        body: 'Test the formula temperature on your wrist.',
        cautions: [
          'Formula must not be hot or cold.',
        ],
        alerts: [
          'Never feed a cold or lethargic baby.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Temps; When to Alert Staff; Opossum Tube Feeding',
      },
      {
        id: 'opossum-11-hold-c-grip',
        title: 'Hold the opossum in a modified C grip',
        body: 'Hold the opossum in a modified C grip.',
        cautions: [
          'A linen burrito can help with a wiggly or grabby opossum.',
        ],
        alerts: [],
        image: '/guide-images/opossum-tube-feeding.png',
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding; Tips',
      },
      {
        id: 'opossum-12-pass-tube',
        title: 'Pass the tube into the stomach',
        body: 'Pass the tube into the stomach.',
        cautions: [
          'Aim toward one side of the back of the mouth.',
          'There should be no resistance.',
        ],
        alerts: [
          'If the tube catches or you feel resistance, stop and ask staff for help.',
        ],
        image: '/guide-images/opossum-tube-feeding.png',
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding; Tips',
      },
      {
        id: 'opossum-13-hold-base',
        title: 'Hold the base of the tube',
        body: 'Hold the base of the tube where it connects to the syringe.',
        cautions: [
          'Milk can spray out if the connection is not held.',
        ],
        alerts: [],
        image: '/guide-images/opossum-tube-feeding.png',
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-14-push-test-amount',
        title: 'Push a small test amount',
        body: 'Push a small test amount of milk first.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-15-check-airway',
        title: 'Check the nose and mouth',
        body: 'Check that no milk is coming out of the nose or mouth.',
        cautions: [],
        alerts: [
          'If milk comes out of the mouth or nose, or the baby coughs or sneezes formula, stop and alert staff.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding; Aspiration',
      },
      {
        id: 'opossum-16-finish-slowly',
        title: 'Finish the feed slowly',
        body: 'Finish the rest of the feed slowly if the airway stays clear.',
        cautions: [
          'The animal should not show distress or rapid breathing during the feed.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-17-pinch-and-remove',
        title: 'Pinch the tube and remove it',
        body: 'Pinch the tube and pull it out slowly when the feed is done.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
    ],
  },
  {
    id: 'mammal-handling',
    title: 'Mammal Handling and Room Safety',
    summary: 'Core non-feeding steps for baby mammals.',
    appliesWhen: {
      taskVariant: 'handling',
    },
    steps: [
      {
        id: 'mammal-quiet',
        title: 'Start with quiet and escape prevention',
        body: 'Before handling, make the room safe and quiet.',
        checklist: [
          'Shut both Mammal Nursery doors before opening cages.',
          'Stay quiet except for necessary care communication.',
          'Handle only the assigned baby or litter.',
        ],
        cautions: [
          'No talking beyond necessary care communication.',
        ],
        alerts: [
          'If an active animal gets away from your immediate reach, shut doors, keep eyes on it, and radio staff rather than chasing it.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Room rules; Animal Escapes and Emergencies',
      },
      {
        id: 'mammal-c-grip',
        title: 'Use the C grip and proper glove choice',
        body: 'This is the baseline hold before transport or care.',
        checklist: [
          'Put thumb and middle finger around the shoulder girdle, not the neck.',
          'Support the body and keep chest pressure light.',
          'Use nitrile for all babies; switch to leather for older squirrels and opossums.',
        ],
        cautions: [
          'Older babies may need a football hold against your body.',
          'Babies can jump or wiggle suddenly.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Holding Baby Mammals',
      },
      {
        id: 'mammal-dots',
        title: 'Track each individual by dot markings',
        body: 'Before you rotate babies through tasks, lock in who is who.',
        checklist: [
          'Check each baby for dot location and number.',
          'Match the dot ID to the chart before feeding or stimulation.',
          'Tell staff if a dot is missing or unclear.',
        ],
        cautions: [
          'Keep dot identities straight when rotating littermates through stimulation or feeding.',
        ],
        alerts: [
          'If dots are unclear or wearing off, tell staff so they can be refreshed.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Dots!',
      },
    ],
  },
];

const formulaWorkflows: GuideWorkflow[] = [
  {
    id: 'formula-mixing',
    title: 'Formula Mixing Workflow',
    summary: 'For preparing formula containers based on the staff-made list.',
    appliesWhen: {},
    steps: [
      {
        id: 'formula-01-get-list',
        title: 'Get the formula list',
        body: 'Get the staff-made formula list first.',
        cautions: [
          'Ask staff for a list if one has not been made yet.',
        ],
        alerts: [],
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Formula List',
      },
      {
        id: 'formula-02-read-container',
        title: 'Read the container abbreviation',
        body: 'Read the container abbreviation on the list.',
        cautions: [],
        alerts: [],
        image: '/guide-images/formula-containers-and-station.png',
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Choosing a Container',
      },
      {
        id: 'formula-03-choose-container',
        title: 'Choose the container',
        body: 'Choose the matching container.',
        cautions: [],
        alerts: [],
        image: '/guide-images/formula-containers-and-station.png',
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Choosing a Container',
      },
      {
        id: 'formula-04-check-water',
        title: 'Choose the correct water',
        body: 'Choose the correct water before mixing.',
        cautions: [
          'Use pre-boiled tap water for most formula.',
          'Use spring water for Eastern cottontail formula.',
        ],
        alerts: [],
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Water Choices',
      },
      {
        id: 'formula-05-read-ratio-chart',
        title: 'Read the mixing ratio chart',
        body: 'Read the Formula Mixing Guide chart on the wall.',
        cautions: [
          'Ratios are by volume, not by weight.',
        ],
        alerts: [],
        image: '/guide-images/formula-containers-and-station.png',
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Mixing the Formula',
      },
      {
        id: 'formula-06-measure-to-container',
        title: 'Measure to the container target',
        body: 'Measure enough mixture to fill the container to the target level.',
        cautions: [
          'Fill to the top unless the list says otherwise.',
        ],
        alerts: [],
        image: '/guide-images/formula-containers-and-station.png',
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Choosing a Container; Mixing the Formula',
      },
      {
        id: 'formula-07-shake-or-blend',
        title: 'Mix the formula',
        body: 'Mix the formula with the correct method for the container size.',
        cautions: [
          'Shake specimen cups with a blender ball.',
          'Blend anything larger than a medium specimen cup.',
          'Do not go above the Magic Bullet fill line.',
        ],
        alerts: [],
        image: '/guide-images/formula-containers-and-station.png',
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Mixing the Formula',
      },
      {
        id: 'formula-08-add-lactase',
        title: 'Add lactase if this is opossum formula',
        body: 'Add lactase drops if the formula is for opossums.',
        cautions: [
          'Use the Lactase Drop Amounts chart on the wall.',
        ],
        alerts: [],
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Mixing the Formula',
      },
      {
        id: 'formula-09-alert-new-container',
        title: 'Alert staff if you opened a new formula powder',
        body: 'Alert staff if you had to open a brand-new formula container.',
        cautions: [
          'Probiotics need to be added before use.',
        ],
        alerts: [],
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Mixing the Formula',
      },
      {
        id: 'formula-10-label',
        title: 'Label the container',
        body: 'Label the container with the formula name and expiration.',
        cautions: [
          'Include the species abbreviation after the ratio.',
          'Use Exp., date, and AM or PM.',
        ],
        alerts: [],
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Labels',
      },
      {
        id: 'formula-11-store',
        title: 'Store the finished formula in the fridge',
        body: 'Store the finished formula in the Formula Fridge.',
        cautions: [
          'Try to consolidate newer formula together.',
          'Fox Valley formula expires 24 hours after mixing.',
        ],
        alerts: [
          'If a mixed jar is running low, ask staff if more needs to be made.',
        ],
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Water Choices; Labels',
      },
    ],
  },
];

const qualityWorkflows: GuideWorkflow[] = [
  {
    id: 'quality-dishes',
    title: 'Quality Care - Dishes',
    summary: 'Dishwashing and sanitizing workflow for kitchen equipment.',
    appliesWhen: {
      taskVariant: 'dishes',
    },
    steps: [
      {
        id: 'qc-dishes-01-put-on-gloves',
        title: 'Put on gloves',
        body: 'Put on gloves before handling dirty dishes.',
        cautions: ['Dirty dishes, toys, and cans are kept on the Dirty Dish Cart.'],
        alerts: [],
        image: '/guide-images/quality-care-dishes.png',
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-02-plug-drain',
        title: 'Plug the right-side drain',
        body: 'Plug the right-side sink drain.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-03-fill-soapy-water',
        title: 'Fill the sink with soapy water',
        body: 'Fill the sink with Dawn soapy water.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-04-swap-strainer',
        title: 'Swap in the strainer when refilling',
        body: 'Swap the stopper for the strainer when draining and refilling the sink.',
        cautions: ['Only water should go down the drain because the building has old pipes.'],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-05-soak-safe-items',
        title: 'Soak only the safe items',
        body: 'Soak dishes if needed, but do not soak blades.',
        cautions: ['Suds make blades hard to see.'],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-06-wash-formula-bin-first',
        title: 'Wash the Formula Containers Only bin first',
        body: 'Wash the items in the Formula Containers Only bin first.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-07-rinse-recycling',
        title: 'Rinse cans and recyclable plastics',
        body: 'Rinse cans and recyclable plastic containers before recycling them.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-08-check-dishwasher',
        title: 'Check whether the dishwasher is working',
        body: 'Check whether the dishwasher is the active sanitation method.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-09-check-plunger',
        title: 'Check the plunger and cylinder',
        body: 'If the dishwasher is working, check that the plunger is down and the cylinder is filled with water.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-10-run-dishwasher',
        title: 'Run the dishwasher rack',
        body: 'Slide the rack in and pull the side lever down to start the dishwasher.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-11-make-bleach-dilution',
        title: 'Make the bleach dilution if the dishwasher is down',
        body: 'If the dishwasher is not working, fill the tote bin to the line and add 4.5 cups of 6 percent bleach.',
        cautions: ['Use the hose to fill the bin more efficiently.'],
        alerts: ['If bleach concentration is different, stop and ask staff before mixing.'],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-12-soak-10-minutes',
        title: 'Soak for 10 minutes',
        body: 'Soak dishes in the bleach dilution for 10 minutes.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-13-rinse-left-sink',
        title: 'Rinse in the left sink water',
        body: 'Rinse the sanitized dishes in the left sink water.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-14-use-drying-rack',
        title: 'Place the dishes on the drying rack',
        body: 'Place the clean dishes on the drying rack.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-15-put-away-dry',
        title: 'Put away the dry dishes',
        body: 'Put away the dry dishes using the labeled shelves and bins.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
    ],
  },
  {
    id: 'quality-laundry',
    title: 'Quality Care - Laundry',
    summary: 'Laundry workflow for linens and soft goods.',
    appliesWhen: {
      taskVariant: 'laundry',
    },
    steps: [
      {
        id: 'qc-laundry-01-put-on-gloves',
        title: 'Put on gloves',
        body: 'Put on gloves before handling dirty linens.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-02-unlock-washer',
        title: 'Unlock the washer',
        body: 'Push the unlock button on the washing machine.',
        cautions: ['You may need to push it more than once.'],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-03-open-door',
        title: 'Open the washer door',
        body: 'Lift the latch and open the washer door.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-04-load-linens',
        title: 'Load the dirty linens',
        body: 'Shake out the dirty linens and load the washer to about three-quarters full.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-05-close-and-latch',
        title: 'Close and latch the washer door',
        body: 'Close the door and shut the latch.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-06-start-detergent',
        title: 'Start detergent',
        body: 'Push start on the remote attachment to run the detergent.',
        cautions: ['You may need to push it more than once.'],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-07-start-washer',
        title: 'Start the washer',
        body: 'Push start on the washing machine itself.',
        cautions: ['Watch for the water to begin flowing so you know it started.'],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-08-move-to-dryer',
        title: 'Move the wash to the dryer',
        body: 'Move the washed linens into the dryer when the washer finishes.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-09-clean-lint-trap',
        title: 'Clean the lint trap',
        body: 'Clean the lint trap before starting the dryer.',
        cautions: ['Pull off the bottom base door and reach to the back with the broom and dustpan.'],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-10-start-dryer',
        title: 'Start the dryer',
        body: 'Push start on the dryer.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-11-fold-linens',
        title: 'Fold the dry linens',
        body: 'Fold the dry linens.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-12-put-away-linens',
        title: 'Put the linens away',
        body: 'Put the folded linens away on the labeled shelves and bins.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-13-discard-damaged',
        title: 'Discard damaged linens',
        body: 'Throw out any linen that is frayed or has holes.',
        cautions: [],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry; Other QC Tasks',
      },
    ],
  },
  {
    id: 'quality-other',
    title: 'Quality Care - Other QC Tasks',
    summary: 'Downtime work when dishes and laundry are already under control.',
    appliesWhen: {
      taskVariant: 'other',
    },
    steps: [
      {
        id: 'qc-ask-staff',
        title: 'Ask staff for the highest-priority support task first',
        body: 'Ask staff which support task is most urgent.',
        cautions: ['Downtime quality care is expected, not optional.'],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Other QC Tasks',
      },
      {
        id: 'qc-housekeeping',
        title: 'Choose one housekeeping task',
        body: 'Choose one housekeeping task from the blackboard or the room need you were assigned.',
        cautions: [
          'Use the room-specific cleaning tools: kitchen tools in the box room, purple patient tools in Runs, and brown hallway tools outside the volunteer breakroom.',
        ],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Other QC Tasks',
      },
    ],
  },
];

export const guideEntries: GuideEntry[] = [
  {
    id: 'avian-nursery',
    type: 'workflow',
    title: 'Avian Nursery',
    shortTitle: 'Avian',
    description: 'Timer bird feeding, syringe choice, room rules, and escalation notes for volunteer bird care.',
    accent: 'sunrise',
    icon: 'Wing',
    sourceDocs: ['Avian Nursery Guide - VOLUNTEERS.pdf'],
    selectors: birdSelectors,
    quickNotes: [
      'Only cages with a green feeding tag are on a timer.',
      'Do not feed cold or lethargic birds.',
      'Special birds may require staff-only handling.',
    ],
    trainingNote: 'Tiny species and hummingbirds need specific training.',
    relatedReferenceIds: ['baby-birds-class', 'volunteer-handbook'],
    workflows: birdWorkflows,
  },
  {
    id: 'mammal-nursery',
    type: 'workflow',
    title: 'Mammal Nursery',
    shortTitle: 'Mammals',
    description: 'Baby mammal handling, squirrel hand feeding, opossum tube feeding, and nursery safety.',
    accent: 'meadow',
    icon: 'Paw',
    sourceDocs: ['Mammal Nursery Guide - VOLUNTEERS.pdf'],
    selectors: mammalSelectors,
    quickNotes: [
      'Use dot markings to track littermates.',
      'Warmth matters before every feeding.',
      'Tube feeding requires checked-off technique.',
    ],
    trainingNote: 'If you are not trained on the feeding technique, this guide routes you to stop and get staff.',
    relatedReferenceIds: ['baby-mammals-class', 'volunteer-handbook'],
    workflows: mammalWorkflows,
  },
  {
    id: 'formula-how-to',
    type: 'workflow',
    title: 'Formula How To',
    shortTitle: 'Formula',
    description: 'Standalone support workflow for container choice, mixing, water selection, and labeling.',
    accent: 'copper',
    icon: 'Flask',
    sourceDocs: ['Formula How To Guide.pdf'],
    selectors: [
      {
        key: 'speciesGroup',
        label: 'Task Area',
        helper: 'This entry is a single main workflow.',
        options: [{ value: 'formula', label: 'Formula prep' }],
      },
      {
        key: 'ageStage',
        label: 'Stage',
        helper: 'Formula prep uses one general path.',
        options: [{ value: 'general', label: 'General' }],
      },
      {
        key: 'taskVariant',
        label: 'Task Variant',
        helper: 'This entry uses one workflow.',
        options: [{ value: 'mixing', label: 'Mixing and labeling' }],
      },
      {
        key: 'specialTrainingRequired',
        label: 'Training Status',
        helper: 'Use staff confirmation when the list or powder is unclear.',
        options: [
          { value: 'no', label: 'No extra training confirmed' },
          { value: 'yes', label: 'Yes, staff already trained me' },
        ],
      },
    ],
    quickNotes: [
      'Use the staff-made list, not memory.',
      'Ratios are by volume.',
      'Opossum formula needs lactase drops.',
    ],
    relatedReferenceIds: ['baby-mammals-class'],
    workflows: formulaWorkflows,
  },
  {
    id: 'quality-care',
    type: 'workflow',
    title: 'Quality Care',
    shortTitle: 'QC',
    description: 'Housekeeping-style volunteer work including dishes, laundry, and other support tasks.',
    accent: 'harbor',
    icon: 'Spark',
    sourceDocs: ['Quality Care Guide.pdf'],
    selectors: [
      {
        key: 'speciesGroup',
        label: 'Task Area',
        helper: 'Choose the support task area you are doing.',
        options: [{ value: 'quality-care', label: 'Quality care support' }],
      },
      {
        key: 'ageStage',
        label: 'Stage',
        helper: 'Quality care does not use age-based branching.',
        options: [{ value: 'general', label: 'General' }],
      },
      {
        key: 'taskVariant',
        label: 'Task Variant',
        helper: 'Pick a support task.',
        options: [
          { value: 'dishes', label: 'Dishes' },
          { value: 'laundry', label: 'Laundry' },
          { value: 'other', label: 'Other QC tasks' },
        ],
      },
      {
        key: 'specialTrainingRequired',
        label: 'Training Status',
        helper: 'Some projects still need staff assignment first.',
        options: [
          { value: 'no', label: 'No extra training confirmed' },
          { value: 'yes', label: 'Yes, staff already trained me' },
        ],
      },
    ],
    quickNotes: [
      'Quality care is expected during downtime.',
      'Ask staff for the most urgent support need first.',
      'Use labeled tools and shelves to keep rooms organized.',
    ],
    relatedReferenceIds: ['volunteer-handbook'],
    workflows: qualityWorkflows,
  },
];

export const referenceDocs: ReferenceDoc[] = [
  {
    id: 'volunteer-handbook',
    type: 'reference',
    title: 'Volunteer Handbook',
    shortTitle: 'Handbook',
    description: 'Policies, conduct expectations, shift rules, communication limits, and RVS rules.',
    accent: 'slate',
    icon: 'Book',
    sourceDoc: 'WLC Vol HB.pdf',
    sections: [
      {
        id: 'conduct',
        title: 'Standards of Conduct',
        summary: 'General behavior, conflict resolution, corrective action, confidentiality, and professionalism expectations.',
        bullets: [
          'Use the handbook for workplace conduct, conflict escalation, and social media expectations.',
          'Confidentiality, corrective action, and dismissal policies are in this document rather than the nursery guides.',
        ],
      },
      {
        id: 'quiet',
        title: 'No Talking / Cell Phone Policy',
        summary: 'The handbook reinforces the wildlife-center-wide quiet rule and limits on phone use.',
        bullets: [
          'Review this before volunteering if you need the full center-wide wording instead of room-specific reminders.',
        ],
      },
      {
        id: 'shift',
        title: 'Shift, Call-Off, and Weather Policies',
        summary: 'Use this for attendance rules, shift commitments, call-offs, and inclement weather.',
        bullets: [
          'This is the reference to open when you have a scheduling or attendance question rather than an animal-care question.',
        ],
      },
      {
        id: 'rvs',
        title: 'Rabies Vector Species Policy',
        summary: 'Rules around RVS handling are handbook material, not nursery workflow steps.',
        bullets: [
          'Consult this before assuming you are permitted to handle a species outside the nursery flow.',
        ],
      },
    ],
  },
  {
    id: 'baby-birds-class',
    type: 'reference',
    title: 'BBClass 2023',
    shortTitle: 'Bird Class',
    description: 'Bird development, new admit basics, and baby bird ID context.',
    accent: 'sunrise',
    icon: 'Feather',
    sourceDoc: 'BBClass 2023.pdf',
    sections: [
      {
        id: 'development',
        title: 'Precocial vs. Altricial',
        summary: 'A quick refresher on baby bird developmental categories.',
        bullets: [
          'Precocial babies hatch with eyes open and more independence.',
          'Altricial babies hatch helpless and need nest-based care.',
        ],
      },
      {
        id: 'admits',
        title: 'Newly Admitted Birds',
        summary: 'Baby birds are placed in incubators on admit and checked by staff after warming.',
        bullets: [
          'Use this section as context, not a replacement for the current Avian Nursery volunteer guide.',
          'If a newly admitted bird looks unstable, alert staff immediately.',
        ],
      },
      {
        id: 'id',
        title: 'Baby Bird ID',
        summary: 'Bird ID is hard, and this class document helps with broad orientation and recognition.',
        bullets: [
          'Use it when you need extra context beyond the cage chart and alpha code list.',
        ],
      },
    ],
  },
  {
    id: 'baby-mammals-class',
    type: 'reference',
    title: 'Baby Mammals Class',
    shortTitle: 'Mammal Class',
    description: 'Class-style overview of core mammal groups, new admits, and developmental context.',
    accent: 'meadow',
    icon: 'Leaf',
    sourceDoc: 'Baby Mammals class.pdf',
    sections: [
      {
        id: 'big-three',
        title: 'The Big 3',
        summary: 'Squirrels, Virginia opossums, and Eastern cottontails are the main volunteer-facing groups.',
        bullets: [
          'Use this document for context and patterns across species, not only step-by-step feeding.',
        ],
      },
      {
        id: 'new-admits',
        title: 'New Admits',
        summary: 'New mammal admits go half on a heating pad and get a staff medical exam.',
        bullets: [
          'Littermates may be marked with White-Out or nail polish so they can be tracked separately.',
        ],
      },
      {
        id: 'development',
        title: 'Development and Care Context',
        summary: 'Broad orientation for age staging and what changes as babies mature.',
        bullets: [
          'Use this alongside the Mammal Nursery workflow when you want more context than the action cards show.',
        ],
      },
    ],
  },
];

export const allEntries = [...guideEntries, ...referenceDocs];

export const findGuideEntry = (id?: string) =>
  guideEntries.find((entry) => entry.id === id);

export const findReferenceDoc = (id?: string) =>
  referenceDocs.find((doc) => doc.id === id);

export const findMatchingWorkflows = (
  entry: GuideEntry,
  selection: Partial<Record<SelectorKey, string>>,
) =>
  entry.workflows.filter((workflow) =>
    Object.entries(workflow.appliesWhen).every(
      ([key, value]) => selection[key as SelectorKey] === value || value === undefined,
    ),
  );

export const getFirstWorkflowForEntry = (entry: GuideEntry) => entry.workflows[0];

export const getSelectionKey = makeSelectionKey;

export const getBlockedSelectionMessage = (
  entryId: string,
  selection: Partial<Record<SelectorKey, string>>,
) => {
  if (entryId === 'mammal-nursery' && selection.taskVariant === 'feeding' && selection.specialTrainingRequired !== 'yes') {
    return {
      title: 'Do not start mammal feeding from this screen yet',
      body: 'Squirrel feeding and opossum tube feeding need hands-on checkoff first. Get a staff member or checked-off volunteer, then come back and set training to confirmed.',
      actions: [
        'Show the cage chart to staff.',
        'Ask who is checked off for this feed.',
        'Do not warm formula and try anyway.',
      ],
    };
  }

  if (
    entryId === 'avian-nursery' &&
    selection.taskVariant === 'feeding' &&
    selection.speciesGroup &&
    ['finch', 'insectivore', 'hummingbird'].includes(selection.speciesGroup) &&
    selection.specialTrainingRequired !== 'yes'
  ) {
    return {
      title: 'This bird type needs staff-specific training',
      body: 'Tiny birds, insectivores, and hummingbirds are not a general volunteer feeding path.',
      actions: [
        'Keep the cage shut until trained help arrives.',
        'Tell staff exactly which species group is on the tag.',
        'Do not substitute the standard songbird workflow.',
      ],
    };
  }

  if (entryId === 'avian-nursery' && selection.taskVariant === 'feeding' && selection.speciesGroup === 'not-on-timer') {
    return {
      title: 'This is not a volunteer timer-feed case',
      body: 'Adult songbirds, waterbirds, pigeons, doves, and birds of prey are not handled through the normal timer-bird flow.',
      actions: [
        'Recheck whether the cage really has a green timer tag.',
        'If not, stop here and confirm the assignment with staff.',
      ],
    };
  }

  return null;
};
