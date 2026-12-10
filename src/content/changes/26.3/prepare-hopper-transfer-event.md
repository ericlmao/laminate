---
title: "Hoppers can now be told which source slots they may pull from"
summary: "PrepareHopperTransferEvent fires before a hopper or hopper minecart picks an item to move and lets plugins disallow individual slots of the source inventory."
version: "26.3"
build: 199
date: 2026-10-16
type: added
breaking: false
areas: [events, inventory, blocks]
classes:
  - io.papermc.paper.event.inventory.PrepareHopperTransferEvent
prs: [14368]
commits: ["22c663d327"]
---

## What changed
`InventoryMoveItemEvent` fires after the hopper has already chosen an item, so a filter could
only cancel that move, not make the hopper pick a different slot. `PrepareHopperTransferEvent`
runs before the choice, so filters can hide slots instead.

## Now
- `Inventory getSource()`, `Inventory getDestination()`, `Inventory getInitiator()` (the source or
  destination that triggered the transfer).
- `boolean isSlotAllowed(int slot)` / `void setSlotAllowed(int slot, boolean allowed)`. Slots
  outside the source inventory throw `IllegalArgumentException`.

The hopper treats disallowed slots as if they do not exist, so a source whose items are all in
disallowed slots counts as empty. The event is not cancellable; `InventoryMoveItemEvent` still
fires afterwards for the chosen item.

## How to use
```java
@EventHandler
public void onPrepare(PrepareHopperTransferEvent event) {
    Inventory source = event.getSource();
    for (int slot = 0; slot < source.getSize(); slot++) {
        ItemStack item = source.getItem(slot);
        if (item != null && item.getType() == Material.DIAMOND) {
            event.setSlotAllowed(slot, false); // never pull diamonds out
        }
    }
}
```
