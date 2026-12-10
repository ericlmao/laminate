---
title: "setRotation can now apply relative yaw and pitch with the Angle type"
summary: "New Entity#setRotation(Angle, Angle) and Player#setRotation(Angle, Angle) accept absolute or relative angles; for players, relative angles are applied client side so the camera turns smoothly while the player keeps moving it."
version: "26.2"
build: 82
date: 2026-07-26
type: added
breaking: false
areas: [entities, players]
classes:
  - io.papermc.paper.math.Angle
  - org.bukkit.entity.Entity
  - org.bukkit.entity.Player
prs: [13901, 14147]
commits: ["05277d4949", "5b3f87ac10"]
---

## What changed
Turning a player's camera by a few degrees used to mean reading their yaw, adding to it and
sending an absolute rotation, which fights with the player's own mouse movement.

## Before
```java
player.setRotation(player.getYaw() + 10f, player.getPitch()); // absolute, jitters while moving
```

## Now
- `io.papermc.paper.math.Angle` (sealed): `Angle.absolute(float degrees)`, `Angle.relative(float degrees)`,
  `float degrees()`, `boolean relative()`. Non-finite values are rejected (build 100, `5b3f87ac10`).
- `void Entity#setRotation(Angle yaw, Angle pitch)`. AI may override the rotation.
- `void Player#setRotation(Angle yaw, Angle pitch)`: relative angles are sent as relative, so the
  client adds them to its current view.

## How to use
```java
// Recoil: kick the view up 3 degrees without touching yaw
player.setRotation(Angle.relative(0f), Angle.relative(-3f));

// Face north, keep current pitch
player.setRotation(Angle.absolute(180f), Angle.relative(0f));
```
