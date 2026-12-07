---
title: "Psykeidos"
date: 2026-10-30T10:00:00+08:00
updatedAt: 2026-12-07T22:36:00+08:00
draft: false
slug: "psykeidos"
description: "Building on Emotion Mask's switching mechanic, exploring continuous regional puzzle platforming, camp networks and multiplayer racing while documenting actual world-map, gameplay and creator-tool development."
image: "cover.jpg"
weight: 25
homeHeroWeight: 15
portfolioType: "game"
status: "in-progress"
statusTags:
  - "In active development"
  - "World-map blockout"
  - "Art review pending"
projectFacts:
  projectType: "Independent game / emotion-switching puzzle platformer"
  developmentTime: "From October 2026, ongoing iteration"
  duration: "Ongoing development"
  role: "Game design / programming / scene composition and iteration"
  tools: "Blender / Unity / C#"
  techNote: "2.5D characters / solid landforms / overview and region-selection views"
  platform: "Windows (development target)"
  result: "v042 is the implementation checkpoint; the latest roadmap explores continuous regional exploration, camp travel and shared-emotion racing, pending prototype validation."
projectLinks:
  - label: "最新开发路线 · Chinese"
    url: "/plans/psykeidos-roadmap/"
    icon: "link"
    kind: "report"
  - label: "Latest development roadmap"
    url: "/en/plans/psykeidos-roadmap/"
    icon: "link"
    kind: "report"
  - label: "开发日志 · Chinese"
    url: "/projects/psykeidos/devlog/"
    icon: "link"
    kind: "report"
  - label: "Development log"
    url: "/en/projects/psykeidos/devlog/"
    icon: "link"
    kind: "report"
  - label: "v042 checkpoint · Chinese"
    url: "/projects/psykeidos/devlog/v042/"
    icon: "link"
    kind: "report"
  - label: "v042 checkpoint"
    url: "/en/projects/psykeidos/devlog/v042/"
    icon: "link"
    kind: "report"
  - label: "Emotion Mask · previous project"
    url: "/projects/emotion-mask/"
    icon: "link"
    kind: "site"
tags:
  - "Blender"
  - "Unity"
  - "2.5D"
  - "World map"
  - "Scene composition"
roleTags:
  - "Game design"
  - "Programming"
  - "Scene iteration"
relatedPages:
  - "projects/emotion-mask"
  - "plans/psykeidos-roadmap"
---

## From emotion switching to a three-dimensional landscape

Psykeidos is the next development direction and name for Emotion Mask, continuing the idea of emotion changing how a player observes and acts while exploring a 2.5D presentation. The two project pages document different stages of the same game, not two independently released titles. The Steam store still uses the name Emotion Mask; the prototype, TapTap, roadshow and release preparation remain on the [original project page](/en/projects/emotion-mask/).

The current implementation retains the foreground camp overlooking three independent regions and closer views for reading level nodes. This is a development checkpoint, not a completed freely explorable world.

## Gameplay direction update · December 2, 2026

Keep Celeste-like precise platforming, one-hit deaths and quick retries, with emotion switching and active abilities at the core. Monster Hunter informs regional camps; Hollow Knight informs exploration and ability progression within regions. The original standalone level format remains for daily challenges inspired by Dead Cells, alongside multiplayer and Workshop creation. A Zelda-inspired adventure menu is planned for character information, abilities, items, quests and maps; cards remain exploratory. See the [expanded gameplay design record](/en/projects/psykeidos/devlog/v072-adventure-design/) and [engineering recovery, freeze rules and map refinement](/en/projects/psykeidos/devlog/v072-map-and-recovery/). The direction is not a list of implemented features; the engineering record distinguishes each verified and pending item.

## World direction · November 30, 2026

The new roadmap favours a continuous side-scrolling exploration space within each emotional region, unlockable regional camps for travel and race matchmaking, and frequent bench checkpoints for respawning. There are no planned timed quests or compulsory returns to the central camp. Multiplayer races could run from one camp to another, using friendly fire, collisions and shared emotions to explore the competitive potential of the same core mechanic.

The next step is a small playable regional greybox to validate exploration, abilities, respawns and racing on the same map before expanding content. See the [latest roadmap](/en/plans/psykeidos-roadmap/) for save restoration, trade-offs and open questions. These are design directions, not implemented features.

## The spatial framework

- **Blue: near, low and extending toward the front-left.** Coastal mountains, a lighthouse hill, a local elevated basin, waterfalls and the lowest sea establish vertical depth. Land and ridges remain behind them.
- **Yellow: farther back in the centre, broad and deep.** Rolling highlands, wide valleys, terraces and local ridges reserve space for windmills and settlement masses.
- **Red: tall on the right, extending into the distance.** Foreground cliffs, gorges, settlement terraces and rear peaks combine into a mountain-city silhouette.
- **Camp: a separate foreground viewpoint.** The character and narrowing cliff tip provide scale while the distant regions form one 16:9 composition.

Each region has its own elevation and actual spatial separation. Overlap, depth offsets and responding silhouettes should bring them together in the overview. The visual direction draws on the open space and simplified forms of Chinese landscape painting. Cloud-free geometry is checked first, before atmospheric effects.

## World-map archive: the v019 front-left lake

![Actual Blender model, v019 muted-colour overview](/content-assets/projects/psykeidos/v019-main-color.jpg)

This is a real render of the saved Blender model. Colour identifies regions; it is not a final material treatment or a finished-result claim.

v019 opens the elevated water toward the front-left of the lighthouse by reshaping local parts of the existing mesh. A continuous low rocky bank, sill and forward spillway support the existing front waterfall as it moves with the shoreline and reaches the lower sea. The left lake and right bay remain one connected, level upper body of water. The right waterfall and low side hills stay in place, and the hinterland remains dry.

![Same-camera local comparison between v018 and v019](/content-assets/projects/psykeidos/v019-local-comparison.jpg)

The overview camera, lighthouse footing, bridge supports, character and camp are preserved. Top, side and oblique rear views check solid depth, the bed and water levels. Structural checks on the saved model passed; composition, artistic approval and user acceptance remain separate.

## What remains unresolved

The lake still has limited visibility in the fixed overview. Long straight cliff walls, regular facets and placeholder waterfalls also remain. A close-up or top view can demonstrate a better water–land relationship, but cannot substitute for the overall composition. The next priority is lake presence, connected coastal forms and the rhythm of the spillway, before detailed buildings, painted materials or clouds.

The new Blender landforms remain a separate environment-art project. This iteration does not replace the production Unity map, and plans for region selection, node previews or gameplay integration are not described as completed deliverables.

## Latest development work

[2D lighting V3.10: unified player light and geometric occlusion study](/en/projects/psykeidos/devlog/rendering-2d-lighting-v310-unified-20261207/) records collider-based occlusion, same-frame dash shadow comparisons and movement/emotion/breakable-terrain runtime checks in isolated candidate 015. Background-Halo visibility masking and art approval remain open.

[v040: Public island and creator/multiplayer entrances](/en/projects/psykeidos/devlog/v040/) records the new world-map entry flow. The island remains an independent blockout outside the three emotional regions.

[v041: Paper and glass across screens](/en/projects/psykeidos/devlog/v041/) records level selection, ranking, results and browser interface experiments, including the reverted backdrop override.

[v042: Title and four save slots](/en/projects/psykeidos/devlog/v042/) records the temporary restoration of the original title, the four-card transition and the deferred reflection-based visor concept. The next priority is visual and interaction consistency across existing buttons, not treating experiments as finished art.

![Actual runtime capture of the temporary four-slot interface](/content-assets/projects/psykeidos/v042-slots.webp)

### Creator tools and visual direction

[v039: One canvas and a thin-glass workbench](/en/projects/psykeidos/devlog/v039/) unifies scene and structure views and separates construction from direction. The visual language moves from repetitive, raised glass rims to a deep teal workbench, colourless diffusion, thin controls and typographic hierarchy. Scenery remains visible through glass without a fixed grey veil.

![Actual runtime capture of the v039 level editor](/content-assets/projects/psykeidos/v039-scene.webp)

This iteration has received visual approval; bright-background readability and full performance regression remain pending.

[v037: Horizon geometry and continuous motion](/en/projects/psykeidos/devlog/v037/) records runtime velocity comparisons and unresolved issues across horizons, barriers, Zones and manual look. [v035 creator narrative](/en/projects/psykeidos/devlog/v035/) and [v036 camera work](/en/projects/psykeidos/devlog/v036/) remain available.

## Development log

The [development log](/en/projects/psykeidos/devlog/) keeps actual changes, real multiple-view renders, checks, limitations and next steps together. The [v019 record](/en/projects/psykeidos/devlog/v019/) includes the overview, muted colour, top, side, rear and reference comparisons so that progress can be assessed across views rather than through a single favourable image.
