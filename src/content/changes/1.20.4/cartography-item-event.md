---
title: "Cartography table results can be read, set and intercepted"
summary: "CartographyInventory#getResult and setResult access the result slot, and CartographyItemEvent fires when a player takes a finished map out of a cartography table."
version: "1.20.4"
build: 491
date: 2024-04-20
type: added
breaking: false
areas: [inventory, events, items]
classes:
  - io.papermc.paper.event.player.CartographyItemEvent
  - org.bukkit.inventory.CartographyInventory
prs: [10396]
commits: ["c5f68ff9be"]
---

## What changed
Cartography tables had no dedicated API: `CartographyInventory` was an empty interface. Paper adds
result slot helpers and an event for completed operations.

## Before
The result had to be read with `getItem(2)`, and completing a map was only visible as a generic
`InventoryClickEvent`.

## Now
- `ItemStack CartographyInventory#getResult()` / `setResult(ItemStack)` (slot 2).
- `io.papermc.paper.event.player.CartographyItemEvent extends InventoryClickEvent`: called when the
  recipe of an item is completed inside a cartography table. `getInventory()` returns the
  `CartographyInventory`. It is cancellable like any click event.

## How to use
```java
@EventHandler
public void onCartography(CartographyItemEvent event) {
    ItemStack result = event.getInventory().getResult();
    if (result != null && result.getType() == Material.FILLED_MAP && isProtectedMap(result)) {
        event.setCancelled(true);
    }
}
```
