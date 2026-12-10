---
title: "You can now react when turtles or frogs breed and will lay eggs"
summary: "EntityFertilizeEggEvent fires when mating makes a turtle or frog pregnant (it lays eggs or frogspawn later instead of spawning a baby); it can be cancelled and the experience changed."
version: "1.19.3"
build: 436
date: 2023-03-04
type: added
breaking: false
areas: [events, entities]
classes:
  - io.papermc.paper.event.entity.EntityFertilizeEggEvent
prs: [8041]
commits: ["3dcf4e4198"]
---

## What changed
For most animals, breeding spawns a baby and fires `EntityBreedEvent` with it. Turtles and frogs do
not spawn a baby: the mother becomes pregnant and later lays eggs or frogspawn. Paper fires a
dedicated event from the turtle and frog breeding code at the moment of fertilization.

## Now
`io.papermc.paper.event.entity.EntityFertilizeEggEvent extends EntityEvent implements Cancellable`:
- `LivingEntity getEntity()` / `getMother()`, `LivingEntity getFather()`
- `Player getBreeder()`: may be `null` (spontaneous conception)
- `ItemStack getBredWith()`: may be `null`
- `int getExperience()`, `void setExperience(int)`: zero or less drops no experience
- Cancelling stops the fertilization.

## How to use
```java
@EventHandler
public void onFertilize(EntityFertilizeEggEvent event) {
    if (event.getMother() instanceof Turtle && turtleCount(event.getMother().getWorld()) > 200) {
        event.setCancelled(true); // cap turtle farms
    }
}
```
(`turtleCount` stands for your own counter.)
