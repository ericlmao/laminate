---
title: "Armor stands can now be read and locked per equipment slot"
summary: "ArmorStand#getItem/setItem(EquipmentSlot) and disabled-slot methods replace the old hand-only accessors and let plugins stop players from changing specific slots."
version: "1.13"
date: 2018-07-29
type: added
breaking: false
areas: [entities, inventory]
classes:
  - org.bukkit.entity.ArmorStand
prs: [1277]
commits: ["4fb5e0fe14"]
---

## What changed
`ArmorStand` gained slot-based item access and slot locking:

- `getItem(EquipmentSlot)` / `setItem(EquipmentSlot, ItemStack)` read or set any slot.
- `getDisabledSlots()`, `setDisabledSlots(EquipmentSlot...)`, `addDisabledSlots(EquipmentSlot...)`,
  `removeDisabledSlots(EquipmentSlot...)` and `isSlotDisabled(EquipmentSlot)`. A disabled slot cannot be
  changed by players interacting with the armor stand; per the javadoc, "once a slot is disabled, the
  only way to get an item back is to break the armor stand".
- `ArmorStand#getItemInHand()` / `setItemInHand(ItemStack)` are deprecated in favour of the slot
  methods.

This commit (`4fb5e0fe14`, PR #1277) shipped in the early 1.13 builds but is not listed in Laminate's
build data for 1.13, so no build number is given.

## Before
Locking slots meant writing the vanilla `DisabledSlots` bit field through NMS, and each slot had its
own getter and setter (`getHelmet`, `getItemInHand`...).

## Now
```java
ItemStack getItem(EquipmentSlot slot);
void setItem(EquipmentSlot slot, ItemStack item);
Set<EquipmentSlot> getDisabledSlots();
void setDisabledSlots(EquipmentSlot... slots);
void addDisabledSlots(EquipmentSlot... slots);
void removeDisabledSlots(EquipmentSlot... slots);
boolean isSlotDisabled(EquipmentSlot slot);
```

## How to use
```java
ArmorStand display = world.spawn(location, ArmorStand.class);
display.setItem(EquipmentSlot.HEAD, new ItemStack(Material.DIAMOND_HELMET));
display.setItem(EquipmentSlot.HAND, new ItemStack(Material.DIAMOND_SWORD));
display.setDisabledSlots(EquipmentSlot.values()); // players cannot take the items
```

## Migration
Replace `getItemInHand()` / `setItemInHand(item)` with `getItem(EquipmentSlot.HAND)` /
`setItem(EquipmentSlot.HAND, item)`.
