---
title: "You can now cancel players equipping armor by right-clicking it"
summary: "PlayerSwapWithEquipmentSlotEvent fires when a player right-clicks an equippable item to swap it into its equipment slot, and can be cancelled."
version: "1.21.11"
build: 127
date: 2026-03-10
type: added
breaking: false
areas: [events, players, inventory]
classes:
  - io.papermc.paper.event.player.PlayerSwapWithEquipmentSlotEvent
prs: [13687]
commits: ["bd74bf6581"]
---

## What changed
Right-clicking an item with the `equippable` component (armor, elytra, heads, ...) swaps it with
whatever is in the matching slot. That swap did not go through any inventory event, so plugins
restricting armor had to guess from `PlayerInteractEvent`. The new event is called from the
vanilla equip-by-use logic, before the swap.

## Now
`io.papermc.paper.event.player.PlayerSwapWithEquipmentSlotEvent extends PlayerEvent implements Cancellable`:
- `ItemStack getItemInHand()`: copy of the item being equipped.
- `EquipmentSlot getSlot()`: the target slot.
- `ItemStack getItemToSwap()`: copy of the item currently in that slot.

Cancelling it stops the swap and resyncs the player's inventory.

## How to use
```java
@EventHandler
public void onEquip(PlayerSwapWithEquipmentSlotEvent event) {
    if (event.getSlot() == EquipmentSlot.HEAD
        && event.getItemInHand().getType() == Material.CARVED_PUMPKIN
        && arena.contains(event.getPlayer())) {
        event.setCancelled(true);
    }
}
```
