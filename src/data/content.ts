import {
  GuideEntry,
  GuideWorkflow,
  ReferenceDoc,
  SelectorDefinition,
  SelectorKey,
} from '../types';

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

const supportSelectors: SelectorDefinition[] = [
  {
    key: 'speciesGroup',
    label: 'Task Area',
    helper: 'Pick the support task you need.',
    options: [],
  },
  {
    key: 'ageStage',
    label: 'Stage',
    helper: 'This entry uses task-specific options instead.',
    options: [{ value: 'general', label: 'General' }],
  },
  {
    key: 'taskVariant',
    label: 'Task Variant',
    helper: 'Choose the task on the screen below.',
    options: [],
  },
  {
    key: 'specialTrainingRequired',
    label: 'Training Status',
    helper: 'Most support tasks are volunteer-safe, but some still require staff confirmation.',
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
        id: 'avian-room-rules',
        title: 'Set up the room before opening anything',
        body: 'Keep Avian Nursery doors shut, stay quiet, and focus only on the assigned cage or incubator. If your bird timer goes off, stop other work within one to two minutes and feed your birds.',
        cautions: [
          'Do not peek into cages you are not actively feeding or cleaning.',
          'Do not talk to animals. Imprinting and stress can make wildlife non-releasable.',
        ],
        alerts: [
          'If a bird escapes and flies, shut doors, keep eyes on the bird, post the Loose Bird sign, and radio staff.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Room rules; Animal Escapes and Emergencies; Bird Timer Board',
      },
      {
        id: 'avian-identify-diet',
        title: 'Read the green tag and confirm the bird group',
        body: 'Green tags identify timer birds, tell you the food type, and show how often to feed. Standard songbirds on timers get HiPro only unless listed as a special bird.',
        cautions: [
          'Only cages with a green feeding tag are on a timer.',
          'Mixed-species cages are possible. Use the chart and alpha codes before feeding.',
        ],
        alerts: [],
        image: '/guide-images/avian-utensils-and-species.png',
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Types of Birds/Feedings; Alpha Codes',
      },
      {
        id: 'avian-syringe-setup',
        title: 'Choose the correct syringe and sanitize it',
        body: 'Use a 1cc luer slip syringe by itself for normal songbirds. Wash feeding utensils in warm soapy water, then pull up Nolvasan and leave the syringe sanitized for the next feeding.',
        cautions: [
          'Never put a cannula tip on a luer slip syringe.',
          'Change soapy water regularly and sanitize all utensils between uses.',
        ],
        alerts: [],
        image: '/guide-images/avian-utensils-and-species.png',
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Feeding Utensils and Sanitation; Syringes; Sanitation Station',
      },
      {
        id: 'avian-feed-technique',
        title: 'Feed slowly and place the syringe tip far enough back',
        body: 'Hold the syringe with hitchhiker hands for control. Pull up the correct diet, wipe excess food, and insert the tip far back in the mouth past the glottis while staying gentle. Dispense small amounts and wait for each swallow.',
        cautions: [
          'Typical small increments are around 0.10 cc for many species.',
          'Do not force food if the bird is not coordinating swallowing.',
        ],
        alerts: [
          'If food enters the airway, gets into the nares, or the bird flicks its head after food goes in, stop and alert staff.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'How to Syringe Feed a Bird',
      },
      {
        id: 'avian-gape-and-stop',
        title: 'Use gape response and crop fullness to know when to stop',
        body: 'Try motion, changing shadows, or gently tapping the nest edge to trigger a gape. Stop when the bird stops gaping or the crop looks full and rounded, about two-thirds of the size of the bird’s head.',
        cautions: [
          'The goal is full digestion between feedings, so do not overfeed.',
          'Finches especially can continue gaping even when full.',
        ],
        alerts: [
          'Never feed a cold, lethargic, squinting, puffed-up, or labored-breathing bird. Alert staff instead.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Feeding Tips; When a Bird is Full',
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
        body: 'Finches use HiPro and Exact in a ratio listed on the tag. The common ratios are 50/50 for the youngest birds, 25/75 for mid-stage birds, and 0/100 Exact for the oldest birds.',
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
        body: 'For finches, use a luer lock syringe with a cannula tip screwed on securely. Clean and sanitize the setup between uses just like other bird feeding tools.',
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
        body: 'Finches often continue gaping even after they are full. Feed slowly, watch the crop rather than the mouth, and stop when the crop is rounded.',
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
    id: 'avian-special-birds-stop',
    title: 'Special Bird Escalation',
    summary: 'Use this when a bird is staff-only or training-specific.',
    appliesWhen: {
      taskVariant: 'feeding',
      specialTrainingRequired: 'no',
    },
    steps: [
      {
        id: 'avian-trained-only-stop',
        title: 'Stop if the bird is a trained-only case',
        body: 'Finches, wrens and other insectivores, and hummingbirds all have specialized diets or techniques. If you are not specifically trained, do not improvise.',
        cautions: [
          'Staff-only feeding appears explicitly in the guide for several species groups.',
        ],
        alerts: [
          'Tell staff immediately if your timer bird falls into a trained-only category and you are not checked off for it.',
        ],
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Types of Birds/Feedings - special birds',
      },
      {
        id: 'avian-not-on-timer',
        title: 'Do not hand feed groups that are not on timers',
        body: 'Adult songbirds, waterbirds, pigeons and doves, and birds of prey are not normal volunteer timer-feed cases. Those groups are either not supplementally fed, or are hand/tube fed by staff.',
        cautions: [
          'Only green-tag timer cages should trigger this workflow.',
        ],
        alerts: [
          'If you are unsure whether a cage is on timer status, stop and confirm with staff before opening it.',
        ],
        image: '/guide-images/avian-utensils-and-species.png',
        sourceDoc: 'Avian Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Birds NOT on timers',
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
        body: 'Stay quiet, shut room doors while cages are open, and focus only on the cage you are servicing.',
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
        body: 'When birds are flighty, use your body to block incubator or cage openings. Clean incubators regularly and avoid leaving babies exposed to stress or cold for longer than needed.',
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
        id: 'squirrel-check-chart',
        title: 'Read the chart and pull the correct formula ratio',
        body: 'Use 1 cc syringes and one short miracle nipple per litter. Squirrels under 5 weeks get 32/40 SQ and squirrels over 5 weeks get 20/50 SQ.',
        cautions: [
          'Check both formula type and ratio before you pull syringes.',
          'Warm syringes tip-up in hot water before feeding.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding',
      },
      {
        id: 'squirrel-prep',
        title: 'Stimulate, sanitize, and position the squirrel correctly',
        body: 'Stimulate the squirrel first when indicated, sanitize gloves, and place the squirrel on its stomach on a counter with towel support. If feeding off the counter, the hind feet must be supported and never left hanging.',
        cautions: [
          'Warmth matters. Extra young babies may need heat support while eating.',
          'A loose blanket burrito over the head can reduce stress for some babies.',
        ],
        alerts: [],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Stimming; Squirrel Hand Feeding; Tips',
      },
      {
        id: 'squirrel-feed',
        title: 'Feed slowly enough to avoid pooling or aspiration',
        body: 'Test formula temperature on your wrist. Place the nipple in the mouth, push very slightly, and go slow enough that formula does not pool or spill from the mouth or nose.',
        cautions: [
          'Some squirrels pull the plunger themselves. Resist that speed and slow them down.',
          'Each squirrel will have its own safe feeding rhythm.',
        ],
        alerts: [
          'Do not force a squirrel to eat. If formula is coming from the nose or mouth, stop and alert staff.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding; Aspiration',
      },
      {
        id: 'squirrel-tough-eater',
        title: 'Manage slow or difficult eaters without rushing',
        body: 'If a single feeding reaches 15 minutes, check in with staff. In litters, rotate babies in small amounts if needed, keep track of dots and amounts, and aim for at least half the written feeding amount on tough eaters.',
        cautions: [
          'Do not lose track of dot IDs in a litter.',
        ],
        alerts: [
          'Never feed a chilled, lethargic, squinting, puffed-up, or labored-breathing baby. Alert staff instead.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Squirrel Hand Feeding; When to Alert Staff',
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
        id: 'opossum-chart',
        title: 'Check weight threshold and draw the right formula',
        body: 'Look at the chart first. Opossums under 45 grams get 32/40 Op and opossums over 45 grams get 25/30 Op. Remove air bubbles and choose a syringe size that matches the amount; the tube controls flow.',
        cautions: [
          'Common syringe sizes are 3 cc, 6 cc, or 10 cc max.',
        ],
        alerts: [],
        image: '/guide-images/opossum-tube-feeding.png',
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding',
      },
      {
        id: 'opossum-prep',
        title: 'Pick tube size, prep it, and warm formula',
        body: 'Grab one French catheter tube per litter. Most incubator or kennel-cab opossums use the smallest 3.5 mm tube; larger active babies may need a 5 mm tube. Warm the syringe, stimulate if needed, sanitize gloves, prime the tube with formula, and test temperature on your wrist.',
        cautions: [
          'Lubricant can help with dehydrated or difficult babies.',
          'Keep incubator doors closed between babies to preserve heat.',
        ],
        alerts: [],
        image: '/guide-images/opossum-tube-feeding.png',
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding; Tips',
      },
      {
        id: 'opossum-place-tube',
        title: 'Pass the tube with control and confirm stomach placement',
        body: 'Hold the opossum in a modified C grip and advance the tube gently toward one side of the back of the mouth. Good signs include smooth passage with no resistance, measured depth reaching the stomach mark, and feeling the tube brush the stomach with your pinky.',
        cautions: [
          'Sometimes the tongue must be gently worked around.',
          'A linen burrito or finger control may help with wiggly opossums.',
        ],
        alerts: [
          'If the tube catches or you meet resistance, stop and ask staff for help.',
        ],
        image: '/guide-images/opossum-tube-feeding.png',
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding; Tips',
      },
      {
        id: 'opossum-dispense',
        title: 'Hold the tube base and dispense slowly',
        body: 'Hold the base of the tube where it meets the syringe so it does not blow off. Give a small amount first, check that nothing exits the nose or mouth, then continue slowly. Pinch the tube before withdrawing it.',
        cautions: [
          'The animal should not show distress or rapid breathing during the feed.',
        ],
        alerts: [
          'If formula exits the mouth or nose, or the animal coughs or sneezes formula, stop the feeding, set the baby down safely, and alert staff.',
        ],
        image: '/guide-images/opossum-tube-feeding.png',
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'Opossum Tube Feeding; Aspiration',
      },
    ],
  },
  {
    id: 'mammal-no-training-stop',
    title: 'Mammal Feeding Escalation',
    summary: 'Stop here when the task requires trained mammal feeding.',
    appliesWhen: {
      taskVariant: 'feeding',
      specialTrainingRequired: 'no',
    },
    steps: [
      {
        id: 'mammal-stop',
        title: 'Do not improvise mammal feeding without training',
        body: 'Squirrel hand feeding and opossum tube feeding both depend on chart reading, safe positioning, and aspiration prevention. If you are not trained, the safest action is to get staff or a checked-off volunteer.',
        cautions: [
          'Even a correct formula ratio can be dangerous if the delivery technique is wrong.',
        ],
        alerts: [
          'If the animal is chilled, lethargic, squinting, puffed-up, breathing hard, or declining, alert staff immediately instead of feeding.',
        ],
        sourceDoc: 'Mammal Nursery Guide - VOLUNTEERS.pdf',
        sourceSection: 'When to Alert Staff; Squirrel Hand Feeding; Opossum Tube Feeding',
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
        body: 'Keep both Mammal Nursery doors shut while cages are open, stay quiet, and handle only the assigned baby or litter.',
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
        body: 'Place thumb and middle finger around the shoulder girdle, not the neck. Support the body and keep pressure light on the chest. Use nitrile gloves for all babies, leather gloves for squirrels over 6 weeks and opossums over 12 weeks.',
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
        body: 'Use the white-out or nail polish dots to tell littermates apart. Dot location and number match the charted identity, so make sure dots are visible before you start care tasks.',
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
        id: 'formula-list',
        title: 'Start with the staff-made formula list',
        body: 'Use the daily list to confirm container size, exact powder, species designation, and whether the task is formula or another support mix such as Exact or Critical Care.',
        cautions: [
          'Ask staff for a list if one has not been made yet.',
        ],
        alerts: [],
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Formula List',
      },
      {
        id: 'formula-container',
        title: 'Choose the correct container and fill it to the top',
        body: 'Use the specified container abbreviation: small, medium, or large specimen cup; small or large magic bullet; peanut butter jar; or pitcher. Fill to the top unless the list says otherwise.',
        cautions: [
          'Honor the fill lines on Magic Bullet containers.',
          'Do not guess container names; use the list exactly.',
        ],
        alerts: [],
        image: '/guide-images/formula-containers-and-station.png',
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Choosing a Container',
      },
      {
        id: 'formula-mix',
        title: 'Mix with the correct method and ratio chart',
        body: 'Shake specimen cups with a metal blender ball inside. Blend anything larger than a medium specimen cup, then pour it into the assigned container. Use the Formula Mixing Guide chart for the powder-to-water ratio by volume.',
        cautions: [
          'Parts are by volume, not weight.',
          'Bubbles and froth do not count as a full container.',
        ],
        alerts: [],
        image: '/guide-images/formula-containers-and-station.png',
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Mixing the Formula',
      },
      {
        id: 'formula-water',
        title: 'Use the right water and opossum additives',
        body: 'Use pre-boiled tap water for all formula and liquid diets except Eastern cottontail formula, which uses spring water from the blue-labeled kettle. Add lactase drops to opossum formula according to the wall chart.',
        cautions: [
          'Water should be warm or hot enough to dissolve powder, not cold.',
          'If you open a brand-new formula container, alert staff because probiotics must be added before use.',
        ],
        alerts: [],
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Water Choices; Mixing the Formula',
      },
      {
        id: 'formula-label',
        title: 'Label and store the finished formula correctly',
        body: 'Every formula container needs the formula name and expiration time on the label. Fox Valley formula expires 24 hours after mixing unless a different expiry chart applies to a non-Fox Valley powder.',
        cautions: [
          'Let formula rest when possible; ideally at least 6 hours prior to use.',
        ],
        alerts: [
          'If a mixed jar is running low, ask staff whether more should be made before it becomes urgent.',
        ],
        sourceDoc: 'Formula How To Guide.pdf',
        sourceSection: 'Labels; Formula Powder',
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
        id: 'qc-dishes-start',
        title: 'Set up the sink and start with gloves',
        body: 'Wear gloves, plug the right-side sink drain, and fill the sink with soapy Dawn water. Dirty dishes, toys, and cans come from the Dirty Dish Cart next to the kitchen sink.',
        cautions: [
          'When refilling the sink, replace the stopper with the strainer quickly.',
          'Only water should go down the drain because the building has old pipes.',
        ],
        alerts: [],
        image: '/guide-images/quality-care-dishes.png',
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishes-order',
        title: 'Wash in a safe order and separate special items',
        body: 'Soak dishes if needed, but never soak blades. Wash formula containers first, then continue through the rest of the dish cart. Rinse cans and recyclable plastic containers and recycle them when clean.',
        cautions: [
          'Suds make blades hard to see, so knives and scissors do not get soaked.',
        ],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Dishes',
      },
      {
        id: 'qc-dishwasher',
        title: 'Choose dishwasher mode or bleach-sanitize mode',
        body: 'If the dishwasher is working, confirm the plunger is down and the cylinder has water, then rack dishes and pull the side lever. If not, make the bleach dilution, soak for 10 minutes, rinse, and put items on the drying rack.',
        cautions: [
          'The bleach fallback uses 4.5 cups of 6 percent bleach in the filled tote bin line.',
        ],
        alerts: [
          'If bleach concentration is different, stop and ask staff before mixing.',
        ],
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
        id: 'qc-laundry-load',
        title: 'Load dirty linens with gloves on',
        body: 'Use gloves while handling dirty linens from the yellow bins. Unlock the washing machine, open the latch, shake out the linens, and load the washer to about three-quarters full.',
        cautions: [
          'The unlock and start buttons may need to be pressed more than once.',
        ],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-run',
        title: 'Run washer and dryer in sequence',
        body: 'Close the door and latch, start detergent from the remote attachment, then start the washer itself. When finished, move the linens to the dryer, clean the lint trap if needed, and start the dryer.',
        cautions: [
          'Listen and watch for actual water flow so you know the washer started.',
        ],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Laundry',
      },
      {
        id: 'qc-laundry-finish',
        title: 'Fold and put away usable linens',
        body: 'Fold dry linens and return them to the labeled shelves and bins. Throw out frayed or hole-ridden linens instead of putting them back in circulation.',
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
        body: 'If you have time between feedings and bird timers, ask staff whether they want help with diet refreshes, formula, HiPro, Basic Opossum, or another urgent project.',
        cautions: [
          'Downtime quality care is expected, not optional.',
        ],
        alerts: [],
        sourceDoc: 'Quality Care Guide.pdf',
        sourceSection: 'Other QC Tasks',
      },
      {
        id: 'qc-housekeeping',
        title: 'Use the blackboard and room labels to pick a housekeeping task',
        body: 'Available tasks include taking out trash carts, sweeping and mopping the kitchen, cleaning dirty mew cages, restocking bins, refilling bird food containers, organizing storage shelves, hard boiling eggs, and cleaning the silver refrigerator.',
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
