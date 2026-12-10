---
title: "Slime movement decisions are now events"
summary: "SlimePathfindEvent and its subclasses fire when a slime decides to change direction, target an entity, wander or swim, and Slime#setWander toggles wandering."
version: "1.13"
build: 165
date: 2018-08-24
type: added
breaking: false
areas: [entities, events]
classes:
  - com.destroystokyo.paper.event.entity.SlimePathfindEvent
  - com.destroystokyo.paper.event.entity.SlimeChangeDirectionEvent
  - com.destroystokyo.paper.event.entity.SlimeTargetLivingEntityEvent
  - com.destroystokyo.paper.event.entity.SlimeWanderEvent
  - com.destroystokyo.paper.event.entity.SlimeSwimEvent
  - org.bukkit.entity.Slime
prs: [1246]
commits: ["56569f7812"]
---

## What changed
Slimes (and magma cubes) move with their own AI. Paper added cancellable events for each decision,
all in `com.destroystokyo.paper.event.entity`:

- `SlimePathfindEvent`: base class, fired when a slime decides to start pathfinding.
- `SlimeChangeDirectionEvent`: a new facing direction; `getNewYaw()` / `setNewYaw(float)`.
- `SlimeTargetLivingEntityEvent`: the slime turns to target a `LivingEntity`; `getTarget()`.
- `SlimeWanderEvent`: the slime starts wandering.
- `SlimeSwimEvent` (extends `SlimeWanderEvent`): the slime starts jumping while swimming in water or lava.

`Slime#canWander()` / `setWander(boolean)` turn wandering on or off for a slime.

The events fire when the slime chooses to move, not for the movement itself.

## Now
```java
// org.bukkit.entity.Slime
boolean canWander();
void setWander(boolean canWander);
```

## How to use
```java
@EventHandler
public void onSlimeTarget(SlimeTargetLivingEntityEvent event) {
    if (event.getTarget() instanceof Player && isSafeZone(event.getTarget().getLocation())) {
        event.setCancelled(true);
    }
}
```
