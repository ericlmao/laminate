---
title: "Simulation distance can be set per world and per player; no-tick view distance is deprecated"
summary: "World#setSimulationDistance and Player#getSimulationDistance/setSimulationDistance were added, and the no-tick view distance methods are deprecated in favour of view distance plus Mojang's simulation distance."
version: "1.18.1"
build: 202
date: 2022-02-18
type: changed
breaking: false
areas: [world, players]
classes:
  - org.bukkit.World
  - org.bukkit.entity.Player
prs: [7368]
commits: ["286bd1bfb5"]
---

## What changed
Minecraft 1.18 split the old view distance into a **view distance** (chunks sent to the client) and a
**simulation distance** (chunks that tick). This made Paper's own "no-tick view distance" redundant.
The "1.18 misc performance" merge (#7368) ported Paper's player chunk loader to 1.18 and:

- added `World#setSimulationDistance(int)` (values in `[2, 32]`; the getter came from upstream);
- added `Player#getSimulationDistance()` and `Player#setSimulationDistance(int)`;
- deprecated `World` and `Player` `getNoTickViewDistance()` / `setNoTickViewDistance(int)`, pointing
  to `getViewDistance()` / `setViewDistance(int)`.

## Before
```java
player.setViewDistance(4);         // ticking chunks
player.setNoTickViewDistance(12);  // loaded, non-ticking chunks
```

## Now
```java
player.setSimulationDistance(4);   // ticking chunks
player.setViewDistance(12);        // chunks the player can see
```

## Migration
Replace no-tick view distance with view distance, and the old view distance with simulation
distance, as in the example above.
