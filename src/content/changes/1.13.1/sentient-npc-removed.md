---
title: "SentientNPC is removed; use Bukkit's Mob interface"
summary: "Paper's SentientNPC interface and Vex#getOwner() are gone in 1.13.1. RangedEntity now extends org.bukkit.entity.Mob."
version: "1.13.1"
build: 174
date: 2018-08-27
type: removed
breaking: true
areas: [entities]
classes:
  - com.destroystokyo.paper.entity.SentientNPC
  - com.destroystokyo.paper.entity.RangedEntity
  - org.bukkit.entity.Mob
  - org.bukkit.entity.Vex
prs: []
commits: ["835bc39b03"]
---

## What changed
With the 1.13.1 update (`835bc39b03`), Paper deleted its `SentientNPC` patch. Upstream Bukkit's
`org.bukkit.entity.Mob` covers the same idea (every entity with AI, with `getTarget()` /
`setTarget(LivingEntity)`), and Paper had already deprecated `SentientNPC` on 1.13.

- `com.destroystokyo.paper.entity.SentientNPC` no longer exists.
- `RangedEntity` now extends `Mob`.
- The deprecated `Vex#getOwner()` (returning `SentientNPC`) is removed; use `Vex#getSummoner()`.

## Before
```java
if (entity instanceof SentientNPC) {
    ((SentientNPC) entity).setTarget(player);
}
```

## Now
```java
if (entity instanceof Mob) {
    ((Mob) entity).setTarget(player);
}
```

## Migration
Replace `SentientNPC` with `org.bukkit.entity.Mob` and `Vex#getOwner()` with `Vex#getSummoner()`.
Plugins compiled against `SentientNPC` fail with `NoClassDefFoundError` on 1.13.1 and later.
