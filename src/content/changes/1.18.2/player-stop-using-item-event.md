---
title: "You can now detect when a player stops using an item"
summary: "PlayerStopUsingItemEvent fires when a player releases the use button on a bow, food, spyglass or other usable item, and reports how many ticks it was held."
version: "1.18.2"
build: 320
date: 2022-05-06
type: added
breaking: false
areas: [events, players, items]
classes:
  - io.papermc.paper.event.player.PlayerStopUsingItemEvent
prs: [7787]
commits: ["a117da6b26"]
---

## What changed
`io.papermc.paper.event.player.PlayerStopUsingItemEvent` is called "when the server detects a player
stopping using an item", for example letting go of the use button while holding a bow, an edible
item or a spyglass. It is not cancellable.

## Before
There was no event for a player letting go of the use button, for example when they stop eating
early or lower a spyglass.

## Now
```java
public class PlayerStopUsingItemEvent extends PlayerEvent {
    public ItemStack getItem();       // the exact item being released
    public int getTicksHeldFor();
}
```

## How to use
```java
@EventHandler
public void onStopUsing(PlayerStopUsingItemEvent event) {
    if (event.getItem().getType() == Material.SPYGLASS && event.getTicksHeldFor() > 100) {
        event.getPlayer().sendMessage(Component.text("You scouted the area."));
    }
}
```
