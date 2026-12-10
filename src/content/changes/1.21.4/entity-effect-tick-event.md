---
title: "Cancel individual potion effect ticks with EntityEffectTickEvent"
summary: "EntityEffectTickEvent fires when a potion effect is applied instantly or on each of its periodic ticks (such as poison damage or regeneration healing), and can be cancelled."
version: "1.21.4"
build: 99
date: 2025-01-12
type: added
breaking: false
areas: [events, potions, entities]
classes:
  - io.papermc.paper.event.entity.EntityEffectTickEvent
prs: [11838]
commits: ["76617ddf43"]
---

## What changed
There was no event for the moment a potion effect actually does something. You could react to the
resulting damage or heal events, but those do not say which effect caused them for every effect.
The new event fires at the effect's own tick.

## Now
`io.papermc.paper.event.entity.EntityEffectTickEvent extends EntityEvent implements Cancellable`:
- `LivingEntity getEntity()`
- `PotionEffectType getType()`
- `int getAmplifier()`

From the javadoc: it is called "when an entity receives a potion effect instantly or when the potion
effect is applied on each tick (e.g. every 25 ticks for Poison level 1)". Cancelling skips that
application; the effect itself stays on the entity.

## How to use
```java
@EventHandler
public void onEffectTick(EntityEffectTickEvent event) {
    // Poison does nothing in the lobby world
    if (event.getType() == PotionEffectType.POISON && event.getEntity().getWorld().getName().equals("lobby")) {
        event.setCancelled(true);
    }
}
```
