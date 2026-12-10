---
title: "Skeleton horse traps can now be detected, cancelled and created"
summary: "SkeletonHorseTrapEvent fires when a player triggers a skeleton trap horse, and SkeletonHorse gains isTrap, setTrap and getTrapTime."
version: "1.13"
build: 93
date: 2018-08-05
type: added
breaking: false
areas: [entities, events]
classes:
  - com.destroystokyo.paper.event.entity.SkeletonHorseTrapEvent
  - org.bukkit.entity.SkeletonHorse
prs: [1283]
commits: ["adcd0c1505"]
---

## What changed
- `SkeletonHorseTrapEvent` (`com.destroystokyo.paper.event.entity`, cancellable) is called when a player
  gets close to a skeleton horse and triggers the lightning trap.
- `SkeletonHorse#isTrap()` / `setTrap(boolean)` read or set whether the horse is a trap horse, and
  `getTrapTime()` returns its trap timer.

## Now
```java
// SkeletonHorseTrapEvent
public SkeletonHorse getEntity();

// org.bukkit.entity.SkeletonHorse
int getTrapTime();
boolean isTrap();
void setTrap(boolean trap);
```

## How to use
```java
@EventHandler
public void onTrap(SkeletonHorseTrapEvent event) {
    if (isSpawnArea(event.getEntity().getLocation())) {
        event.setCancelled(true);
    }
}
```
