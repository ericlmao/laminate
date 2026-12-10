---
title: "ItemCraftedEvent fires when a player takes a crafted item out of the result slot"
summary: "The new io.papermc.paper.event.inventory.ItemCraftedEvent reports the player and the exact item taken from a crafting grid's result slot."
version: "1.21.11"
build: 104
date: 2026-02-05
type: added
breaking: false
areas: [events, inventory, recipes]
classes:
  - io.papermc.paper.event.inventory.ItemCraftedEvent
prs: [12245]
commits: ["ae0c3a9e84"]
---

## What changed
`CraftItemEvent` fires on the click in the result slot and is cancellable, but with shift-click
or modified results it is awkward to know what the player actually received. The new event fires
when the player picks up the crafted item from a crafting grid's result slot.

## Now
`ItemCraftedEvent extends Event` (not cancellable):
- `Player getPlayer()`
- `ItemStack getCraftedItem()`: a copy of the crafted item.

## How to use
```java
@EventHandler
public void onCrafted(ItemCraftedEvent event) {
    ItemStack item = event.getCraftedItem();
    stats.addCrafted(event.getPlayer().getUniqueId(), item.getType(), item.getAmount());
}
```

Use `CraftItemEvent` when you need to cancel the craft; use this event to react to what was crafted.
