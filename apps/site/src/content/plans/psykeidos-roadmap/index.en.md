---
title: "Psykeidos Roadmap: From Individual Levels to an Emotional World"
date: 2026-11-30T11:00:00+08:00
draft: false
slug: "psykeidos-roadmap"
description: "A design direction for continuous regional exploration, camp travel, frequent respawns and shared-emotion racing, with the next gameplay prototype milestones."
categories:
  - "Development Plan"
tags:
  - "Psykeidos"
  - "Puzzle platformer"
  - "World design"
  - "Multiplayer racing"
relatedPages:
  - "projects/psykeidos"
  - "projects/emotion-mask"
  - "plans/emotion-mask-roadmap"
---

This is a record of the November 30, 2026 gameplay and presentation direction, not a released version. Psykeidos builds on Emotion Mask's three-emotion switching mechanic, with extensive work on the camera, creator tools, dialogue, world map and interfaces. The next priority is to use that foundation to make actual playable content.

## Gameplay direction update · December 2, 2026

Keep Celeste-like precise platforming, one-hit deaths and quick retries, with emotion switching and active abilities at the core. Monster Hunter informs regional camps; Hollow Knight informs exploration and ability progression within regions. The original standalone level format remains for daily challenges inspired by Dead Cells, alongside multiplayer and Workshop creation. A Zelda-inspired adventure menu is planned for character information, abilities, items, quests and maps; cards remain exploratory. See the [expanded gameplay design record](/en/projects/psykeidos/devlog/v072-adventure-design/) and [engineering recovery, freeze rules and map refinement](/en/projects/psykeidos/devlog/v072-map-and-recovery/). This is a design direction, not a list of implemented features. Daily challenges are explicitly retained; refresh, scoring, loadouts and fairness still need validation.

## Core mechanic and direction

The three emotions change both movement abilities and which spaces the player can traverse. Active abilities are intended to unlock gradually, allowing players not only to solve new challenges but also to rediscover familiar spaces. The theme remains the idea that the world takes on the colour of the self that perceives it.

The ambition is to let the same switching rules support puzzle platforming, exploration, progression, multiplayer racing and player creation, rather than treating them as unrelated systems. Randomised card builds remain a later expansion; the immediate priority is the main adventure.

## World structure: from level selection to continuous exploration

The current direction favours three separate emotional regions, each with a continuous side-scrolling map. Carefully designed individual levels could become rooms, paths or challenge segments, connected through branches, shortcuts, ability unlocks and meaningful spatial relationships.

| Scale | Reference and distinction |
| --- | --- |
| World | Monster Hunter's separate maps and camp network, without timed quests or compulsory returns |
| Regional layout | Hollow Knight's continuous spaces, branches, backtracking and shortcuts |
| Local challenges | Celeste's frequent respawns and deliberate platforming challenges |

The central camp and three-dimensional world map remain meaningful, but should not force several layers of level selection before each session. Players may continue exploring a region without a time limit or compulsory return. Regional scale, opening order, narrative structure and the trade-off with standalone levels still need prototype validation.

## Saving, loading and camps

The four world save slots remain. Four placeholder photo categories are planned: central camp, blue, yellow and red regions. Each card reflects the region where the player last exited, not a fixed region assigned to a slot. Loading should return directly to the relevant camp or the most recently activated checkpoint during exploration.

| Location | Main functions |
| --- | --- |
| Central camp | General services and camp travel |
| Regional camps | Unlockable travel points, small vendors and race matchmaking |
| Bench checkpoints | Saving, respawning and local challenge recovery |

One-hit deaths permit rapid retries rather than permanent loss of the save. Main-adventure travel is provisionally limited to camps; benches are for recovery, not transport. Standalone and Workshop levels can retain the existing checkpoint travel rules. Return-trip costs, emergency exit options and checkpoint density need testing. Traversal should not force players to repeat solved challenges without purpose.

## Multiplayer: racing through a world already explored

Regional camps are planned as matchmaking entrances, initially for races from one camp to another using the existing multiplayer and creator-mode foundation. Friendly fire, collisions and shared emotions are important configurable directions.

When switching emotions affects shared terrain, a player's emotion is both their own ability and a variable in other players' environments. Racing could involve route choice, switching timing and interference, not speed alone. Knowledge acquired in single-player exploration may become an advantage in competition.

Fixed versus open routes, skill and shortcut fairness, race-instance isolation from personal saves, death and timing rules, and coexistence with the public island are unresolved. These ideas are not presented as shipped online functionality.

## Next development milestones

1. Consolidate existing button and interaction conventions. Keep the existing systems and levels as a foundation rather than rebuilding everything immediately.
2. Greybox a small continuous exploration area using existing terrain: two camps, several bench checkpoints, platforming puzzles and a shortcut. Test exploration and respawn rhythm.
3. Add emotion abilities and mechanisms that meaningfully change routes. Validate local level design before expanding progression and regional structure.
4. Connect save restoration, camp unlocks and camp travel in the prototype, reducing unnecessary entry steps.
5. Reuse the same route for racing. Test pure races, collisions, shared emotions and the fairness and strategy of their combinations.
6. Expand the three regions, final art, narrative and long-term content only after the prototype validates the direction.

Art assets remain a practical constraint. Existing assets and greyboxes should establish gameplay first; terrain, modular scenery, layered backgrounds and memorable landmarks can then be developed for the actual spaces. The visual relationship between side-scrolling levels and the three-dimensional ink-inspired landscape remains open.

**Exploration teaches players the world, racing lets them master it, and emotion switching connects the two.**

## Current implementation records

Actual development work remains documented on the [project page](/en/projects/psykeidos/) and in the [development log](/en/projects/psykeidos/devlog/). [v042](/en/projects/psykeidos/devlog/v042/) records the four-slot interface, public-island flow and UI experiments; this roadmap does not imply that those systems have already been replaced. The [original Emotion Mask plan](/en/plans/emotion-mask-roadmap/) from May remains as a historical comparison.
