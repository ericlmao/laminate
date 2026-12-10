---
title: "You can now kill an entity with Damageable#kill, optionally with a DamageSource"
summary: "Damageable#kill() and kill(DamageSource) set an entity's health to zero and kill it through the normal death path, so death events and death messages see a damage source."
version: "26.1.2"
build: 32
date: 2026-04-25
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Damageable
prs: [13667]
commits: ["d74f6bc77a"]
---

## What changed
`Damageable` gained explicit kill methods.

## Before
Plugins used `setHealth(0)` (no damage source attached) or dealt a very large amount of damage
with `damage(Double.MAX_VALUE, source)`, which can be reduced by armor, totems or event handlers.

## Now
- `void Damageable#kill(DamageSource damageSource)`: sets the entity's health to 0 and kills it with
  the given damage source.
- `default void Damageable#kill()`: same, with `DamageSource.builder(DamageType.GENERIC_KILL).build()`.

Both throw `IllegalStateException` when used during world generation.

## How to use
```java
// /smite <player>: kill with a lightning damage source credited to the command sender
Player target = Bukkit.getPlayer(args[0]);
DamageSource source = DamageSource.builder(DamageType.LIGHTNING_BOLT)
    .withCausingEntity(senderPlayer)
    .withDirectEntity(senderPlayer)
    .build();
target.kill(source);
```
