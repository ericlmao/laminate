---
title: "Smaller API changes in 1.20"
summary: "Archaeology and sniffer block data, enchanting table hints, new damage causes, block change batching on Player and the API reshuffles that came with the Trails & Tales update."
version: "1.20"
date: 2023-06-09
type: changed
breaking: true
roundup: true
areas: [blocks, items, entities, players, events, misc]
classes:
  - org.bukkit.block.BrushableBlock
  - org.bukkit.block.data.Brushable
  - org.bukkit.block.data.Hatchable
  - org.bukkit.block.data.type.TurtleEgg
  - org.bukkit.block.data.type.PitcherCrop
  - org.bukkit.block.CalibratedSculkSensor
  - org.bukkit.block.DecoratedPot
  - org.bukkit.event.enchantment.EnchantItemEvent
  - org.bukkit.event.entity.EntityDamageEvent.DamageCause
  - org.bukkit.entity.Player
  - org.bukkit.inventory.SmithingRecipe
---

Every Paper API commit of 1.20 has its own entry (see the release overview). This page lists the
remaining API differences between the last 1.19.4 and the first 1.20 API jar. They came with the
Minecraft 1.20 update and the matching Bukkit update, which are not part of the build data.

## Blocks
- `org.bukkit.block.BrushableBlock` (new tile state for suspicious sand and suspicious gravel):
  `getItem()`/`setItem(ItemStack)`, plus `Lootable`. It replaces `org.bukkit.block.SuspiciousSand`,
  whose `getItem`/`setItem` were removed; the interface is deprecated.
- `org.bukkit.block.data.Brushable`: `getDusted()`, `setDusted(int)`, `getMaximumDusted()`.
- `org.bukkit.block.data.type.SuspiciousSand` was removed (breaking); use `Brushable`.
- `org.bukkit.block.data.Hatchable`: `getHatch()`, `setHatch(int)`, `getMaximumHatch()`. `TurtleEgg`
  now extends `Hatchable` and inherits these methods from it.
- `org.bukkit.block.data.type.PitcherCrop` (ageable, two-block-tall crop) and
  `CalibratedSculkSensor` (block state and block data) are new.
- `DecoratedPot#addShard(Material)` and `setShards(List)` were removed; only `getShards()` is left
  in 1.20 (sherd setters came back in 1.20.1).

## Enchanting and damage
- `EnchantItemEvent#getEnchantmentHint()` and `getLevelHint()`: the enchantment and level shown in
  the table tooltip for the chosen option.
- `EntityDamageEvent.DamageCause.KILL` (the `/kill` command) and `WORLD_BORDER`.

## Players
- `Player#sendBlockChanges(Collection<BlockState>)` sends many fake block changes in one call; the
  overload with an extra `boolean` parameter and `sendMultiBlockChange(Map, boolean)` are
  deprecated.
- `Player.Spigot#getCollidesWithEntities()`/`setCollidesWithEntities(boolean)` were removed
  (breaking for plugins that still called them).

## Recipes
- `SmithingRecipe` constructors are deprecated: the plain smithing recipe no longer exists in 1.20.
  Use `SmithingTransformRecipe` or `SmithingTrimRecipe`, which gained constructors with Paper's
  `boolean copyNbt` flag.

## Constants
- New `Material`s for pottery sherds (`POTTERY_SHARD_*` constants were removed and replaced by
  `*_POTTERY_SHERD`), the new armor trim templates, `SUSPICIOUS_GRAVEL`, `SNIFFER_EGG`,
  `PITCHER_PLANT`/`PITCHER_POD`/`PITCHER_CROP`, `CALIBRATED_SCULK_SENSOR` and `MUSIC_DISC_RELIC`.
- New `TrimPattern`s `HOST`, `RAISER`, `SHAPER`, `SILENCE`, `WAYFINDER`; new archaeology
  `LootTables`; `Structure.TRAIL_RUINS`; `GameEvent.RESONATE_1`..`RESONATE_15`; new block and item
  `Tag`s (`REPLACEABLE` replaces `REPLACEABLE_PLANTS`, `ITEMS_DECORATED_POT_SHERDS` replaces
  `ITEMS_DECORATED_POT_SHARDS`).
- `Particle.CHERRY_LEAVES` replaces the three `*_CHERRY_LEAVES` particles; `EGG_CRACK` is new.
