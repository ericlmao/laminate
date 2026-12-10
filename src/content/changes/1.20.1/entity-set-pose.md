---
title: "You can now set an entity's pose, and keep it fixed"
summary: "Entity#setPose(Pose) and setPose(Pose, boolean fixed) change the pose (sleeping, swimming, sitting...) that controls an entity's hitbox and animation; hasFixedPose tells you if it is locked."
version: "1.20.1"
build: 147
date: 2023-08-22
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.Pose
prs: [8781]
commits: ["2be57c6943"]
---

## What changed
`Entity#getPose()` has existed for a long time, but the pose could not be changed. Paper adds a
setter, plus an option to stop the game from resetting the pose on the next tick.

## Before
Changing the pose of an NPC or armor-stand-like entity required NMS (`Entity#setPose` on the server
class) and was overwritten by the entity's own logic.

## Now
- `void Entity#setPose(Pose pose)`: same as `setPose(pose, false)`.
- `void Entity#setPose(Pose pose, boolean fixed)`: when `fixed` is true the pose stays until you
  change it again.
- `boolean Entity#hasFixedPose()`.

Poses affect hitboxes and what clients render, but not entity state: setting `Pose.SNEAKING` does
not make `isSneaking()` return true. A player given a pose may see a different pose on their own
client.

## How to use
```java
Villager villager = world.spawn(location, Villager.class);
villager.setPose(Pose.SLEEPING, true); // stays lying down
```
