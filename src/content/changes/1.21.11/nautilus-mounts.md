---
title: "Nautilus, zombie nautilus, camel husk and parched entities, with shared mount inventories"
summary: "The 1.21.11 mobs get API types; nautiluses are rideable, tameable vehicles with a saddle and armor inventory, and horse inventories now share the new MountInventory hierarchy."
version: "1.21.11"
build: 1
date: 2025-11-26
type: added
breaking: false
areas: [entities, inventory, registry]
classes:
  - org.bukkit.entity.AbstractNautilus
  - org.bukkit.entity.Nautilus
  - org.bukkit.entity.ZombieNautilus
  - org.bukkit.entity.CamelHusk
  - org.bukkit.entity.Parched
  - org.bukkit.inventory.MountInventory
  - org.bukkit.inventory.SaddledMountInventory
  - org.bukkit.inventory.ArmoredMountInventory
  - org.bukkit.inventory.ArmoredSaddledMountInventory
  - io.papermc.paper.registry.data.ZombieNautilusVariantRegistryEntry
prs: [13194, 13474]
commits: ["a2c9f58a8a", "37c0bcf369"]
---

## What changed
Minecraft 1.21.11 added the nautilus (a tameable, rideable underwater mount that can wear
armor), the zombie nautilus, the camel husk and the parched skeleton. Paper added entity
interfaces, `EntityType` constants and a generic mount inventory hierarchy.

## Now
Entities:
- `AbstractNautilus extends Tameable, InventoryHolder, Vehicle` with
  `ArmoredSaddledMountInventory getInventory()`. `Vehicle` was added in build 70 (PR 13474), so
  `VehicleEnterEvent` and friends apply.
- `Nautilus` (`EntityType.NAUTILUS`) and `ZombieNautilus` (`EntityType.ZOMBIE_NAUTILUS`).
  `ZombieNautilus` has `getVariant()` / `setVariant(ZombieNautilus.Variant)`; variants
  (`TEMPERATE`, `WARM`) are a data-driven registry (`RegistryKey.ZOMBIE_NAUTILUS_VARIANT`,
  `ZombieNautilusVariantKeys`, registry entry builder `ZombieNautilusVariantRegistryEntry`), and
  there is a `DataComponentTypes.ZOMBIE_NAUTILUS_VARIANT` item component.
- `CamelHusk extends Camel` (`EntityType.CAMEL_HUSK`).
- `Parched extends AbstractSkeleton` (`EntityType.PARCHED`, `Skeleton.SkeletonType.PARCHED`).

Inventories (package `org.bukkit.inventory`):
- `MountInventory extends Inventory`
- `SaddledMountInventory`: `getSaddle()` / `setSaddle(ItemStack)`
- `ArmoredMountInventory`: `getArmor()` / `setArmor(ItemStack)`
- `ArmoredSaddledMountInventory` extends both
- `AbstractHorseInventory` now extends `SaddledMountInventory`, and `ArmoredHorseInventory`
  extends `ArmoredSaddledMountInventory`, so one code path can handle horses and nautiluses.

Other additions: `PotionEffectType.BREATH_OF_THE_NAUTILUS`,
`EntityPotionEffectEvent.Cause.NAUTILUS`, `Statistic.NAUTILUS_ONE_CM`, nautilus armor items in
five materials (copper, iron, gold, diamond, netherite) plus `NETHERITE_HORSE_ARMOR`, and the tags `ENTITY_TYPES_CAN_WEAR_NAUTILUS_ARMOR`,
`ITEMS_NAUTILUS_FOOD`, `ITEMS_NAUTILUS_TAMING_ITEMS` and others.

## How to use
```java
@EventHandler
public void onInteract(PlayerInteractEntityEvent event) {
    if (event.getRightClicked() instanceof InventoryHolder holder
        && holder.getInventory() instanceof ArmoredMountInventory mount) {
        ItemStack armor = mount.getArmor();
        event.getPlayer().sendMessage(Component.text("Armor: "
            + (armor == null ? "none" : armor.getType().name())));
    }
}
```
