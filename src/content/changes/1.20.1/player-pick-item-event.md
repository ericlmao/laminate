---
title: "You can now intercept middle-click 'pick block' in survival"
summary: "PlayerPickItemEvent fires when pick block moves an item from the main inventory to the hotbar, exposes the source and target slots, and can be cancelled."
version: "1.20.1"
build: 152
date: 2023-08-22
type: added
breaking: false
areas: [events, players, inventory]
classes:
  - io.papermc.paper.event.player.PlayerPickItemEvent
prs: [5590]
commits: ["0c7385b569"]
---

## What changed
When a survival player middle-clicks a block and the matching item is in their main inventory, the
server swaps it into the hotbar. Paper fires an event for that swap.

## Before
No event existed. The swap could only be observed afterwards through slot changes.

## Now
`io.papermc.paper.event.player.PlayerPickItemEvent` (cancellable):
- `int getTargetSlot()` / `setTargetSlot(int)`: hotbar slot the item goes into, 0 to 8.
- `int getSourceSlot()` / `setSourceSlot(int)`: inventory slot the item comes from, 0 to 35.

After the event the contents of the two slots are swapped and the player's selected hotbar slot is
set to the target slot. The event only fires when an item has to be moved from the inventory to the
hotbar, and never for creative-mode players.

## How to use
```java
@EventHandler
public void onPick(PlayerPickItemEvent event) {
    // Always put picked items into the last hotbar slot.
    event.setTargetSlot(8);
}
```
