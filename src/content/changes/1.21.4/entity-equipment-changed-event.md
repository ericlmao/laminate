---
title: "EntityEquipmentChangedEvent reports equipment changes for every living entity"
summary: "The new EntityEquipmentChangedEvent fires after any living entity's equipment changes, with the old and new item per slot. PlayerArmorChangeEvent is now obsolete and gained getSlot() returning an EquipmentSlot."
version: "1.21.4"
build: 157
date: 2025-02-16
type: added
breaking: false
areas: [events, entities, inventory]
classes:
  - io.papermc.paper.event.entity.EntityEquipmentChangedEvent
  - com.destroystokyo.paper.event.player.PlayerArmorChangeEvent
prs: [12011]
commits: ["2a4a115432"]
---

## What changed
`PlayerArmorChangeEvent` only covered players and the four armor slots, using its own `SlotType`
enum. The new event covers all living entities and all equipment slots, including hands and the
body slot.

## Before
```java
@EventHandler
public void onArmor(PlayerArmorChangeEvent event) {
    if (event.getSlotType() == PlayerArmorChangeEvent.SlotType.HEAD) { ... }
}
// No event for zombies picking up a sword, a dispenser equipping armor, held item changes ...
```

## Now
`io.papermc.paper.event.entity.EntityEquipmentChangedEvent extends EntityEvent` (not cancellable):
- `LivingEntity getEntity()`
- `Map<EquipmentSlot, EquipmentChange> getEquipmentChanges()` (unmodifiable)
- `EquipmentChange#oldItem()` and `EquipmentChange#newItem()` return copies.

It is called after attribute modifiers and enchantment effects were updated. The javadoc lists
these triggers among others: the entity being added to a world, a player logging in, an equipped
item's durability changing, a dispenser equipping an entity, an entity picking up armor or a
weapon, a player changing armor or held item.

`PlayerArmorChangeEvent` is marked `@ApiStatus.Obsolete(since = "1.21.4")`. It gained
`EquipmentSlot getSlot()`; `getSlotType()` and the `SlotType` enum are deprecated because
`SlotType` "does not accurately represent what item types are valid in each slot".

## How to use
```java
@EventHandler
public void onEquipment(EntityEquipmentChangedEvent event) {
    EntityEquipmentChangedEvent.EquipmentChange head = event.getEquipmentChanges().get(EquipmentSlot.HEAD);
    if (head != null && head.newItem().getType() == Material.CARVED_PUMPKIN) {
        event.getEntity().addPotionEffect(new PotionEffect(PotionEffectType.NIGHT_VISION, 200, 0));
    }
}
```

## Migration
Replace `getSlotType()` with `getSlot()`. For new code, listen to `EntityEquipmentChangedEvent`
and check `instanceof Player` if you only care about players. Paper also checks player equipment
immediately while handling several player actions; server owners can turn that off with
`unsupported-settings.update-equipment-on-player-actions` in the global config (#12275, build
208).
