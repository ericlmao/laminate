---
title: "You can now check whether an entity is in water, rain, a bubble column or lava"
summary: "Entity gained isInWater(), isInRain(), isInBubbleColumn(), isInLava() and combined checks such as isInWaterOrRainOrBubbleColumn()."
version: "1.16.1"
build: 66
date: 2020-07-05
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Entity
prs: [3762]
commits: ["5a17ba07bb"]
---

## What changed

Vanilla tracks whether an entity is touching water, standing in rain, inside a bubble column or in
lava (used for drowning, extinguishing fire, endermen taking damage). These checks are now on
`Entity`.

## Before

Plugins inspected the block at the entity's location (`getLocation().getBlock().isLiquid()`),
which misses partial overlaps and cannot tell whether it is raining on the entity.

## Now

```java
// org.bukkit.entity.Entity
boolean isInWater();
boolean isInRain();
boolean isInBubbleColumn();
boolean isInWaterOrRain();
boolean isInWaterOrBubbleColumn();
boolean isInWaterOrRainOrBubbleColumn();
boolean isInLava();
```

## How to use

```java
// Damage "fire elemental" mobs when they get wet
for (Entity entity : world.getEntities()) {
    if (isFireElemental(entity) && entity.isInWaterOrRainOrBubbleColumn()) {
        ((LivingEntity) entity).damage(1.0);
    }
}
```
