---
title: "Attribute modifiers now apply to slot groups, and mobs have a BODY equipment slot"
summary: "AttributeModifier takes an EquipmentSlotGroup (ANY, HAND, ARMOR, MAINHAND, ...) instead of a single EquipmentSlot, and EquipmentSlot.BODY was added for horse and wolf armor."
version: "1.20.5"
date: 2024-04-23
type: changed
breaking: false
areas: [items, entities, inventory]
classes:
  - org.bukkit.attribute.AttributeModifier
  - org.bukkit.inventory.EquipmentSlotGroup
  - org.bukkit.inventory.EquipmentSlot
commits: ["abc49bf069"]
---

## What changed
In 1.20.5 item attribute modifiers apply to a group of slots (for example "any hand" or "any armor
slot") instead of exactly one slot. The API follows this with a new
`org.bukkit.inventory.EquipmentSlotGroup` class. A new `EquipmentSlot.BODY` represents the body
armor slot of animals such as horses and wolves.

## Before
```java
new AttributeModifier(UUID.randomUUID(), "bonus", 2.0,
    AttributeModifier.Operation.ADD_NUMBER, EquipmentSlot.HAND);
```
A modifier could only target one slot, or every slot when the slot was `null`.

## Now
- `AttributeModifier(UUID, String, double, Operation, EquipmentSlotGroup)` constructor.
- `AttributeModifier#getSlotGroup()`; `getSlot()` is deprecated (it cannot describe groups).
- `EquipmentSlotGroup` constants: `ANY`, `MAINHAND`, `OFFHAND`, `HAND`, `FEET`, `LEGS`, `CHEST`,
  `HEAD`, `ARMOR`, plus `test(EquipmentSlot)`, `getExample()` and `getByName(String)`.
- `EquipmentSlot#getGroup()` returns the group that contains exactly that slot.
- `EquipmentSlot.BODY`.

## How to use
```java
ItemStack ring = new ItemStack(Material.GOLD_NUGGET);
ring.editMeta(meta -> meta.addAttributeModifier(Attribute.GENERIC_MOVEMENT_SPEED,
    new AttributeModifier(UUID.randomUUID(), "ring_speed", 0.1,
        AttributeModifier.Operation.ADD_SCALAR, EquipmentSlotGroup.HAND)));
```

## Migration
Existing constructors taking an `EquipmentSlot` still work. When reading modifiers, use
`getSlotGroup()` instead of the deprecated `getSlot()`, because a single slot cannot describe a group such as `HAND` or `ARMOR`. (In 1.21 the
`UUID`/name constructors were in turn replaced by `NamespacedKey` ones.)
