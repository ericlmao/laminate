---
title: "Smaller API changes in 1.21.3"
summary: "Async chunk callbacks on the main thread and area loading, Folia-style region checks, TypedKey as a Key, tag support for more registries, particle visibility client option, velocity-only teleport flags, no-op Timings, potion custom-name fix, and new 1.21.2 player, block and recipe API."
version: "1.21.3"
build: 6
date: 2024-11-01
type: added
breaking: false
roundup: true
areas: [world, scheduler, registry, players, entities, items, recipes, blocks, events, misc]
classes:
  - org.bukkit.World
  - org.bukkit.Server
  - io.papermc.paper.registry.TypedKey
  - org.bukkit.Registry
  - com.destroystokyo.paper.ClientOption
  - io.papermc.paper.entity.TeleportFlag$Relative
  - org.bukkit.event.entity.EntityDamageEvent$DamageModifier
  - org.bukkit.inventory.meta.PotionMeta
  - org.bukkit.map.MapPalette
  - org.bukkit.inventory.TransmuteRecipe
  - org.bukkit.entity.Player
  - org.bukkit.entity.Minecart
  - org.bukkit.block.Lockable
  - org.bukkit.MusicInstrument
prs: [11560, 11565, 11557, 11000, 11599, 11641, 11607, 11661, 11573, 11683, 11532]
commits: ["16d7d73bd5", "e47f79acd9", "59b79c8bbb", "52fb26524e", "8c5b837e05", "fdef6d392b", "d0dcd7d251", "55475f05d5", "f2412609a1", "860d948731", "cf956ac8d2", "4190ee7439", "f4741f22e8", "5f6a79668c", "47f2071350", "5a60ffb8b1", "ad9c58e103", "13308806ac", "02bca1e655", "d348cb88a9"]
---

## World and scheduling
- Async chunk loading was reworked (build 39): the callback variants of `World#getChunkAtAsync`
  (`Consumer<? super Chunk>` and `ChunkLoadCallback`) now always run the callback on the main
  thread, one tick sooner than before; the `CompletableFuture` variant is unchanged. New
  `World#getChunkAtAsync(int x, int z, boolean gen, boolean urgent, Consumer<? super Chunk>)` and
  `getChunksAtAsync(int minX, int minZ, int maxX, int maxZ, boolean urgent, Runnable)` load a whole
  area. The loads no longer add a temporary chunk ticket.
- `Server#isGlobalTickThread()` and `Server#isOwnedByCurrentRegion(World, minChunkX, minChunkZ,
  maxChunkX, maxChunkZ)` (also on `Bukkit`) so Folia-aware code works the same on Paper.
- `Server#getPauseWhenEmptyTime()` / `setPauseWhenEmptyTime(int)`; see
  [server pausing](/laminate/changes/1.21.3/server-pause-when-empty/).
- `GameRule.MINECART_MAX_SPEED` and `GameRule.DISABLE_PLAYER_MOVEMENT_CHECK`, `TreeType.PALE_OAK`
  and `PALE_OAK_CREAKING` (upstream).

## Registries
- `TypedKey<T>` now extends Adventure's `Key` instead of `Keyed`, so a typed key can be passed
  wherever a `Key` is expected (PR 11641).
- `Registry.ENTITY_TYPE`, `PARTICLE_TYPE` and other formerly simple registries are now
  server-backed, so `getTag(TagKey)` works on them (PR 11607). Generated `*TagKeys` classes exist
  for every registry with tags, such as `BlockTypeTagKeys`, `BiomeTagKeys` and
  `DamageTypeTagKeys` (PR 11661), and new key classes `AttributeKeys`, `FluidKeys`,
  `SoundEventKeys` and `PaintingVariantKeys`.
- `key()` overrides that only duplicate `getKey()` are deprecated for removal on several types
  (for example `Sound#key()`), and `MusicInstrument#translationKey()` is deprecated for removal
  (PR 11557).
- `org.bukkit.tag.DamageTypeTags` gives `Tag<DamageType>` constants (upstream).

## Players
- `ClientOption.PARTICLE_VISIBILITY` (`ParticleVisibility.ALL`, `DECREASED`, `MINIMAL`) and
  `PlayerClientOptionsChangeEvent#getParticleVisibility()` / `hasParticleVisibilityChanged()`
  (PR 11573). `ClientOption.ChatVisibility.UNKNOWN` is deprecated for removal (PR 11683).
- `Player#getPlayerListOrder()` / `setPlayerListOrder(int)` sort the tab list, and
  `Player#getEnderPearls()` returns the player's thrown pearls (upstream).
- Paper's `TeleportFlag.Relative` now only exposes velocity flags: `VELOCITY_X`, `VELOCITY_Y`,
  `VELOCITY_Z`, `VELOCITY_ROTATION`. The old `X`, `Y`, `Z`, `YAW`, `PITCH` are deprecated for
  removal aliases of them, because the API teleport target is always absolute and only the
  velocity part was ever applied (PR 11532).

## Entities and damage
- `EntityDamageEvent.DamageModifier.INVULNERABILITY_REDUCTION`: when an entity that is still
  invulnerable from a recent hit takes a larger hit, vanilla applies only the difference; the
  event now reports that reduction as its own modifier instead of mishandling it (PR 11599).
- `Minecart` implements `Frictional` (`getFrictionState()`/`setFrictionState(TriState)`).
- `BlockProjectileSource#launchProjectile` again rejects tridents, ender pearls and breeze wind
  charges, which have no sensible dispenser behaviour.
- New `Creaking`, `CreakingTransient`, `Salmon.Variant` (`getVariant()`/`setVariant(...)`), and
  `EntityEffect.SHAKE`; `Zombie#supportsBreakingDoors()` is deprecated for removal (upstream).

## Items, recipes and blocks
- `PotionMeta#getCustomPotionName()` / `setCustomPotionName(String)` / `hasCustomPotionName()`
  replace `getCustomName()`/`setCustomName()`/`hasCustomName()` (deprecated for removal), which
  clashed with the item's custom name (build 82).
- `TransmuteRecipe(NamespacedKey, Material result, RecipeChoice input, RecipeChoice material)`
  for 1.21.2 transmute crafting recipes (upstream); Paper validates its choices like other recipes.
- `Lockable#setLockItem(ItemStack)`; the string-based `getLock()`/`setLock(String)` are deprecated
  because "locks are not necessarily pure strings" anymore (upstream).
- `Vault` block data: `getVaultState()`/`setVaultState(...)` replace the misnamed
  `getTrialSpawnerState()`/`setTrialSpawnerState(...)` (upstream).
- `Advancement#getRequirements()` with `AdvancementRequirements` (upstream).
- Custom map rendering is faster: `MapPalette` colour matching uses integer math (PR 11000).

## Timings
- The Timings implementation was removed in the 1.21.3 update. The API still exists but is
  a no-op: enabling it logs that "the timings profiler is in no-op mode and will be fully removed
  in a later update". `SimplePluginManager#useTimings(boolean)` is deprecated for removal and
  `UnsafeValues#reportTimings()` / `getTimingsServerName()` were removed.

## Build and javadoc
- Test setup changes (mockito agent, PR 11560), `UseCooldownComponent` javadoc (PR 11565),
  annotation fixes and typo fixes.
