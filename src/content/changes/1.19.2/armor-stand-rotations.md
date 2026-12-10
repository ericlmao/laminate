---
title: "Pose armor stands in degrees with the Rotations type"
summary: "ArmorStand gained get/set{Head,Body,LeftArm,RightArm,LeftLeg,RightLeg}Rotations using the new immutable io.papermc.paper.math.Rotations, which stores angles in degrees."
version: "1.19.2"
build: 293
date: 2022-11-26
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.ArmorStand
  - io.papermc.paper.math.Rotations
prs: [7847]
commits: ["4048d3ec68"]
---

## What changed
Bukkit's armor stand pose methods (`setHeadPose(EulerAngle)` and friends) take radians through
`EulerAngle`, while the `/data` command and most pose tools work in degrees. Paper adds degree-based
methods.

## Now
`io.papermc.paper.math.Rotations` (immutable):
- `static Rotations ofDegrees(double x, double y, double z)`, `Rotations.ZERO`
- `double x()`, `y()`, `z()`
- `withX(double)`, `withY(double)`, `withZ(double)`, `add(double, double, double)`,
  `subtract(double, double, double)`

On `ArmorStand`, for each part (`Head`, `Body`, `LeftArm`, `RightArm`, `LeftLeg`, `RightLeg`):
`Rotations get<Part>Rotations()` and `void set<Part>Rotations(Rotations)`.

## How to use
```java
ArmorStand stand = world.spawn(location, ArmorStand.class);
stand.setRightArmRotations(Rotations.ofDegrees(-90, 0, 0));      // arm pointing forward
stand.setHeadRotations(stand.getHeadRotations().withY(45));        // turn head 45 degrees
```
