---
title: "You can now see which item a player selects inside a bundle"
summary: "PlayerBundleItemSelectEvent fires when a player scrolls the selection inside a bundle in an inventory, with the previous and new item, their indexes and the scroll direction."
version: "26.3"
build: 184
date: 2026-10-14
type: added
breaking: false
areas: [events, inventory, items]
classes:
  - io.papermc.paper.event.inventory.PlayerBundleItemSelectEvent
prs: [13898]
commits: ["7ff575c99b"]
---

## What changed
When a player hovers a bundle in an inventory and scrolls, the client selects one of the items
inside it. The server had no event for this. `io.papermc.paper.event.inventory.PlayerBundleItemSelectEvent`
(an `InventoryEvent`, not cancellable) now reports it. It does not fire for bundle selections in
the creative-mode player inventory.

## Now
- `Player getPlayer()`, `ItemStack getBundle()`
- `int getSlot()` / `int getRawSlot()`: where the bundle is, with the same meaning as in
  `InventoryClickEvent`.
- `ItemStack getPreviousItem()` (empty if nothing was selected) and `ItemStack getSelectedItem()`; both return copies.
- `int getPreviousIndex()` (`-1` if nothing was selected) and `int getSelectedIndex()`.
- `Direction getDirection()`: `FORWARD`, `BACKWARD`, or `UNKNOWN` when the bundle holds fewer
  than three stacks. `Direction#getDelta()` returns `OptionalInt` +1/-1/empty and `flip()` reverses it.

## How to use
```java
@EventHandler
public void onBundleSelect(PlayerBundleItemSelectEvent event) {
    ItemStack selected = event.getSelectedItem();
    if (!selected.isEmpty()) {
        event.getPlayer().sendActionBar(Component.text("Selected: ")
            .append(selected.effectiveName()));
    }
}
```
