---
title: "Beacons can now have a custom effect range"
summary: "Beacon#getEffectRange(), setEffectRange(double) and resetEffectRange() override the tier-based radius in which a beacon applies its effects."
version: "1.16.4"
build: 270
date: 2020-11-11
type: added
breaking: false
areas: [blocks, potions]
classes:
  - org.bukkit.block.Beacon
commits: ["9e90c15f20", "072faf2ae9"]
---

## What changed

A beacon's effect radius depends on its pyramid tier (20 to 50 blocks). Paper lets plugins set
any range per beacon.

## Now

```java
// org.bukkit.block.Beacon (a BlockState: call update() after changing it)
double getEffectRange();          // negative = default tier-based range
void setEffectRange(double range);
void resetEffectRange();          // same as setting a negative range
```

072faf2ae9 fixed javadoc in this patch that broke the documentation build.

## How to use

```java
Beacon beacon = (Beacon) block.getState();
beacon.setEffectRange(100.0); // town beacon covers the whole town
beacon.update();
```
