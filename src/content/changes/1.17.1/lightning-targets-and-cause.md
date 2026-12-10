---
title: "Lightning rods, lightning targets and the player who caused a strike are now exposed"
summary: "World#findLightningRod and World#findLightningTarget run the vanilla target search, and LightningStrike#getCausingEntity/setCausingPlayer tell you who summoned a strike."
version: "1.17.1"
build: 320
date: 2021-10-08
type: added
breaking: false
areas: [world, entities]
classes:
  - org.bukkit.World
  - org.bukkit.entity.LightningStrike
prs: [6712, 6782]
commits: ["b470400d5c", "70fe58d0a0"]
---

## What changed
Two additions around 1.17's lightning rods:

1. `World#findLightningRod(Location)` and `World#findLightningTarget(Location)` (#6712) expose the
   vanilla logic that picks where lightning hits.
2. `LightningStrike#getCausingEntity()` and `setCausingPlayer(Player)` (#6782) expose the player
   responsible for a strike. Players who channel a trident are set as the cause by default.

## Before
Plugins spawning lightning had to guess where vanilla would redirect it, and could not tell a
Channeling trident strike from weather.

## Now
```java
// World
@Nullable Location findLightningRod(@NotNull Location location);
@Nullable Location findLightningTarget(@NotNull Location location);
// LightningStrike
@Nullable Entity getCausingEntity();
void setCausingPlayer(@Nullable Player causingPlayer);
```
- `findLightningRod` returns the nearest unobstructed lightning rod within 128 blocks, or `null`. A
  rod is activated by a strike on the block above it.
- `findLightningTarget` returns, in order: the block above the nearest lightning rod, or a random
  `LivingEntity` that can see the sky in a 6x6 area around the location; otherwise `null`.
- `getCausingEntity` is currently always a `Player` or `null`, but the return type is `Entity`, so
  check with `instanceof`.

## How to use
```java
@EventHandler
public void onStrike(LightningStrikeEvent event) {
    if (event.getLightning().getCausingEntity() instanceof Player player
            && !player.hasPermission("lightning.allowed")) {
        event.setCancelled(true);
    }
}

// Strike where vanilla lightning would land near a location
Location target = world.findLightningTarget(center);
if (target != null) {
    world.strikeLightning(target);
}
```
