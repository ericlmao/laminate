---
title: "Happy ghasts and dried ghast blocks are in the API; Flying is deprecated"
summary: "Minecraft 1.21.6 adds the rideable happy ghast and the dried ghast block; Paper adds the HappyGhast entity interface, DriedGhast block data with hydration, and deprecates the Flying marker interface."
version: "1.21.6"
build: 1
date: 2025-05-28
type: added
breaking: false
areas: [entities, blocks]
classes:
  - org.bukkit.entity.HappyGhast
  - org.bukkit.block.data.type.DriedGhast
  - org.bukkit.entity.Flying
  - org.bukkit.entity.EntityType
  - org.bukkit.Statistic
commits: ["a24f9b204c"]
---

## What changed
The "Chase the Skies" drop adds a happy ghast that players can saddle with a harness and ride,
grown from a dried ghast block that is placed in water.

## Now
- `EntityType.HAPPY_GHAST` and `org.bukkit.entity.HappyGhast extends Vehicle, Animals`. In
  1.21.6 the interface has no methods of its own; harness and passengers use the generic
  `Vehicle`/`Entity` and equipment APIs.
- `BlockType.DRIED_GHAST` with block data `DriedGhast extends Directional, Waterlogged`:
  `getHydration()`, `setHydration(int)`, `getMaximumHydration()`.
- `Statistic.HAPPY_GHAST_ONE_CM`, Mob goal key `VanillaGoal.HAPPY_GHAST_FLOAT`.
- `org.bukkit.entity.Flying` is deprecated for removal: "Minecraft no longer has a distinction for
  these types of mobs."

## How to use
```java
@EventHandler
public void onPlace(BlockPlaceEvent event) {
    if (event.getBlockPlaced().getBlockData() instanceof DriedGhast ghast) {
        ghast.setHydration(ghast.getMaximumHydration()); // skip the waiting
        event.getBlockPlaced().setBlockData(ghast);
    }
}
```

## Migration
Replace `instanceof Flying` checks with the concrete types you care about (`Ghast`, `Phantom`, `HappyGhast`).
