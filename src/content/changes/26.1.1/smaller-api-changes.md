---
title: "Smaller API changes in 26.1.1"
summary: "Copper trumpet note block instruments, equippable shearing settings, default-method cleanups and a handful of renames and deprecations that came with the 26.1 update."
version: "26.1.1"
date: 2026-04-03
type: changed
breaking: true
roundup: true
areas: [blocks, items, entities, events, world, recipes, plugins, data-components, particles, sound]
classes:
  - org.bukkit.Instrument
  - org.bukkit.block.Block
  - org.bukkit.entity.Zombie
  - org.bukkit.event.block.BlockPlaceEvent
  - org.bukkit.event.block.BlockMultiPlaceEvent
  - org.bukkit.inventory.meta.components.EquippableComponent
  - org.bukkit.inventory.StonecuttingRecipe
  - org.bukkit.World
  - org.bukkit.entity.Player
  - org.bukkit.entity.Villager
  - org.bukkit.plugin.java.LibraryLoader
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - io.papermc.paper.datacomponent.DataComponentTypes
  - io.papermc.paper.registry.keys.tags.PotionTypeTagKeys
  - org.bukkit.event.entity.EntityTransformEvent
  - io.papermc.paper.event.player.PlayerSwapWithEquipmentSlotEvent
prs: []
commits: ["28f8027abb", "1fae14c26a"]
---

Changes from the 26.1 update commit (`28f8027abb`) that do not need their own page. Larger 26.1
changes are linked from the [26.1.1 release overview](/laminate/releases/26.1.1/).

## Blocks and note blocks

- `Instrument` gained `TRUMPET`, `TRUMPET_EXPOSED`, `TRUMPET_WEATHERED` and `TRUMPET_OXIDIZED`
  (note block on copper blocks), with sounds `Sound.BLOCK_NOTE_BLOCK_TRUMPET*`.
- `Instrument#getType()` and `Instrument.getByType(byte)` are deprecated since 26.1 and are no longer
  internal. `getType()` now returns the enum ordinal; `getByType` looks the instrument up by ordinal.
  The fixed byte IDs from before are gone, so values for the head instruments (`ZOMBIE` and later)
  shifted by four after the trumpets were inserted. Use the enum constant itself instead of the byte.
- `Block#getBlockPower()` is now a default method equal to `getBlockPower(BlockFace.SELF)`.
- `BlockPlaceEvent`: the protected field `replacedBlockState` was renamed to `replacedState`.
  Subclasses that read the field directly must be updated; `getBlockReplacedState()` is unchanged.
  `BlockMultiPlaceEvent` renamed its private field the same way.
- New blocks and items: `GOLDEN_DANDELION`, `POTTED_GOLDEN_DANDELION` (in `Material`, `BlockType`,
  `ItemType` and the key classes).

## Items and components

- `EquippableComponent` gained `canBeSheared()` / `setCanBeSheared(boolean)` and
  `getShearingSound()` / `setShearingSound(Sound)`: whether the equipped item can be removed from a
  mob with shears, and the sound to play.
- `DataComponentTypes.DYE` (`DataComponentType.Valued<DyeColor>`) and the component type key
  `ADDITIONAL_TRADE_COST` were added.
- `ItemMeta#getAsComponentString()` javadoc now notes that transient components are not included.
- New tag key class `PotionTypeTagKeys`.

## Entities

- `Zombie#supportsBreakingDoors()` (deprecated for removal) is now a default method that always
  returns `true`.
- `VanillaGoal.FOLLOW_BOAT` was removed and `VanillaGoal.FOLLOW_PLAYER_RIDDEN_ENTITY` added,
  following the vanilla goal rename. Code referencing `FOLLOW_BOAT` no longer compiles.
- `Villager#increaseLevel(int)`: the javadoc now says it returns whether the level was increased
  and only throws if the amount is not positive (no longer "if current level plus amount is outside
  1 to 5").
- Parameter renames with no behaviour change: `Zombie#setBaby(boolean baby)`,
  `PiglinAbstract#setBaby(boolean baby)`, `Zoglin#setBaby(boolean baby)`,
  `DragonBattle#initiateRespawn(Collection<EnderCrystal> crystals)`,
  `EntityTransformEvent(Entity, List<Entity> transformedEntities, TransformReason)`.

## World and time

- `World#getTime()`, `World#getFullTime()` and `Player#getPlayerTime()` return `0` if the world
  has no world clock (Minecraft 26.1 moved time to world clocks; the nether and end have none).
- `World#setFullTime(long)` was deprecated in 26.1.1 ("all overworlds share the same world clock by
  default now") and throws `IllegalArgumentException` for worlds without a clock. The deprecation was
  removed again in 26.1.2 when per-world time returned, see
  [Per-world time is back](/laminate/changes/26.1.2/per-world-time-and-clock-skip-event/).
- `Player#setPlayerTime(long time, boolean tickTime)`: the second parameter was renamed from
  `relative`; it means "the player time keeps ticking relative to world time".
- `WorldGameRuleChangeEvent` javadoc: also fired when the rule is changed from the world options
  menu.
- `StructureManager` javadoc: generated structures are saved under
  `world/generated/{NAMESPACE}/structure/{KEY}.nbt` (singular `structure`).

## Recipes

- `StonecuttingRecipe#getGroup()` / `setGroup(String)` are deprecated since 26.1: stonecutter
  recipes no longer use groups. `getGroup()` always returns `""` and `setGroup` does nothing.
- `ShapedRecipe#setIngredient(char, Material, int)` and
  `ShapelessRecipe#addIngredient(int, Material, int)` now delegate to the overloads without raw data;
  the old `-1` wildcard handling was removed (the raw data value was already ignored).

## Plugins

- `LibraryLoader.REMAPPER` (a public static hook used for remapping plugin libraries) was removed;
  `LIBRARY_LOADER_FACTORY` remains as the bytecode rewriting hook. Only relevant to code that
  replaced Paper's library loading internals.
- The API's own dependencies were bumped: Guava 33.5.0, Gson 2.13.2, fastutil 8.5.18,
  Log4j API 2.25.2, SLF4J 2.0.17.

## Missing from 26.1.1 builds

- `PlayerSwapWithEquipmentSlotEvent`, added in late 1.21.11 builds (build 127), is not in the 26.1.1
  API jar because the 26.1.1 builds came from a development branch that predates it. It is back in
  26.1.2.
- `1fae14c26a` (build 26) rebased the server patch "Improve cancelling PreCreatureSpawnEvent with per
  player mob spawns" for 26.1. That is a server patch; the 26.1.1 API diff shows no change to
  `PreCreatureSpawnEvent`.
