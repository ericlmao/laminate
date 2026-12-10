---
title: "Smaller API changes in 1.21.8"
summary: "Getters, small additions, event fields, fixes and documentation changes in Paper 1.21.8 that do not need their own page."
version: "1.21.8"
build: 1
date: 2025-07-15
type: added
breaking: true
roundup: true
areas: [blocks, entities, players, events, data-components, world, plugins, text, misc]
classes:
  - org.bukkit.block.Block
  - org.bukkit.entity.Bee
  - org.bukkit.attribute.Attribute
  - org.bukkit.World
  - com.destroystokyo.paper.profile.PlayerProfile
  - org.bukkit.event.block.BlockDispenseLootEvent
  - org.bukkit.event.player.PlayerRecipeDiscoverEvent
  - org.bukkit.event.player.PlayerExpChangeEvent
  - io.papermc.paper.datacomponent.item.Consumable
  - io.papermc.paper.dialog.Dialog
  - io.papermc.paper.threadedregions.RegionizedServerInitEvent
  - io.papermc.paper.plugin.loader.library.impl.MavenLibraryResolver
prs: [12734, 12792, 12974, 12952, 12984, 12917, 12992, 12938, 12895, 12908, 13034, 13047, 12939, 12857, 12965, 12962, 13010, 12841]
commits: ["6db4bc01a6", "782ce950b8", "0dad7f150b", "5622c9dd73", "a22447a555", "b200237c7d", "616a8795ea", "a9e7674933", "abf6b6c228", "840dd9e1f8", "ec9c83fa2b", "9d1d0ef3f3", "19156cdd3b", "b0da38c278", "1f93f56670", "a743e6b1c7", "2456ff26ed", "52d9a2216c", "6fb36e34b6"]
---

## Blocks, entities and world
- `Block#breakNaturally(ItemStack tool, boolean triggerEffect, boolean dropExperience, boolean forceEffect)`:
  `forceEffect` plays the break particles and sound even when the tool is not the correct tool for
  the block (build 6, PR 12734).
- `Bee#getTimeSinceSting()` / `setTimeSinceSting(int)`: ticks since the bee stung, which drives
  its random chance to die (build 6, PR 12792).
- `Attribute#getSentiment()` with the enum `Attribute.Sentiment` (`POSITIVE`, `NEUTRAL`,
  `NEGATIVE`), matching the colour vanilla uses for the attribute in tooltips (build 47, PR 12974).
- `World#getWorldPath()` returns a `java.nio.file.Path`; `getWorldFolder()` is now a default
  method returning `getWorldPath().toFile()` (build 34, PR 12952).
- `RegionizedServerInitEvent` (`io.papermc.paper.threadedregions`) is now part of Paper's API and
  is called once by Paper during startup (just before the delayed init tasks run), as on Folia, so
  Folia-compatible plugins can use one startup hook on both (build 53, PR 13034).

## Events
- `BlockDispenseLootEvent#getLootTable()`: the loot table the block (for example a trial chamber vault) rolled. The
  constructor gained a `LootTable` parameter (build 39, PR 12917).
- `PlayerRecipeDiscoverEvent#shouldShowNotification()` / `shouldShowNotification(boolean)`: whether
  the recipe toast is shown. The constructor now takes a `boolean showNotification` (build 46, PR 12992).
- `PlayerExpChangeEvent` receives the experience left after Mending repaired items, instead of the
  orb's full value (build 59, PR 13047).

## Items, profiles and text
- `Consumable.Builder#effects(List<ConsumeEffect>)` replaces all effects (the existing
  `addEffect`/`addEffects` only append), and the builder methods gained javadoc (build 28, PR 12938).
- `com.destroystokyo.paper.profile.PlayerProfile#clone()` returns the Paper `PlayerProfile` type
  instead of `org.bukkit.profile.PlayerProfile`, so no cast is needed (build 35, PR 12984).
- `Dialog#getKey()` and `key()` are deprecated for removal because dialogs created with
  `Dialog.create` have no key; use `Registry#getKey(Keyed)` on the dialog registry. Dialog builder
  preconditions were fixed (build 14, PR 12895).
- Adventure 4.24.0 (build 20, PR 12908). Paper implements `Audience#closeDialog()` for players and
  configuring connections.

## Plugins and documentation
- The "Maven Central used as a CDN" warning from `MavenLibraryResolver#addRepository` now
  includes the repository details (build 42, PR 12939).
- Javadoc: `HumanEntity#getPotentialBedLocation` deprecation points to
  `Player#getRespawnLocation(boolean)` (PR 12857); `TabCompleteEvent` completions may be re-sorted
  by the client (PR 12965); `Particle.TINTED_LEAVES` data has no alpha (PR 12962); typo in
  `Display` (PR 13010).
- Generated constants updated for 1.21.8 (build 1); test classpath change in the API build (PR 12841).
