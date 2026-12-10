---
title: "You can choose whether a mob despawns in peaceful difficulty"
summary: "Mob#setDespawnInPeacefulOverride(TriState) keeps hostile mobs alive in peaceful (or removes others), and Mob#shouldDespawnInPeaceful() reports the effective result."
version: "1.21.8"
build: 15
date: 2025-07-26
type: added
breaking: false
areas: [entities, world]
classes:
  - org.bukkit.entity.Mob
prs: [12880]
commits: ["57c13137e4"]
---

## What changed
Hostile mobs are removed whenever a world is on peaceful difficulty. Plugins that spawn custom
NPCs or bosses based on hostile mobs had no way to keep them, short of changing the difficulty.

## Now
- `void Mob#setDespawnInPeacefulOverride(TriState state)`: `TRUE` always removes the mob in
  peaceful, `FALSE` never removes it, `NOT_SET` uses the vanilla rule for its type.
- `TriState Mob#getDespawnInPeacefulOverride()`.
- `boolean Mob#shouldDespawnInPeaceful()`: the effective value, including the override.

## How to use
```java
Zombie guard = world.spawn(location, Zombie.class, zombie -> {
    zombie.setAI(false);
    zombie.setDespawnInPeacefulOverride(TriState.FALSE); // stays even on peaceful servers
});
```
