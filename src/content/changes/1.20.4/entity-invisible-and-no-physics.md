---
title: "setInvisible and setNoPhysics work on every entity"
summary: "Entity#setInvisible/isInvisible and Entity#setNoPhysics/hasNoPhysics moved up from LivingEntity and AbstractArrow, so they can be used on any entity type."
version: "1.20.4"
build: 460
date: 2024-03-23
type: changed
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.AbstractArrow
prs: [10346, 10334]
commits: ["9ec7dfcbc4", "b6001403e9"]
---

## What changed
Every vanilla entity has an invisible flag and a "no physics" flag. The API only exposed them on
some types: invisibility on `LivingEntity`, no-physics on arrows. Both are now on `Entity`.

## Before
Making an item frame, minecart or falling block invisible, or giving it no physics, required NMS.

## Now
- `void Entity#setInvisible(boolean)` / `boolean Entity#isInvisible()` (#10346). For non-living
  entities such as boats or paintings the visual result is undefined; some may only hide their
  shadow. To hide an entity completely from a player use `Player#hideEntity(Plugin, Entity)`.
- `void Entity#setNoPhysics(boolean)` / `boolean Entity#hasNoPhysics()` (#10334): an entity without
  physics does not collide with blocks.

`LivingEntity` and `AbstractArrow` inherit the methods from `Entity`, so existing calls keep
compiling and running.

## How to use
```java
ItemFrame frame = world.spawn(location, ItemFrame.class);
frame.setInvisible(true); // vanilla also has ItemFrame#setVisible(false)

FallingBlock ghost = world.spawn(location, FallingBlock.class, fb -> fb.setNoPhysics(true));
```
