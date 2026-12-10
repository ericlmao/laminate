---
title: "Minecraft 1.21.4 changes that break existing code: Creaking, trail particle, equippable asset id, Winter Drop"
summary: "The game update removed CreakingTransient and the CreakingHeart 'creaking' state, changed the TRAIL particle data to Particle.Trail, renamed Equippable model to assetId and retired the Winter Drop experiment."
version: "1.21.4"
build: 1
date: 2024-12-03
type: changed
breaking: true
areas: [entities, blocks, particles, data-components, misc]
classes:
  - org.bukkit.entity.CreakingTransient
  - org.bukkit.entity.Creaking
  - org.bukkit.block.data.type.CreakingHeart
  - org.bukkit.Particle
  - io.papermc.paper.datacomponent.item.Equippable
  - org.bukkit.entity.minecart.ExplosiveMinecart
  - org.bukkit.FeatureFlag
  - org.bukkit.MinecraftExperimental
commits: ["c0a3d51ab3", "3b35456b3f"]
---

## What changed
Minecraft 1.21.4 ("The Garden Awakens" drop) moved the former Winter Drop experiment content into
the base game and reworked parts of it. The API followed in the update to 1.21.4, which shipped in build 1. These
changes can stop existing code from compiling:

| Removed or changed | Replacement |
| --- | --- |
| `org.bukkit.entity.CreakingTransient` and `EntityType.CREAKING_TRANSIENT` | Gone. There is one `Creaking` entity; creakings spawned by a heart are plain `Creaking`s. |
| `CreakingHeart` block data: `getCreaking()`, `setCreaking(Creaking)` and enum `CreakingHeart.Creaking` (`DISABLED`, `DORMANT`, `ACTIVE`) | `isActive()`/`setActive(boolean)` and `isNatural()`/`setNatural(boolean)`, matching the block's new `active` and `natural` properties |
| `Particle.TRAIL` data class `Particle.TargetColor(Location, Color)` | `Particle.Trail(Location target, Color color, int duration)`; `TargetColor` was removed |
| Data component `Equippable#model()` and `Equippable.Builder#model(Key)` | `Equippable#assetId()` and `Equippable.Builder#assetId(Key)` |
| `MinecraftExperimental.Requires.WINTER_DROP` | Removed |
| `FeatureFlag.WINTER_DROP` | Kept but deprecated: "not available since 1.21.4" |

Additions from the same update:
- `ExplosiveMinecart#getExplosionSpeedFactor()` / `setExplosionSpeedFactor(float)`: the factor by
  which the explosion grows with the minecart's speed.
- `ResinClump` block data, `Particle.PALE_OAK_LEAVES`, `TrimMaterial.RESIN`.
- Item tags `DROWNED_PREFERRED_WEAPONS`, `PIGLIN_PREFERRED_WEAPONS`, `PILLAGER_PREFERRED_WEAPONS`,
  `SKELETON_PREFERRED_WEAPONS`, `WITHER_SKELETON_DISLIKED_WEAPONS` and block tag `BEE_ATTRACTIVE`;
  the vanilla tags `flowers` (item), `tall_flowers` and `trim_templates` no longer exist, so
  `Tag.TALL_FLOWERS`, `Tag.ITEMS_TRIM_TEMPLATES` and the matching `*TagKeys` constants were
  removed.

## Before
```java
world.spawnParticle(Particle.TRAIL, origin, 10,
    new Particle.TargetColor(target, Color.RED));

if (heartData.getCreaking() == CreakingHeart.Creaking.ACTIVE) { ... }
```

## Now
```java
world.spawnParticle(Particle.TRAIL, origin, 10,
    new Particle.Trail(target, Color.RED, 40)); // trail duration

if (heartData.isActive()) { ... }
```

## How to use
```java
ItemStack helmet = ItemStack.of(Material.LEATHER_HELMET);
helmet.setData(DataComponentTypes.EQUIPPABLE, Equippable.equippable(EquipmentSlot.HEAD)
    .assetId(Key.key("myplugin", "crown"))); // was .model(...) in 1.21.3
```

## Migration
- Replace `CreakingTransient` checks with `Creaking`. To tell whether a creaking belongs to a heart,
  use `Creaking#getHome()` (added later in 1.21.4, see
  [the Creaking entry](/laminate/changes/1.21.4/creaking-control/)).
- Rename `model(...)` to `assetId(...)` on `Equippable`.
- Pass a duration to `Particle.Trail`.
