---
title: "Creepers can now be ignited, defused and detonated through the API"
summary: "Creeper#setIgnited, isIgnited, getFuseTicks and explode(), plus a cancellable CreeperIgniteEvent when a creeper is armed or disarmed."
version: "1.13.1"
build: 180
date: 2018-08-27
type: added
breaking: false
areas: [entities, events]
classes:
  - org.bukkit.entity.Creeper
  - com.destroystokyo.paper.event.entity.CreeperIgniteEvent
prs: [1372]
commits: ["7dff42b4ae"]
---

## What changed
- `Creeper#setIgnited(boolean)` / `isIgnited()` arm or disarm a creeper; `getFuseTicks()` returns how
  many ticks it has been ignited; `explode()` makes it explode immediately, without waiting for the fuse.
- `com.destroystokyo.paper.event.entity.CreeperIgniteEvent` (cancellable) is called when the creeper's
  ignite flag changes. `isIgnited()` / `setIgnited(boolean)` read or change the new state.

## Before
There was no API to arm, disarm or detonate a creeper.

## Now
```java
// org.bukkit.entity.Creeper
void setIgnited(boolean ignited);
boolean isIgnited();
int getFuseTicks();
void explode();

// CreeperIgniteEvent
public Creeper getEntity();
public boolean isIgnited();
public void setIgnited(boolean ignited);
```

## How to use
```java
@EventHandler
public void onIgnite(CreeperIgniteEvent event) {
    if (event.isIgnited() && isProtected(event.getEntity().getLocation())) {
        event.setCancelled(true);
    }
}
```
