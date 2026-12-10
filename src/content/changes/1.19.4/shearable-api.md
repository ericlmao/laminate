---
title: "Shear sheep, mooshrooms and snow golems from code"
summary: "Sheep, MushroomCow and Snowman implement the new io.papermc.paper.entity.Shearable with shear(), shear(Sound.Source) and readyToBeSheared()."
version: "1.19.4"
build: 453
date: 2023-03-17
type: added
breaking: false
areas: [entities]
classes:
  - io.papermc.paper.entity.Shearable
  - org.bukkit.entity.Sheep
  - org.bukkit.entity.MushroomCow
  - org.bukkit.entity.Snowman
prs: [6796]
commits: ["79db3a2a4b"]
---

## What changed
Shearing an entity runs entity-specific logic: sheep drop wool, mooshrooms turn into cows and drop
mushrooms, snow golems lose their pumpkin. Paper exposes that logic through one interface.

## Before
`Sheep#setSheared(true)` only changes the flag; it drops no wool and plays no sound. Mooshroom
shearing could not be triggered at all without NMS.

## Now
`io.papermc.paper.entity.Shearable extends Entity`, implemented by `Sheep`, `MushroomCow` and
`Snowman`:
- `void shear()`: shears with sounds on the `PLAYER` sound source, as if a player did it
- `void shear(Sound.Source source)`: same, with a chosen Adventure sound source
- `boolean readyToBeSheared()`: whether shears would work right now

Shearing works even if `readyToBeSheared()` is `false`. It can fire `EntityTransformEvent`
(mooshrooms) and `EntityDropItemEvent` (sheep). A sheared mooshroom is replaced by a cow, so the
original entity may no longer be valid afterwards.

## How to use
```java
// A dispenser-like "auto shearer" block.
for (Entity entity : block.getLocation().getNearbyEntities(3, 3, 3)) {
    if (entity instanceof Shearable shearable && shearable.readyToBeSheared()) {
        shearable.shear(Sound.Source.BLOCK);
    }
}
```
