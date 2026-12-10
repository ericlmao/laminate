---
title: "You can now control the ender dragon's fireballs and flame breath"
summary: "EnderDragonShootFireballEvent, EnderDragonFireballHitEvent and EnderDragonFlameEvent let plugins cancel or inspect the dragon's attacks and the clouds they create."
version: "1.13"
build: 52
date: 2018-07-28
type: added
breaking: false
areas: [entities, events]
classes:
  - com.destroystokyo.paper.event.entity.EnderDragonShootFireballEvent
  - com.destroystokyo.paper.event.entity.EnderDragonFireballHitEvent
  - com.destroystokyo.paper.event.entity.EnderDragonFlameEvent
prs: [1247]
commits: ["fa9224721e"]
---

## What changed
Three cancellable events in `com.destroystokyo.paper.event.entity`:

- `EnderDragonShootFireballEvent`: the dragon shoots a fireball. `getFireball()` is the `DragonFireball`.
- `EnderDragonFireballHitEvent`: a dragon fireball hits a block or entity and spawns an
  `AreaEffectCloud`. `getTargets()` lists the living entities hit (may be `null` if none),
  `getAreaEffectCloud()` the cloud. The event's entity is the fireball.
- `EnderDragonFlameEvent`: the dragon creates an `AreaEffectCloud` with its flame breath.

## Before
There were no dragon-specific hooks for these attacks; plugins worked with generic projectile and
entity spawn events.

## Now
```java
// EnderDragonShootFireballEvent
public EnderDragon getEntity();
public DragonFireball getFireball();

// EnderDragonFireballHitEvent
public DragonFireball getEntity();
public Collection<LivingEntity> getTargets();
public AreaEffectCloud getAreaEffectCloud();

// EnderDragonFlameEvent
public EnderDragon getEntity();
public AreaEffectCloud getAreaEffectCloud();
```

## How to use
```java
@EventHandler
public void onBreath(EnderDragonFlameEvent event) {
    event.getAreaEffectCloud().setRadius(event.getAreaEffectCloud().getRadius() * 2);
}

@EventHandler
public void onFireball(EnderDragonShootFireballEvent event) {
    if (easyMode) {
        event.setCancelled(true);
    }
}
```
