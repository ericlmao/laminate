---
title: "You can now cancel or strengthen spear lunges"
summary: "EntityLungeEvent fires when a living entity lunges with a spear; plugins can cancel the lunge or change its power, including values above the Lunge enchantment's maximum of 3."
version: "26.1.2"
date: 2026-04-11
type: added
breaking: false
areas: [entities, events, enchantments]
classes:
  - io.papermc.paper.event.entity.EntityLungeEvent
prs: [13637, 13784]
commits: ["67a54b3117", "392e594c10"]
---

## What changed
Spears (added in Minecraft 1.21.11) can carry the Lunge enchantment, which pushes the wielder
forward. Paper adds an event so plugins can block lunges (for example in arenas or protected areas)
or tune their strength.

The event was added on 2026-04-11, at the start of the 26.1.2 builds; it is in build 4 at the
latest (the commit list for the first two 26.1.2 builds is empty in PaperMC's data). A first version
ignored `setLungePower`; that was fixed in build 11 (`392e594c10`).

## Before
There was no event for lunges. Stopping them required cancelling the spear use or removing the
enchantment.

## Now
`io.papermc.paper.event.entity.EntityLungeEvent` (cancellable, extends `EntityEvent`):

- `int getLungePower()`: starts as the Lunge enchantment level of the item.
- `void setLungePower(int lungePower)`: values above 3 keep scaling as if the enchantment's maximum
  level were higher.
- `setCancelled(true)`: the entity does not lunge forward.

## How to use
```java
@EventHandler
public void onLunge(EntityLungeEvent event) {
    if (!(event.getEntity() instanceof Player player)) {
        return;
    }
    if (!player.hasPermission("arena.lunge")) {
        event.setCancelled(true);
    } else if (player.hasPermission("arena.superlunge")) {
        event.setLungePower(event.getLungePower() + 2);
    }
}
```
