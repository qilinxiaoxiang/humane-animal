# Humane Animal Volunteer Guide Redesign Blueprint

This document replaces the current ad-hoc website structure.

The goal is a phone-first guide that reduces cognitive load:

- ask only what the volunteer can realistically answer on the spot
- never ask abstract questions when the answer should come from the chart/tag/manual
- every step must tell the volunteer exactly what to do
- support information stays behind the main task flow instead of blocking it

## 1. Source PDFs and their role

### Primary action manuals

1. `Avian Nursery Guide - VOLUNTEERS.pdf`
2. `Mammal Nursery Guide - VOLUNTEERS.pdf`
3. `Formula How To Guide.pdf`
4. `Quality Care Guide.pdf`

These four documents should drive the main mobile workflows.

### Secondary support manuals

5. `BBClass 2023.pdf`
6. `Baby Mammals class.pdf`

These two documents are not homepage entry points. They are support material used to:

- clarify species-specific edge cases
- improve wording of action steps
- fill gaps in the nursery manuals where the class slides are more concrete

## 2. Homepage information architecture

The homepage should only show four task entries:

1. `Feed birds`
2. `Feed mammals`
3. `Make formula`
4. `Do quality care`

Do not show:

- handbook/reference cards
- PDF names
- “room safety / handling” as a top-level task
- any “choose your path” framing

The user opens the site because they are about to do a task, not because they want a document browser.

## 3. Entry logic by task

## 3.1 Feed birds

### What the user should be asked

Only ask questions they can answer from the cage tag / timer board:

1. `What bird are you feeding?`
2. `What does the green tag say to feed?` only if still needed

### What should not be asked

- not `what do you need right now`
- not `task focus`
- not `training status`
- not `age/stage` as a generic dropdown

### Real branches from the Avian manual

1. `Standard songbird`
2. `Cedar waxwing`
3. `Finch`
4. `Wren / insectivore`
5. `Hummingbird`
6. `Not a green-tag timer bird`

### Branch behavior

#### Standard songbird

Show a direct action flow:

1. check the green tag
2. get a 1 cc luer slip syringe
3. pull up HiPro
4. wipe the syringe tip
5. hold syringe with hitchhiker grip
6. wait for gape
7. trigger gape if needed
8. place tip far back in mouth past glottis
9. dispense a small amount
10. wait for swallow
11. repeat
12. check crop fullness
13. stop when crop is full or bird stops gaping
14. clean food off bird/nest if needed
15. wash syringe in soapy water and leave in Nolvasan

Warnings should be inline where relevant:

- never feed a cold or lethargic bird
- if food enters airway or nares, stop and alert staff
- if bird does not gape after prompts, ask staff

#### Cedar waxwing

Direct action flow:

1. check the green tag
2. get fruit
3. get HiPro
4. feed 3 bites fruit to 1 bite HiPro
5. use berries first if available
6. keep fruit refrigerated between feedings
7. add calcium carbonate when fruit is refilled

#### Finch / wren / insectivore / hummingbird

These are not decision trees. They are stop states.

The screen should simply say:

- `This bird has a special feeding procedure. Get staff.`

Optional secondary text can explain why:

- finches use HiPro/Exact ratios and tiny-bird equipment
- wrens/insectivores need mealworms + HiPro
- hummingbirds use Nektar Plus and special syringe/feeder setup

Do not ask more questions after the user has landed in one of these branches.

#### Not a green-tag timer bird

The screen should simply say:

- `Do not use the hand-feeding flow. This is not a green-tag timer bird.`

## 3.2 Feed mammals

### What the user should be asked

Only ask:

1. `Which mammal are you feeding?`

Branches:

1. `Squirrel`
2. `Opossum`
3. `I need staff help first`

### What should not be asked

- not `what do you need right now`
- not generic `age/stage`
- not `under 5 weeks or over 5 weeks` as a pre-step decision

Those are chart-driven details and should appear inside the step that tells the user to read the chart.

### Squirrel action flow

Derived from `Mammal Nursery Guide` plus `Baby Mammals class`.

1. get 1 cc syringes
2. get one short mini miracle nipple
3. get a hot water cup
4. get cotton balls or Q-tips
5. get a specimen cup of tap water
6. get a towel or blanket
7. read the chart
8. check written amount
9. check formula type on chart
10. if chart says under 5 weeks, use 32/40 SQ
11. if chart says over 5 weeks, use 20/50 SQ
12. pull formula into 1 cc syringes
13. place syringes in hot water tip-up
14. stimulate the squirrel if needed
15. sanitize hands or gloves
16. place squirrel on stomach on counter
17. prop squirrel with towel or blanket
18. support hind feet
19. test formula temperature on wrist
20. place nipple in mouth
21. push plunger slightly
22. go slow
23. if formula pools or exits mouth, slow down
24. if formula exits nose, stop and alert staff
25. rotate littermates if needed
26. if one feed reaches 15 minutes, call staff

Supporting notes, not separate steps:

- do not force a squirrel to eat
- some squirrels pull the plunger down themselves
- warmth matters
- very young squirrels may need heat support during feeds

### Opossum action flow

1. get syringe
2. get French catheter tube
3. get hot water cup
4. get lubricant
5. get cotton balls or Q-tips if stimulation is needed
6. get specimen cup of tap water
7. read the chart
8. check written amount
9. check formula type on chart
10. if under 45 grams, use 32/40 Op
11. if over 45 grams, use 25/30 Op
12. pull formula into syringe
13. point syringe up to remove bubbles
14. choose tube size
15. use 3.5 mm for most incubator / kennel-cab joeys
16. use 5 mm for larger active joeys if appropriate
17. warm syringe
18. stimulate opossum if needed
19. sanitize gloves
20. prep tube by pushing enough formula through it
21. test temperature on wrist
22. hold opossum in modified C grip
23. pass tube toward one side of back of mouth
24. stop if there is resistance
25. hold base of tube where it joins the syringe
26. push a small test amount
27. check nose and mouth
28. if clear, continue slowly
29. pinch tube
30. remove tube slowly
31. if milk exits mouth or nose, stop and alert staff

Support notes:

- use lubricant if needed
- mark tube length to stomach if needed
- opossum litters need a clean “done pile” pouch
- close incubator doors between babies

## 3.3 Make formula

No branching questions needed on first load.

This should be a fixed procedure:

1. get the daily formula list
2. read the container abbreviation
3. choose the container
4. read the powder name
5. choose the correct water
6. read the wall mixing chart
7. measure powder and water by volume
8. fill to the target level
9. shake specimen cups with blender ball
10. blend larger containers
11. if opossum formula, add lactase
12. if using a new powder jug, alert staff
13. label with formula name
14. label with species abbreviation
15. label with expiration
16. place in Formula Fridge

Important note placement:

- show cottontail water rule inside the water step
- show Magic Bullet fill-line warning inside the mixing step
- show “24 hours once mixed” inside the labeling step

## 3.4 Do quality care

This entry can ask one question:

1. `Which job are you doing?`

Branches:

1. `Dishes`
2. `Laundry`
3. `Other assigned task`

### Dishes flow

1. put on gloves
2. plug right-side drain
3. fill sink with Dawn soapy water
4. swap in strainer when draining/refilling
5. soak safe items only
6. do not soak blades
7. wash formula containers first
8. rinse cans/plastics before recycling
9. check whether dishwasher is working
10. if dishwasher works, check plunger and cylinder
11. load rack
12. pull lever down
13. if dishwasher does not work, make bleach dilution
14. soak 10 minutes
15. rinse in left-side water
16. place on drying rack
17. put away dry dishes

### Laundry flow

1. put on gloves
2. unlock washer
3. open washer door
4. shake out linens
5. load washer to 3/4 full
6. close door
7. shut latch
8. start detergent with remote attachment
9. start washer
10. move wash to dryer
11. clean lint trap
12. start dryer
13. fold dry linens
14. put linens away
15. discard frayed or damaged linens

### Other QC task

This should not be a document browser. It should say:

1. ask staff what needs doing first
2. choose the assigned task from a short list

And the short list can be:

- take out trash carts
- clean dirty mew cages
- sweep/mop kitchen
- clean hallways
- restock shredded paper
- refill kitchen bins
- refill bird food containers
- hard boil eggs
- organize storage shelves
- clean the silver refrigerator

## 4. What the UI should never do again

1. show references on the homepage
2. show PDF names as if they are tasks
3. ask abstract questions like:
   - task focus
   - training status
   - room safety / handling
4. ask multiple dropdown questions at once
5. ask age/weight questions that should instead be read from chart/tag
6. show giant headers and large blocks of empty explanation before the user can act
7. show a screenshot that is less clear than the action text

## 5. UI structure to build next

## Homepage

Four buttons only:

- Feed birds
- Feed mammals
- Make formula
- Do quality care

## Task page

One question at a time.

Format:

- small title
- one direct question
- 2 to 6 large tap targets

No extra prose unless it prevents a mistake.

## Step page

Format:

- progress pill
- one action title
- one sentence saying exactly what to do
- optional short checklist
- optional inline warning box
- optional small image only if it helps complete that action
- previous / next buttons

## 6. Implementation order

1. Rewrite homepage to four task entries only.
2. Replace current guide entry pages with one-question-at-a-time decision pages.
3. Rewrite bird flows around actual feed branches.
4. Rewrite squirrel and opossum flows from the task trees above.
5. Rewrite formula and QC using fixed action chains.
6. Move support PDFs out of the main navigation entirely.
7. Re-test every branch by walking through it end-to-end on mobile.
