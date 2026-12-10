---
title: "Turn friction on or off for items and living entities"
summary: "Item and LivingEntity now implement Frictional, whose TriState friction state can force friction on, off, or leave vanilla behaviour."
version: "1.19.2"
build: 292
date: 2022-11-26
type: added
breaking: false
areas: [entities]
classes:
  - io.papermc.paper.entity.Frictional
  - org.bukkit.entity.Item
  - org.bukkit.entity.LivingEntity
prs: [6611]
commits: ["9f7eef81fd"]
---

## What changed
`io.papermc.paper.entity.Frictional` is a new interface for entities that experience friction with
the ground and air. `org.bukkit.entity.Item` and `org.bukkit.entity.LivingEntity` now extend it.

## Now
- `TriState getFrictionState()`
- `void setFrictionState(TriState state)`:
  - `TriState.TRUE`: the entity always experiences friction
  - `TriState.FALSE`: the entity never experiences friction (it keeps sliding)
  - `TriState.NOT_SET`: vanilla behaviour

Setting it on a player has no effect (player movement is client side).

## How to use
```java
// A dropped item that slides across the floor like on ice.
Item item = world.dropItem(location, new ItemStack(Material.DIAMOND));
item.setFrictionState(TriState.FALSE);
item.setVelocity(new Vector(0.5, 0, 0));
```
