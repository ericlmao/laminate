---
title: "You can now control whether composting an item raises the composter level"
summary: "CompostItemEvent fires when a hopper puts an item into a composter and EntityCompostItemEvent when an entity does; both let you decide whether the level rises, and the entity version can be cancelled."
version: "1.19.3"
build: 441
date: 2023-03-05
type: added
breaking: false
areas: [events, blocks, items]
classes:
  - io.papermc.paper.event.block.CompostItemEvent
  - io.papermc.paper.event.entity.EntityCompostItemEvent
prs: [6356]
commits: ["6f57163e4a"]
---

## What changed
Composting is random: each compostable item has a chance to raise the composter's level. Paper adds
events for both ways an item gets into a composter.

## Now
- `io.papermc.paper.event.block.CompostItemEvent extends BlockEvent`: an item is about to be
  composted by a **hopper**. `ItemStack getItem()`, `boolean willRaiseLevel()`,
  `void setWillRaiseLevel(boolean)`. Not cancellable; to stop hoppers feeding composters, cancel
  `InventoryMoveItemEvent`.
- `io.papermc.paper.event.entity.EntityCompostItemEvent extends CompostItemEvent implements Cancellable`:
  an item is about to be composted by an **entity** (for example a player right-clicking).
  `Entity getEntity()`.

## How to use
```java
@EventHandler
public void onCompost(EntityCompostItemEvent event) {
    // Players with the perk always fill the composter.
    if (event.getEntity() instanceof Player player && player.hasPermission("farm.compost.lucky")) {
        event.setWillRaiseLevel(true);
    }
}
```

`9846d0d89e` in 1.19.4 fixed a `NullPointerException` related to this event.
