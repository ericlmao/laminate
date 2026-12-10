---
title: "You can check powder snow contact and lock an entity's freeze ticks"
summary: "Entity#isInPowderedSnow(), Skeleton#inPowderedSnowTime(), and Entity#lockFreezeTicks(boolean)/isFreezeTickingLocked() to stop vanilla from changing an entity's freeze ticks."
version: "1.18.1"
build: 92
date: 2021-12-22
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.Skeleton
prs: [6833, 7207]
commits: ["264b11d9f3", "9a1930867b"]
---

## What changed
Bukkit 1.17 added `Entity#getFreezeTicks()` / `setFreezeTicks(int)`. Vanilla changes the value every
tick (up in powder snow, down outside), so a value set by a plugin did not last. Paper adds:

- `Entity#isInPowderedSnow()` (#6833): whether the entity is in powder snow.
- `Skeleton#inPowderedSnowTime()` (#6833): ticks the skeleton has spent in powder snow (skeletons turn
  into strays after enough time).
- `Entity#lockFreezeTicks(boolean locked)` and `isFreezeTickingLocked()` (#7207): while locked,
  vanilla does not change the freeze ticks; only `setFreezeTicks` does.

## Before
Keeping an entity visually frozen meant calling `setFreezeTicks` every tick.

## Now
```java
// Entity
boolean isInPowderedSnow();
boolean isFreezeTickingLocked();
void lockFreezeTicks(boolean locked);
// Skeleton
int inPowderedSnowTime();
```

## How to use
```java
// Freeze a player in place for a "frost trap" without powder snow
player.lockFreezeTicks(true);
player.setFreezeTicks(player.getMaxFreezeTicks());

// Later
player.lockFreezeTicks(false);
```
