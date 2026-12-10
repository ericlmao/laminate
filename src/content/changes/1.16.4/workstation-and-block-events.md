---
title: "New events for lecterns, looms, flower pots, crossbows and empty dispensers"
summary: "PlayerLecternPageChangeEvent, PlayerLoomPatternSelectEvent, PlayerFlowerPotManipulateEvent, EntityLoadCrossbowEvent and BlockFailedDispenseEvent were added."
version: "1.16.4"
build: 368
date: 2021-01-03
type: added
breaking: false
areas: [events, blocks, inventory, entities, items]
classes:
  - io.papermc.paper.event.player.PlayerLecternPageChangeEvent
  - io.papermc.paper.event.player.PlayerLoomPatternSelectEvent
  - io.papermc.paper.event.player.PlayerFlowerPotManipulateEvent
  - io.papermc.paper.event.entity.EntityLoadCrossbowEvent
  - io.papermc.paper.event.block.BlockFailedDispenseEvent
commits: ["7d56c8deb1", "c7667378e7", "2c9ed43354", "50e70697b1", "7232d8f2af", "c7cdf255bf"]
---

## What changed

Five interactions that had no event now have one. All player events below are cancellable.

## PlayerLecternPageChangeEvent

A player turns a page of the book on a lectern. `getLectern()`, `getBook()`,
`getPageChangeDirection()` (`LEFT` / `RIGHT`), `getOldPage()`, `getNewPage()` and
`setNewPage(int)`; pages are 0-indexed. (7d56c8deb1)

## PlayerLoomPatternSelectEvent

A player selects a banner pattern in a loom. `getLoomInventory()`, `getPatternType()` and
`setPatternType(PatternType)`. (c7667378e7)

## PlayerFlowerPotManipulateEvent

A player puts an item into or takes it out of a flower pot. `getFlowerpot()`, `getItem()` and
`isPlacing()`. (2c9ed43354)

## EntityLoadCrossbowEvent

A living entity loads a crossbow. `getEntity()` (a `LivingEntity`), `getCrossbow()`, `getHand()`,
and `shouldConsumeItem()` / `setConsumeItem(boolean)` (added by 7232d8f2af) to load without using
up the arrow. If you cancel it for a player, call `Player#updateInventory()` because the client may
think the crossbow was loaded. (50e70697b1, 7232d8f2af)

## BlockFailedDispenseEvent

A dispenser or dropper is triggered while empty. Not cancellable; `shouldPlayEffect()` and
`shouldPlayEffect(boolean)` control the "click" effect. (c7cdf255bf)

## How to use

```java
@EventHandler
public void onLoad(EntityLoadCrossbowEvent event) {
    if (event.getEntity() instanceof Player && ((Player) event.getEntity()).hasPermission("crossbow.infinite")) {
        event.setConsumeItem(false);
    }
}

@EventHandler
public void onPage(PlayerLecternPageChangeEvent event) {
    if (!event.getPlayer().hasPermission("library.read." + event.getNewPage())) {
        event.setCancelled(true);
    }
}
```
