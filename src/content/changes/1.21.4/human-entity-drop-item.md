---
title: "Players can drop items from any slot, or any ItemStack, and you get the Item entity back"
summary: "HumanEntity#dropItem gained overloads for an inventory slot, an EquipmentSlot or an arbitrary ItemStack, with amount, random throw and a pre-spawn callback; they return the dropped Item."
version: "1.21.4"
build: 64
date: 2024-12-28
type: added
breaking: false
areas: [players, inventory, entities]
classes:
  - org.bukkit.entity.HumanEntity
prs: [11810]
commits: ["93a3df085c"]
---

## What changed
`HumanEntity#dropItem(boolean dropAll)` could only drop the item in the main hand and returned a
`boolean`. The new overloads drop from any slot, return the spawned `Item` entity and let you
configure it before it enters the world.

## Before
To make a player drop something else you removed it from the inventory yourself and spawned the
item with `World#dropItem`, which does not throw it the way a player does.

## Now
On `HumanEntity` (all return `@Nullable Item`, `null` if nothing was dropped):
- `dropItem(int slot)`, `dropItem(int slot, int amount)`,
  `dropItem(int slot, int amount, boolean throwRandomly, @Nullable Consumer<Item> entityOperation)`
- `dropItem(EquipmentSlot slot)`, `dropItem(EquipmentSlot slot, int amount)`,
  `dropItem(EquipmentSlot slot, int amount, boolean throwRandomly, @Nullable Consumer<Item> entityOperation)`
- `dropItem(ItemStack itemStack)`,
  `dropItem(ItemStack itemStack, boolean throwRandomly, @Nullable Consumer<Item> entityOperation)`:
  drops any stack, whether or not the player has it. It does not modify the stack or the inventory.

Details from the javadoc: amounts below one always return `null`; the slot variants throw
`IllegalArgumentException` for a negative or out-of-range slot; `throwRandomly = true` mimics the
spread of items dropped on death. `dropItem(boolean)` is marked `@ApiStatus.Obsolete`; use
`dropItem(EquipmentSlot.HAND)` or `dropItem(EquipmentSlot.HAND, 1)` instead.

## How to use
```java
// Make the player throw one item from their off hand, tagged so we can track it
Item dropped = player.dropItem(EquipmentSlot.OFF_HAND, 1, false,
    item -> item.setOwner(player.getUniqueId()));
```
