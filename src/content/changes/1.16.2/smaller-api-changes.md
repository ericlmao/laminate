---
title: "Smaller API changes in 1.16.2"
summary: "Pickup animations, Evoker wololo target, smithing inventory slot helpers, netherite and heads in PlayerArmorChangeEvent, a PlayerAttemptPickupItemEvent fix and the strider goal key."
version: "1.16.2"
build: 141
date: 2020-08-25
type: added
breaking: false
areas: [entities, inventory, events, items]
classes:
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Evoker
  - org.bukkit.inventory.SmithingInventory
  - com.destroystokyo.paper.event.player.PlayerArmorChangeEvent
  - org.bukkit.event.player.PlayerAttemptPickupItemEvent
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - org.bukkit.attribute.AttributeModifier
prs: [4123, 4243, 4170, 4276]
commits: ["c97ce029e9", "4cc7de6c51", "03689cf9d2", "b84a37b796", "414e5e1d51", "b0cbebdc7b", "5a20cbd759"]
roundup: true
---

## Entities

- `LivingEntity#playPickupItemAnimation(Item item)` and
  `playPickupItemAnimation(Item item, int quantity)` play the "item flies into the entity"
  animation. The item is removed on the client only; remove or update the `Item` entity yourself.
  (4cc7de6c51, javadoc fix 03689cf9d2)
- `Evoker#getWololoTarget()` and `setWololoTarget(Sheep)` read and set the sheep targeted by the
  evoker's color-changing spell. (5a20cbd759)
- `VanillaGoal.STRIDER_GO_TO_LAVA` was added for the 1.16 strider. (c97ce029e9)

## Inventory

- `SmithingInventory` got the same slot helpers as other workstations:
  `getInputEquipment`/`setInputEquipment` (slot 0), `getInputMineral`/`setInputMineral` (slot 1)
  and `getResult`/`setResult` (slot 2). (c97ce029e9)

## Events

- `PlayerArmorChangeEvent.SlotType` material lists now include netherite armor, and the head slot
  lists carved pumpkins and all skulls and heads instead of the old `PUMPKIN` and
  `JACK_O_LANTERN`. (b84a37b796)
- `PlayerAttemptPickupItemEvent#setCancelled(true)` now also stops the item from flying towards
  the player (`setFlyAtPlayer(false)`), so cancelled pickups no longer look like the item was
  taken. (414e5e1d51)

## Misc

- Paper's patch that allowed `AttributeModifier` to be created with a `null` name was dropped in
  the 1.16.2 update. (c97ce029e9)
- `b0cbebdc7b` only resolved patch conflicts; no API change.
