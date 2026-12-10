---
title: "Mob#isAggressive and setAggressive control the arms-raised attack pose"
summary: "One Mob-level aggressive flag replaces Zombie#isArmsRaised/setArmsRaised and RangedEntity#isChargingAttack/setChargingAttack, which are deprecated."
version: "1.20.2"
build: 285
date: 2023-11-11
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Mob
  - org.bukkit.entity.Zombie
  - com.destroystokyo.paper.entity.RangedEntity
prs: [9838]
commits: ["9ee60eca7d"]
---

## What changed
Vanilla mobs have a single "aggressive" flag that makes several of them raise their arms or weapon.
Paper had exposed it under different names on different entity types. It is now one method on
`Mob`.

## Before
`Zombie#setArmsRaised(boolean)` for zombies, `RangedEntity#setChargingAttack(boolean)` for skeletons
and other ranged mobs, and nothing for piglins, vindicators or pandas.

## Now
- `boolean Mob#isAggressive()` / `void Mob#setAggressive(boolean)`.
- Mobs that raise their arm(s) when aggressive: drowned, piglin, piglin brute, skeleton, zombie,
  zombie villager, illusioner, vindicator, pillager, panda.
- Deprecated: `Zombie#isArmsRaised()` / `setArmsRaised(boolean)` (use `isAggressive()` /
  `setAggressive(boolean)`), `RangedEntity#isChargingAttack()` (use `isAggressive()`) and
  `RangedEntity#setChargingAttack(boolean)` (its deprecation note points to `isHandRaised()`).

`isAggressive()` does not always match what you set: a panda whose combined gene is
`AGGRESSIVE` always reports aggressive.

## How to use
```java
Vindicator guard = world.spawn(location, Vindicator.class);
guard.setAggressive(true); // axe raised
```

## Migration
Replace `zombie.setArmsRaised(x)` with `zombie.setAggressive(x)`.
