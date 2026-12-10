---
title: "Smaller API changes in 26.4"
summary: "Command permission predicates, tooltip line splitting, new goal keys, nullability fixes on inventory views and item components, deprecated Bukkit spawn getters, and updated library dependencies."
version: "26.4"
build: 29
date: 2026-12-06
type: changed
breaking: false
roundup: true
areas: [commands, data-components, entities, inventory, items, misc, plugins]
classes:
  - io.papermc.paper.command.brigadier.Commands
  - io.papermc.paper.datacomponent.item.TooltipDisplay
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - com.destroystokyo.paper.event.brigadier.AsyncPlayerSendCommandsEvent
  - org.bukkit.inventory.meta.components.EquippableComponent
  - org.bukkit.inventory.meta.components.JukeboxPlayableComponent
  - org.bukkit.inventory.meta.components.ToolComponent
  - org.bukkit.inventory.meta.components.UseCooldownComponent
  - org.bukkit.inventory.view.AnvilView
  - org.bukkit.inventory.view.BeaconView
  - org.bukkit.inventory.view.EnchantmentView
  - org.bukkit.Bukkit
  - com.destroystokyo.paper.MaterialTags
commits: ["e53c6697fd", "7a49f39879", "c61da71f56", "36537b943c", "6f39b5ad84"]
---

## Commands
- `Commands.hasPermission(String permission)` returns a `Predicate<CommandSourceStack>` backed
  by a Bukkit permission check, for use as a Brigadier `requires(...)` requirement:
  `Commands.literal("heal").requires(Commands.hasPermission("myplugin.heal"))`.
- `com.destroystokyo.paper.event.brigadier.AsyncPlayerSendCommandsEvent<S>` no longer bounds its
  type parameter to `CommandSourceStack`.

## Data components
- `TooltipDisplay#splitLines()` and `TooltipDisplay.Builder#splitLines(boolean)` expose a new
  boolean of the `tooltip_display` component.
- `DataComponentTypeKeys.DISPENSE_BEHAVIOR` is a new vanilla component key (there is no
  `DataComponentTypes` constant for it yet).

## Entities
- `VanillaGoal.RANGED_ZOMBIE_RANGED_ATTACK` (`GoalKey<RangedEntity>`) and
  `VanillaGoal.ZOMBIE_RANGED_ZOMBIE_MELEE_ATTACK` (`GoalKey<Zombie>`) are new vanilla goal keys.
- `SulfurCube.Archetype.COLD` and `SulfurCubeArchetypeKeys.COLD`.

## Inventory and item meta (nullability only)
The `org.bukkit.inventory.view` and `org.bukkit.inventory.meta.components` packages are now
`@NullMarked`, and getters that can return `null` are annotated. Behaviour is unchanged, but
Kotlin callers and null-checking tools now see these as nullable:
`AnvilView#getRenameText()`, `BeaconView#getPrimaryEffect()`/`getSecondaryEffect()`,
`EnchantmentView#getOffers()` elements, `EquippableComponent#getEquipSound()`/`getModel()`/
`getCameraOverlay()`/`getAllowedEntities()`, `JukeboxPlayableComponent#getSong()`,
`ToolComponent.ToolRule#getSpeed()`/`isCorrectForDrops()`,
`UseCooldownComponent#getCooldownGroup()`. `BrewingStandView#getRecipeBrewTime()` and
`setRecipeBrewTime(int)` are annotated `@Positive`.

## Deprecations
- `Bukkit.getSpawnLimit(SpawnCategory)` and `Bukkit.getTicksPerSpawns(SpawnCategory)` are
  deprecated for removal, matching the `Server` methods (see
  [spigot.yml and bukkit.yml were merged](/laminate/changes/26.4/spigot-bukkit-config-merge/)).
- `RegistrySet.valueSet(...)` is deprecated for removal since 26.4 (the first build said 26.3).

## Blocks
- `Material.ICE_CRYSTAL` and `BlockType.ICE_CRYSTAL` use the new `IceCrystal` block data (first
  builds used plain `Directional`), and `ICICLE` uses `Icicle` (first builds used `Speleothem`).
- `MaterialTags.MUSIC_DISCS` and `SPAWN_EGGS` grew to 23 and 89 entries.

## Libraries exposed to plugins
`paper-api` passes these dependencies on to plugins at compile time, and they were updated:
Guava 33.6.0 → 33.8.0, Gson 2.14.0 → 2.15.0, fastutil 8.5.18 → 8.5.19, SLF4J API 2.0.17 → 2.0.20.
