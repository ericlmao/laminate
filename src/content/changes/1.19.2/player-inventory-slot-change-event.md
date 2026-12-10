---
title: "You can now listen for any change to a slot in a player's inventory"
summary: "PlayerInventorySlotChangeEvent fires whenever the contents of a player inventory slot change, with the old and new item, both slot numbers, and a switch to skip the slot-change advancement triggers."
version: "1.19.2"
build: 204
date: 2022-10-11
type: added
breaking: false
areas: [events, inventory, players]
classes:
  - io.papermc.paper.event.player.PlayerInventorySlotChangeEvent
prs: [7321, 8475, 8482]
commits: ["de2d2d4d94", "ec00f991a4", "7d64d7ce77"]
---

## What changed
Bukkit has events for clicks, drags, pickups and drops, but no single event for "this slot now holds
something else". Paper adds one, fired from the same place vanilla triggers the
`inventory_changed` advancement criterion: whenever a slot that belongs to the player's own
inventory changes in the open menu (crafting result slots excluded).

## Before
Tracking what a player holds (for example to apply an effect while a specific item is in the
inventory) meant listening to many events and re-scanning the inventory, or polling every tick.

## Now
`io.papermc.paper.event.player.PlayerInventorySlotChangeEvent extends PlayerEvent` (not cancellable):
- `int getRawSlot()`: the raw slot number in the player's current inventory view
- `int getSlot()`: the raw slot converted with `getOpenInventory().convertSlot(rawSlot)`, ready for
  `Inventory#getItem(int)`. If no inventory is open, the player's own crafting view is used.
- `ItemStack getOldItemStack()`, `ItemStack getNewItemStack()`: clones of the slot contents
- `boolean shouldTriggerAdvancements()`, `void setShouldTriggerAdvancements(boolean)`

## How to use
```java
@EventHandler
public void onSlotChange(PlayerInventorySlotChangeEvent event) {
    if (event.getNewItemStack().getType() == Material.TOTEM_OF_UNDYING) {
        event.getPlayer().sendActionBar(Component.text("Totem equipped in slot " + event.getSlot()));
    }
}
```

## Migration
The event was first added as `com.destroystokyo.paper.event.player.PlayerInventorySlotChangeEvent`
with `isTriggerAdvancements()` / `setTriggerAdvancements(boolean)`. Ten builds later (`ec00f991a4`,
build 214) it moved to `io.papermc.paper.event.player` and the methods were renamed. Build 216 added
`getRawSlot()` and changed `getSlot()` to return the converted slot. Plugins built against builds
204 to 215 must be updated.
