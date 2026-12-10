---
title: "Magma cubes are no longer slimes: Slime, MagmaCube and SulfurCube share AbstractCubeMob"
summary: "A new AbstractCubeMob interface holds getSize/setSize/canWander/setWander; MagmaCube no longer extends Slime, and the slime events and VanillaGoal keys now use AbstractCubeMob / CUBE_MOB_* names."
version: "26.2"
date: 2026-06-12
type: changed
breaking: true
areas: [entities, events]
classes:
  - org.bukkit.entity.AbstractCubeMob
  - org.bukkit.entity.Slime
  - org.bukkit.entity.MagmaCube
  - org.bukkit.event.entity.SlimeSplitEvent
  - com.destroystokyo.paper.event.entity.SlimePathfindEvent
  - com.destroystokyo.paper.event.entity.SlimeChangeDirectionEvent
  - com.destroystokyo.paper.event.entity.SlimeSwimEvent
  - com.destroystokyo.paper.event.entity.SlimeTargetLivingEntityEvent
  - com.destroystokyo.paper.event.entity.SlimeWanderEvent
  - com.destroystokyo.paper.entity.ai.VanillaGoal
prs: [14001]
commits: ["0ae1b4239e"]
---

## What changed
Minecraft 26.2 split the slime class hierarchy so the sulfur cube can share cube behaviour without
being a slime. The API follows.

## Before
```java
public interface Slime extends Mob, Enemy { int getSize(); void setSize(int); boolean canWander(); void setWander(boolean); }
public interface MagmaCube extends Slime { }
```
`entity instanceof Slime` matched slimes and magma cubes. `SlimeSplitEvent#getEntity()` and
`SlimePathfindEvent#getEntity()` returned `Slime`.

## Now
- `org.bukkit.entity.AbstractCubeMob extends Creature`: `getSize()`, `setSize(int)`, `canWander()`,
  `setWander(boolean)`.
- `Slime extends AbstractCubeMob, Enemy`; `MagmaCube extends AbstractCubeMob, Enemy` (not `Slime`);
  `SulfurCube extends AbstractCubeMob, ...`. `MagmaCube#setSize` documents that it also resets
  attack damage and armor.
- `SlimeSplitEvent` and the Paper slime AI events (`SlimePathfindEvent` and its subclasses
  `SlimeChangeDirectionEvent`, `SlimeSwimEvent`, `SlimeTargetLivingEntityEvent`, `SlimeWanderEvent`)
  take an `AbstractCubeMob` in their constructors, and `getEntity()` returns `AbstractCubeMob`.
- `VanillaGoal.SLIME_ATTACK`, `SLIME_FLOAT`, `SLIME_KEEP_ON_JUMPING`, `SLIME_RANDOM_DIRECTION` were
  replaced by `CUBE_MOB_ATTACK`, `CUBE_MOB_FLOAT`, `CUBE_MOB_KEEP_ON_JUMPING`,
  `CUBE_MOB_RANDOM_DIRECTION`.

**Compatibility for compiled plugins.** For plugins whose `api-version` is older than 26.2, the
server rewrites every reference to `org.bukkit.entity.Slime` into `AbstractCubeMob` when loading
the plugin. Old checks like `entity instanceof Slime` therefore keep matching magma cubes (and now
also sulfur cubes), and old event handlers keep linking.

## How to use
```java
@EventHandler
public void onSplit(SlimeSplitEvent event) {
    AbstractCubeMob cube = event.getEntity();
    if (cube instanceof MagmaCube) {
        event.setCount(0);
    }
}

// Only real slimes
if (entity instanceof Slime slime) {
    slime.setSize(4);
}
```

## Migration
After moving to `api-version: 26.2`:
- Replace `instanceof Slime` with `instanceof AbstractCubeMob` where you meant "any cube mob", or
  add `|| entity instanceof MagmaCube`.
- Update code that stores `SlimeSplitEvent#getEntity()` or `SlimePathfindEvent#getEntity()` in a
  `Slime` variable.
- Rename `VanillaGoal.SLIME_*` to `VanillaGoal.CUBE_MOB_*`.
