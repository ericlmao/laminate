---
title: "The damage source API is no longer experimental"
summary: "The org.bukkit.damage package (DamageSource, DamageType, DamageEffect, DamageScaling, DeathMessageType) and Damageable#damage(double, DamageSource) are now stable API."
version: "1.21.8"
build: 18
date: 2025-07-30
type: changed
breaking: false
areas: [entities, misc]
classes:
  - org.bukkit.damage.DamageSource
  - org.bukkit.damage.DamageType
  - org.bukkit.damage.DamageEffect
  - org.bukkit.damage.DamageScaling
  - org.bukkit.damage.DeathMessageType
  - org.bukkit.entity.Damageable
prs: [12898, 13021]
commits: ["4d44b5fd55", "49ca2d2d76"]
---

## What changed
The damage source API, added in 1.20.4, was marked `@ApiStatus.Experimental` at package level.
In 1.21.7 the per-class annotations were removed but the package stayed experimental. Build 18
removed the package annotation, and build 55 removed the remaining annotation on
`Damageable#damage(double, DamageSource)`.

## Now
`DamageSource`, `DamageSource.Builder`, `DamageType`, `DamageEffect`, `DamageScaling` and
`DeathMessageType` are stable API, as is damaging an entity with a custom source.

## How to use
```java
DamageSource source = DamageSource.builder(DamageType.MAGIC)
    .withCausingEntity(caster)
    .withDirectEntity(caster)
    .build();
target.damage(6.0, source);
```

## Migration
Nothing to change; IDE warnings about unstable API disappear for these types.
