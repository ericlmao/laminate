---
title: "Mob despawn persistence now has its own API on Mob"
summary: "Mob#isPersistenceRequired() and setPersistenceRequired(boolean) control vanilla's persistence flag directly; LivingEntity#getRemoveWhenFarAway()/setRemoveWhenFarAway() are deprecated wrappers around it."
version: "26.3"
build: 250
date: 2026-11-14
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Mob
  - org.bukkit.entity.LivingEntity
prs: [14312]
commits: ["f39fa915bf"]
---

## What changed
`setRemoveWhenFarAway(boolean)` was the only way to stop a mob from despawning, and its name
suggested it only affected distance-based despawning. It actually toggles the mob's persistence
flag, which also affects other despawn rules. 26.3 adds methods named after the vanilla flag and
deprecates the old pair.

## Before
```java
zombie.setRemoveWhenFarAway(false);
```

## Now
- `boolean Mob#isPersistenceRequired()` / `void Mob#setPersistenceRequired(boolean)`: the
  internal persistence flag that prevents normal despawning. Other removal mechanisms can still
  remove the mob. This is not the same as `Entity#setPersistent(boolean)`, which controls whether
  the entity is saved to disk.
- `LivingEntity#getRemoveWhenFarAway()` and `setRemoveWhenFarAway(boolean)` are deprecated
  (not for removal) default methods: for a `Mob` they return/set the inverse of
  `isPersistenceRequired()`. For a living entity that is not a `Mob`, the getter returns `false`
  and the setter does nothing.

## How to use
```java
Zombie guard = world.spawn(location, Zombie.class, z -> {
    z.setPersistenceRequired(true);
    z.customName(Component.text("Gate guard"));
});
```

## Migration
Replace `setRemoveWhenFarAway(false)` with `setPersistenceRequired(true)` (and the reverse),
after checking that the entity is a `Mob`.
