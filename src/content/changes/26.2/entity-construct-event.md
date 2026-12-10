---
title: "You can now cancel building golems and withers from block patterns"
summary: "EntityConstructEvent fires before a golem or a wither spawns from a built block pattern, and lists the blocks used."
version: "26.2"
build: 96
date: 2026-08-05
type: added
breaking: false
areas: [entities, events, blocks]
classes:
  - io.papermc.paper.event.entity.EntityConstructEvent
prs: [13907]
commits: ["c6e0c79af1"]
---

## What changed
Placing the last block of a golem or wither pattern now fires an event before the entity is
created.

## Before
Plugins had to watch `CreatureSpawnEvent` with `SpawnReason.BUILD_IRONGOLEM`, `BUILD_SNOWMAN` or
`BUILD_WITHER`, which fires after the pattern blocks are already consumed, or check
`BlockPlaceEvent` for pumpkins and skulls themselves.

## Now
`io.papermc.paper.event.entity.EntityConstructEvent` (cancellable, extends `EntityEvent`):

- `getEntity()`: the entity about to be spawned (not yet in the world).
- `@Unmodifiable List<Block> getBlocks()`: every block of the pattern, including the required air
  blocks.

It fires before `EntitySpawnEvent`; a successful construct event does not guarantee the spawn.
Paper calls it where vanilla checks the patterns: when a carved pumpkin is placed (golems) and when
a wither skull is placed (withers).

## How to use
```java
@EventHandler
public void onConstruct(EntityConstructEvent event) {
    if (event.getEntityType() == EntityType.WITHER
            && event.getEntity().getWorld().getEnvironment() != World.Environment.THE_END) {
        event.setCancelled(true); // withers may only be built in the end
    }
}
```
