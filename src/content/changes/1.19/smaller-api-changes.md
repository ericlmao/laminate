---
title: "Smaller API changes in Paper 1.19"
summary: "Fishing hook getter, ZombieVillager conversion without the cure effect, an ARMOR material tag, Biome translation keys, potion entity deprecations and plugin update-folder fixes."
version: "1.19"
build: 7
date: 2022-06-12
type: added
breaking: false
roundup: true
areas: [entities, players, items, world, advancements, plugins, misc]
classes:
  - org.bukkit.entity.HumanEntity
  - org.bukkit.entity.ZombieVillager
  - com.destroystokyo.paper.MaterialTags
  - org.bukkit.block.Biome
  - org.bukkit.advancement.AdvancementDisplayType
  - org.bukkit.entity.SplashPotion
  - org.bukkit.entity.LingeringPotion
  - io.papermc.paper.annotation.DoNotUse
  - org.bukkit.plugin.SimplePluginManager
  - org.bukkit.entity.Player
prs: [7988, 8111, 7987, 8161, 7876, 7758, 8051, 7960, 8039, 8046, 8162]
commits: ["ed79fc947a", "95ac8745f0", "805423c90e", "a76a1ab862", "d1b1c6ffd9", "37afe987d9", "1bd678c494", "fdd910e0cf", "44b6869fd2", "e52499e41d", "04d080ed82", "10f09b938a", "b77fe3a42b", "7688112546"]
---

## Entities and players

- **`HumanEntity#getFishHook()`** (`ed79fc947a`, #7988): returns the player's `FishHook` while they
  are fishing, or `null`.
- **`ZombieVillager#setConversionTime(int time, boolean broadcastEntityEvent)`** (`95ac8745f0`,
  #8111): like `setConversionTime(int)`, but with `broadcastEntityEvent = false` no
  `EntityEffect.ZOMBIE_TRANSFORM` entity event is sent, so the cure sound
  (`ENTITY_ZOMBIE_VILLAGER_CURE`) does not play. A value below 0 stops the conversion.

## Items and tags

- **`MaterialTags.ARMOR`** (`805423c90e`, #7987): one `MaterialSetTag` for every helmet, chestplate,
  leggings and boots material (25 entries in 1.19).

## World

- **`Biome` implements Adventure's `Translatable`** (`a76a1ab862`, #8161): `biome.translationKey()`
  returns `"biome.minecraft.<key>"`, so you can render a biome name with
  `Component.translatable(biome)`.

## Deprecations

- **`AdvancementDisplayType` is deprecated for removal** (`d1b1c6ffd9`, #7876): use Paper's
  `io.papermc.paper.advancement.AdvancementDisplay.Frame` instead.
- **`SplashPotion` and `LingeringPotion` are deprecated for removal** (`37afe987d9`, #7758): the
  javadoc now says they "should not be used for anything". Use `ThrownPotion` and set the potion item
  through its methods. The commit also fixes a `ClassCastException` when spawning these types.

## Plugins

- **Plugin update folder** (`fdd910e0cf`, #7960 and `44b6869fd2`): jars in the `update` folder are
  copied with `Files.copy(..., REPLACE_EXISTING)`. A failed copy is now logged at `SEVERE` with the
  exception instead of being skipped silently; the follow-up commit fixed the copy failing because the
  target jar already existed.
- **`io.papermc.paper.annotation.DoNotUse`** (`1bd678c494`, #8051): an internal
  (`@ApiStatus.Internal`) annotation for methods and constructors that must not be called. Paper's
  build now scans its own jar for calls to such members. Plugins should treat any member carrying it
  as off limits.

## Housekeeping (no API surface change)

- Javadoc: `Player#loadData()` / `saveData()` now name the `<level-name>/playerdata/<uuid>.dat` file
  (`e52499e41d`, #8039); a wrong `@return` in the Adventure patch (`04d080ed82`, #8046).
- Javadoc build: the "Use" tab was re-enabled (`10f09b938a`, #8162); javadoc.io links were disabled
  and restored again within the release (`b77fe3a42b`, `7688112546`).
