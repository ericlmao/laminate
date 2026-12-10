---
title: "APIs scheduled for removal were deleted in 1.21"
summary: "Paper removed long-deprecated events and helpers (EntityTransformedEvent, PlayerInitialSpawnEvent, Paper's PlayerLocaleChangeEvent, StructureLocateEvent, HeightmapType, ItemStackRecipeChoice and more); each has a replacement that has existed for several versions."
version: "1.21"
date: 2024-06-14
type: removed
breaking: true
areas: [events, world, recipes, entities, misc]
classes:
  - com.destroystokyo.paper.event.entity.EntityTransformedEvent
  - com.destroystokyo.paper.event.player.PlayerInitialSpawnEvent
  - com.destroystokyo.paper.event.player.PlayerLocaleChangeEvent
  - com.destroystokyo.paper.HeightmapType
  - com.destroystokyo.paper.inventory.ItemStackRecipeChoice
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - io.papermc.paper.event.world.StructureLocateEvent
  - io.papermc.paper.world.structure.ConfiguredStructure
  - io.papermc.paper.event.world.StructuresLocateEvent
  - io.papermc.paper.event.player.AsyncChatDecorateEvent
  - org.bukkit.World
  - org.bukkit.generator.ChunkGenerator
commits: ["ffe310a8e1", "188cff20c7"]
---

## What changed
With the 1.21 update Paper deleted API that had been marked `@Deprecated(forRemoval = true)`.
Plugins that still use these fail to compile, and fail with `NoClassDefFoundError` or
`NoSuchMethodError` at runtime.

| Removed | Use instead |
| --- | --- |
| `com.destroystokyo.paper.event.entity.EntityTransformedEvent` | `org.bukkit.event.entity.EntityTransformEvent` |
| `com.destroystokyo.paper.event.player.PlayerInitialSpawnEvent` | `org.spigotmc.event.player.PlayerSpawnLocationEvent` |
| `com.destroystokyo.paper.event.player.PlayerLocaleChangeEvent` | `org.bukkit.event.player.PlayerLocaleChangeEvent` (`locale()` returns a `Locale`) |
| `io.papermc.paper.event.world.StructureLocateEvent` | `io.papermc.paper.event.world.StructuresLocateEvent` |
| `StructuresLocateEvent#getConfiguredStructures()`/`setConfiguredStructures(...)`, `Result#configuredStructure()` and `io.papermc.paper.world.structure.ConfiguredStructure` | `getStructures()`/`setStructures(List<Structure>)` with `org.bukkit.generator.structure.Structure` |
| `com.destroystokyo.paper.HeightmapType` and `Location#toHighestLocation(HeightmapType)` | `org.bukkit.HeightMap` and `Location#toHighestLocation(HeightMap)` |
| `com.destroystokyo.paper.inventory.ItemStackRecipeChoice` | `RecipeChoice.ExactChoice` |
| 86 deprecated `VanillaGoal` constants with old Bukkit-era names (`ARROW_ATTACK`, `DOOR_OPEN`, `AVOID_TARGET`, ...) | the remaining generated constants, named after Mojang's goal classes (for example `OPEN_DOOR`) |
| `AsyncChatDecorateEvent#isPreview()` | none (chat preview no longer exists in the client) |
| `World#doesBedWork()`, `World#doesRespawnAnchorWork()` | none in the API |
| `ChunkGenerator#createVanillaChunkData(World, int, int)`, `Bukkit.createVanillaChunkData(...)` and the `Server` method | none; use the `ChunkGenerator` `shouldGenerate*` hooks to mix in vanilla generation |

Some entries in the 1.21 API diff look like removals but are moves: `Sheep#isSheared()` moved to
the new `org.bukkit.entity.Shearable`, the `CreatureSpawner` methods moved to the new
`org.bukkit.spawner.BaseSpawner`/`Spawner` super-interfaces, and the read methods of
`PersistentDataContainer` moved to `PersistentDataContainerView`. Code using them is unaffected.

## Migration
Replace each removed type with the one in the right-hand column. Compile against the 1.20.6 API
with deprecation warnings enabled first: the removed members were flagged for removal there.
