---
title: "Smaller API changes in 26.1.2"
summary: "Non-null armor getters, the LargeFireball entity class fix, a LEASHED_GONE unleash reason, obsolete PotionMeta/FireworkMeta accessors on projectiles, timings removed from event dispatch, and a series of javadoc and precondition fixes."
version: "26.1.2"
date: 2026-04-11
type: changed
breaking: false
roundup: true
areas: [entities, items, inventory, events, players, world, plugins, data-components, potions, registry]
classes:
  - org.bukkit.entity.Player
  - org.bukkit.inventory.EntityEquipment
  - org.bukkit.inventory.PlayerInventory
  - org.bukkit.entity.EntityType
  - org.bukkit.Material
  - org.bukkit.inventory.ItemType
  - org.bukkit.event.entity.EntityUnleashEvent$UnleashReason
  - org.bukkit.entity.ThrownPotion
  - org.bukkit.entity.Firework
  - org.bukkit.entity.ThrowableProjectile
  - io.papermc.paper.event.player.AsyncPlayerSpawnLocationEvent
  - org.spigotmc.event.player.PlayerSpawnLocationEvent
  - com.destroystokyo.paper.MaterialTags
  - com.destroystokyo.paper.profile.PlayerProfile
  - org.bukkit.plugin.TimedRegisteredListener
  - org.bukkit.plugin.SimplePluginManager
  - org.bukkit.RegionAccessor
  - org.bukkit.potion.PotionEffect
  - io.papermc.paper.event.player.PlayerSwapWithEquipmentSlotEvent
prs: [13698, 13662, 13655, 13676, 13686, 13723, 13692, 13543, 13290, 13830, 13831, 13855, 13697, 13530, 13926, 13892, 13891, 13952, 13969]
commits: ["1241f406b1", "d61d8df477", "8987f91c92", "0a3a73c18f", "144a7c7f34", "3611a815e6", "1a8417b12b", "dcf5577aae", "90aee8e007", "f4e769a74d", "17524d0ee0", "5d62ec0ed9", "2e7bb166b1", "afea65c2d2", "b8b4a1c7cd", "76d2ac758c", "20938c7217", "ca5e948ace", "7691446a6f", "e4e17fc90d"]
---

Larger 26.1.2 changes have their own pages, linked from the
[26.1.2 release overview](/laminate/releases/26.1.2/).

## Players and inventories

- `Player#performCommand(String)` now declares `throws CommandException`, thrown when the command's
  executor fails with an unhandled exception. The javadoc gives an example (`test abc 123`, without
  the slash) and links `Server#dispatchCommand` (`1241f406b1`, #13698).
- `EntityEquipment#getHelmet()`, `getChestplate()`, `getLeggings()`, `getBoots()` and the same four
  getters on `PlayerInventory` are now `@NotNull`; an empty slot is an empty `ItemStack`
  (`d61d8df477`, #13662). Existing null checks are harmless.
- `Player#getClientViewDistance()` javadoc: defaults to 2 (not the server view distance) until the
  client sends its settings (`b8b4a1c7cd`, #13530).
- `PlayerProfile#applySkinToPlayerHeadContents` fix: a profile with properties now always copies
  id, name and properties; a profile without properties sets only the id if present, otherwise the
  name. Before, that shortcut only applied when exactly one of id and name was set; otherwise both
  were passed along with the empty property list (`dcf5577aae`, #13692).
- `PlayerSwapWithEquipmentSlotEvent` (from late 1.21.11 builds) is present again; it was missing
  from the 26.1.1 API.

## Entities

- `EntityType.FIREBALL` now reports `LargeFireball.class` as its entity class instead of the
  `Fireball` interface (`0a3a73c18f`, #13676), so `EntityType.FIREBALL.getEntityClass()` and
  `World#spawn(Location, EntityType.FIREBALL.getEntityClass())` match the real entity.
- `EntityUnleashEvent.UnleashReason.LEASHED_GONE`: the leashed entity was removed from the game. The
  same commit fixes the unleash event for boats and for elytra boosting with a leashed mob
  (`afea65c2d2`, #13697).
- `ThrownPotion#getPotionMeta()` / `setPotionMeta(PotionMeta)` are `@ApiStatus.Obsolete`; use
  `getItem()` / `setItem(ItemStack)` with the `POTION_CONTENTS` data component. `ThrownPotion` and
  `ThrowableProjectile` are now `@NullMarked` (`20938c7217`, #13892).
- `Firework#getFireworkMeta()` / `setFireworkMeta(FireworkMeta)` are `@ApiStatus.Obsolete` in favour
  of `getItem()` / `setItem(ItemStack)` with the `FIREWORKS` component; setting a new item now
  correctly overrides the firework's data. `getSpawningEntity()` got javadoc, and the old
  deprecations gained `since = "1.18.2"` (`ca5e948ace`, #13891).
- Javadoc fixes: `AreaEffectCloud#setRadiusPerTick` said "Gets" (`76d2ac758c`, #13926);
  `LivingEntity#canBreatheUnderwater` refers to drowning, not suffocation, damage (`7691446a6f`,
  #13952).

## Items, materials and tags

- `Material#getCreativeCategory()` is now `@Deprecated(since = "1.20.6", forRemoval = true)` like
  `ItemType#getCreativeCategory()`; both always return `BUILDING_BLOCKS` (or null) because items can
  be in several creative tabs (`144a7c7f34`, #13686).
- `MaterialTags.DYES` is deprecated since 26.1; use the vanilla `Tag.ITEMS_DYES` (`2e7bb166b1`,
  #13855).
- `PotionEffect#withType`, `withDuration`, `withAmplifier`, `withAmbient`, `withParticles` and
  `withIcon` got javadoc: each returns a new effect with one value replaced (`1a8417b12b`, #13723).
- Range annotations: `UseCooldown` seconds `@Positive`; `Weapon#itemDamagePerAttack`,
  `ItemDamageFunction#threshold`, `EnchantmentRegistryEntry#anvilCost`, `GameEventRegistryEntry#range`
  and `FoodComponent#getNutrition` / `setNutrition` `@NonNegative` (`f4e769a74d`, #13290). The server
  now validates these arguments.
- `NamespacedTag` no longer lowercases the key with the default locale before lowercasing with
  `Locale.ROOT` (`3611a815e6`).

## World

- Environment attributes: `RegionAccessor#getMoonPhase()` and the `World` getters `isBedWorks()`,
  `isRespawnAnchorWorks()` and `hasRaids()` note that the value may be inaccurate in custom biomes
  that override environment attributes. The deprecation notes of `isNatural()` and `isUltraWarm()`
  name the replacing environment attributes (`90aee8e007`, #13543).
- `ChunkGenerator` javadoc cleanups (`8987f91c92`, #13655).

## Events

- `AsyncPlayerSpawnLocationEvent#setSpawnLocation` and `PlayerSpawnLocationEvent#setSpawnLocation`
  throw `IllegalArgumentException` for a null location or a location without a world
  (`17524d0ee0`, #13830).
- `AsyncPlayerSpawnLocationEvent#getSpawnLocation()` now returns a clone, so changing the returned
  `Location` no longer changes the event; call `setSpawnLocation` (`5d62ec0ed9`, #13831).

## Plugins

- Event listeners are no longer wrapped in a `co.aikar.timings.TimedEventExecutor`; Timings v1 no
  longer measures event handlers. `org.bukkit.plugin.TimedRegisteredListener` is
  `@Deprecated(forRemoval = true)`, and the `Event` javadoc line about async calls not being timed
  was removed (`e4e17fc90d`, #13969). The same change was applied to 26.2.
