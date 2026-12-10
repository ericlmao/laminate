---
title: "You can now listen for players changing their armor"
summary: "PlayerArmorChangeEvent reports the slot, old item and new item whenever a player's own armor slots change."
version: "1.12.2"
build: 1252
date: 2017-11-11
type: added
breaking: false
areas: [players, items, events]
classes:
  - com.destroystokyo.paper.event.player.PlayerArmorChangeEvent
prs: []
commits: ["3438e96192"]
---

## What changed
`com.destroystokyo.paper.event.player.PlayerArmorChangeEvent` is called when the player themselves
change their armor items. Its javadoc notes it is not currently called for environmental factors, but
may be in the future. It is not cancellable.

The nested `SlotType` enum (`HEAD`, `CHEST`, `LEGS`, `FEET`) also offers lookups from a `Material`:
`getByMaterial(Material)` and `isEquipable(Material)`.

## Before
Plugins had to combine `InventoryClickEvent`, `InventoryDragEvent`, `PlayerInteractEvent`
(right-click equip) and other events to notice armor changes.

## Now
```java
public SlotType getSlotType();
@Nullable public ItemStack getOldItem();
@Nullable public ItemStack getNewItem();

public enum SlotType { HEAD, CHEST, LEGS, FEET;
    public Set<Material> getTypes();
    @Nullable public static SlotType getByMaterial(Material material);
    public static boolean isEquipable(Material material);
}
```

## How to use
```java
@EventHandler
public void onArmor(PlayerArmorChangeEvent event) {
    if (event.getSlotType() == PlayerArmorChangeEvent.SlotType.HEAD) {
        ItemStack helmet = event.getNewItem();
        boolean nightVision = helmet != null && helmet.getType() == Material.GOLD_HELMET;
        updateNightVision(event.getPlayer(), nightVision);
    }
}
```
