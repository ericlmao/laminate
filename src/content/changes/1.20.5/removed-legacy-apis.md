---
title: "Several legacy APIs were removed in 1.20.5"
summary: "The Spigot mount events, Paper's Namespaced/NamespacedTag and CanPlaceOn/CanDestroy ItemMeta methods, BannerMeta base colour, and a few UnsafeValues item helpers no longer exist in the 1.20.5 API."
version: "1.20.5"
date: 2024-04-23
type: removed
breaking: true
areas: [items, entities, events, misc]
classes:
  - org.spigotmc.event.entity.EntityMountEvent
  - org.spigotmc.event.entity.EntityDismountEvent
  - com.destroystokyo.paper.Namespaced
  - com.destroystokyo.paper.NamespacedTag
  - org.bukkit.inventory.meta.ItemMeta
  - org.bukkit.inventory.meta.BannerMeta
  - org.bukkit.UnsafeValues
  - org.bukkit.entity.WindCharge
commits: ["abc49bf069"]
---

## What changed
The 1.20.5 update removed these types and members. Plugins compiled against them fail to compile,
and calls from already-compiled plugins fail at runtime unless noted.

| Removed | Replacement |
| --- | --- |
| `org.spigotmc.event.entity.EntityMountEvent`, `EntityDismountEvent` | `org.bukkit.event.entity.EntityMountEvent` / `EntityDismountEvent` (same shape, already present in 1.20.4) |
| `ItemMeta#getCanDestroy()`, `setCanDestroy(Set<Material>)`, `getCanPlaceOn()`, `setCanPlaceOn(Set<Material>)` | none in 1.20.5; Paper 1.21.1 restored these methods (and `Namespaced`) only as deprecated-for-removal shims that may lose predicate data |
| `ItemMeta#getDestroyableKeys()`, `setDestroyableKeys(...)`, `getPlaceableKeys()`, `setPlaceableKeys(...)`, `hasDestroyableKeys()`, `hasPlaceableKeys()` | same as above |
| `com.destroystokyo.paper.Namespaced`, `com.destroystokyo.paper.NamespacedTag` (only used by the methods above) | `NamespacedKey` / `net.kyori.adventure.key.Key` |
| `BannerMeta#getBaseColor()`, `setBaseColor(DyeColor)` | the banner's base colour comes from its `Material` (`WHITE_BANNER`, `RED_BANNER`, ...) |
| `PotionMeta/Arrow/AreaEffectCloud#get/setBasePotionData` | see [PotionData removed](/laminate/changes/1.20.5/potion-data-removed/) |
| `ItemFlag.HIDE_POTION_EFFECTS` | `ItemFlag.HIDE_ADDITIONAL_TOOLTIP` (rewritten automatically for compiled plugins) |
| `UnsafeValues#getItemAttributes(Material, EquipmentSlot)`, `getItemRarity(Material)`, `getItemStackRarity(ItemStack)` | `Material#getDefaultAttributeModifiers(...)`; `ItemMeta#getRarity()` |
| `WindCharge#explode()` | `explode()` now lives on the new `AbstractWindCharge` super-interface, which `WindCharge` extends |
| `Tag.ENTITY_TYPES_DEFLECTS_TRIDENTS` | `Tag.ENTITY_TYPES_DEFLECTS_PROJECTILES` |

`BookMeta#getPageCount()` and `hasPages()` did not disappear: they moved to the new
`WritableBookMeta` super-interface, which `BookMeta` extends.

## Migration
Change imports of the mount events from `org.spigotmc.event.entity` to `org.bukkit.event.entity`.
Remove CanPlaceOn/CanDestroy code; the shims restored in 1.21.1 are unsupported and scheduled for
removal (from 1.21.3 the `can_place_on`/`can_break` data components are available through the
data component API).
