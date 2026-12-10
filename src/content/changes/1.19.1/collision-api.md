---
title: "Check whether an entity or a box would collide with blocks, entities or the world border"
summary: "Entity#collidesAt, Entity#wouldCollideUsing and RegionAccessor#hasCollisionsIn run vanilla collision checks without moving anything and without loading chunks."
version: "1.19.1"
build: 95
date: 2022-07-31
type: added
breaking: false
areas: [entities, world]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.RegionAccessor
prs: [6736]
commits: ["307778fc70"]
---

## What changed
Plugins that teleport or spawn things often need to know whether the target spot is free. Paper now
exposes the server's own collision check.

## Before
You had to test `Block#isPassable()` or collision shapes for every block in the bounding box
yourself, and that ignored hard-collision entities (boats, shulkers) and the world border.

## Now
- `boolean Entity#collidesAt(Location location)`: would this entity's bounding box, moved to
  `location`, collide with anything?
- `boolean Entity#wouldCollideUsing(BoundingBox boundingBox)`: same check with a custom box.
- `boolean RegionAccessor#hasCollisionsIn(BoundingBox boundingBox)` (so also on `World`): does
  anything collide with this box?

All three check blocks, entities with hard collision (boats, shulkers) and the world border. They do
not load chunks inside the box.

## How to use
```java
Location target = player.getLocation().add(player.getLocation().getDirection().multiply(5));
if (player.collidesAt(target)) {
    player.sendMessage(Component.text("You cannot blink into a wall.", NamedTextColor.RED));
    return;
}
player.teleport(target);
```
