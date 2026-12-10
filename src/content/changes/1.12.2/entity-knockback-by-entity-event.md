---
title: "You can now change or cancel knockback from entity hits"
summary: "EntityKnockbackByEntityEvent fires when a living entity is knocked back by another entity, with a mutable acceleration vector."
version: "1.12.2"
build: 1465
date: 2018-06-21
type: added
breaking: false
areas: [entities, events]
classes:
  - com.destroystokyo.paper.event.entity.EntityKnockbackByEntityEvent
prs: [1162]
commits: ["a5285de480"]
---

## What changed
`com.destroystokyo.paper.event.entity.EntityKnockbackByEntityEvent` is fired when a `LivingEntity` is
knocked back by the hit of another entity. The acceleration vector can be modified in place; cancelling
removes the knockback.

## Before
Plugins changed knockback by setting the victim's velocity after `EntityDamageByEntityEvent`, on top of
the vanilla knockback.

## Now
```java
public LivingEntity getEntity();
public Entity getHitBy();
public float getKnockbackStrength(); // the original strength
public Vector getAcceleration();     // mutable
```

## How to use
```java
@EventHandler
public void onKnockback(EntityKnockbackByEntityEvent event) {
    if (event.getEntity() instanceof Player && pvpArena.contains(event.getEntity().getLocation())) {
        event.getAcceleration().multiply(1.5); // stronger knockback in the arena
    }
}
```
