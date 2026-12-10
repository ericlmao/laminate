---
title: "Dried ghast hydration and ghastling spawns now fire block and spawn events"
summary: "Hydrating a dried ghast fires BlockGrowEvent, the block turning into a ghastling fires BlockFadeEvent, and the ghastling spawns with the new SpawnReason.REHYDRATION."
version: "1.21.7"
build: 27
date: 2025-07-14
type: added
breaking: false
areas: [blocks, entities, events]
classes:
  - org.bukkit.event.entity.CreatureSpawnEvent
  - org.bukkit.event.block.BlockGrowEvent
  - org.bukkit.event.block.BlockFadeEvent
prs: [12788]
commits: ["d9b5003fa1"]
---

## What changed
The dried ghast block (added in 1.21.6) grows in hydration while waterlogged and eventually turns
into a ghastling (a baby happy ghast). Plugins could not stop or detect this.

## Now
- Each hydration step calls `BlockGrowEvent` with the new block state; cancelling it keeps the
  current hydration level.
- When the block becomes a ghastling, `BlockFadeEvent` is called for the block; the new state is
  the block's fluid (water when waterlogged, otherwise air). Cancelling it stops the transformation.
- The ghastling is spawned with `CreatureSpawnEvent.SpawnReason.REHYDRATION`.

## How to use
```java
@EventHandler
public void onGhastling(CreatureSpawnEvent event) {
    if (event.getSpawnReason() == CreatureSpawnEvent.SpawnReason.REHYDRATION
        && event.getLocation().getWorld().getName().equals("lobby")) {
        event.setCancelled(true);
    }
}
```
