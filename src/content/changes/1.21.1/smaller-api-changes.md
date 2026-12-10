---
title: "Smaller API changes in 1.21.1"
summary: "Lectern book insert event, void damage and explosion source options per world, sign editor UUID, cracked decorated pots, brewing recipe time, entity effect cleanup, ARGB particle colours, lodestone reset, and a batch of deprecations."
version: "1.21.1"
build: 2
date: 2024-08-10
type: added
breaking: false
roundup: true
areas: [events, world, blocks, entities, items, inventory, particles, recipes, registry, plugins, misc]
classes:
  - io.papermc.paper.event.player.PlayerInsertLecternBookEvent
  - org.bukkit.World
  - org.bukkit.block.Sign
  - org.bukkit.block.data.type.DecoratedPot
  - org.bukkit.block.data.type.Bed
  - org.bukkit.block.BrewingStand
  - org.bukkit.event.block.BrewingStartEvent
  - io.papermc.paper.block.TileStateInventoryHolder
  - org.bukkit.EntityEffect
  - org.bukkit.entity.Player
  - org.bukkit.entity.Entity
  - org.bukkit.projectiles.ProjectileSource
  - com.destroystokyo.paper.ParticleBuilder
  - org.bukkit.inventory.meta.CompassMeta
  - org.bukkit.inventory.meta.ItemMeta
  - org.bukkit.inventory.RecipeChoice$MaterialChoice
  - org.bukkit.inventory.InventoryView
  - org.bukkit.Bukkit
  - org.bukkit.Art
  - org.bukkit.Sound
  - org.bukkit.block.Block
  - org.bukkit.event.player.PlayerCommandPreprocessEvent
  - org.bukkit.event.server.TabCompleteEvent
  - com.destroystokyo.paper.event.profile.ProfileWhitelistVerifyEvent
  - io.papermc.paper.event.block.BlockLockCheckEvent
  - org.bukkit.plugin.messaging.ChannelNameTooLongException
prs: [11218, 11238, 11182, 11254, 11230, 10637, 11199, 11291, 11325, 11309, 11308, 11302, 11371, 11365, 11420, 11300, 11427, 11424, 10895, 11439, 11444, 11406, 11180, 7305, 11436, 11456]
commits: ["306d0dfdf0", "1cecc24cad", "dd941cc40a", "f97aff74b6", "7c9240f4a6", "9ab644ed29", "4829fbf6bd", "64c9ee6584", "dae906ba45", "a8cb8e6745", "956b3d1c4e", "e2da65c689", "374d9c85ba", "dd8c70a851", "a8e6a93aec", "971a7a5511", "593faf4fc3", "1ed64f8270", "78feecb12f", "2f50b87277", "540deb7ef7", "9c76642f99", "e17eb6be0c", "7b03141498", "355b1cbaf6", "e3c8a8eef1", "b410fe8697", "709f0f2919", "d348cb88a9"]
---

## Events
- `io.papermc.paper.event.player.PlayerInsertLecternBookEvent` (cancellable): a player puts a
  book on a lectern. `getBlock()`, `getLectern()`, `getBook()` and `setBook(ItemStack)` to change
  the inserted book. PR 7305.
- `TabCompleteEvent` always has a mutable completion list, even if the caller passed an
  immutable one. PR 11302.
- `PlayerCommandPreprocessEvent#setPlayer(Player)` is deprecated for removal (it only worked for
  sign commands; use `Player#performCommand(String)`), and `getRecipients()` is deprecated for
  removal (it is simply the online players; changes have no effect). PR 11424.
- `ProfileWhitelistVerifyEvent` now passes its Adventure `kickMessage()` to the login kick
  correctly instead of converting through legacy text. PR 11456.
- `BlockLockCheckEvent` no longer takes a `LockableTileState` in its constructor;
  `getBlockState()` reads it from the block. PR 11199.
- Upstream added `BlockDispenseLootEvent` (vault and trial spawner loot) and
  `VaultDisplayItemEvent`.

## World
- Per-world void damage: `World#isVoidDamageEnabled()`/`setVoidDamageEnabled(boolean)`,
  `getVoidDamageAmount()`/`setVoidDamageAmount(float)` and
  `getVoidDamageMinBuildHeightOffset()`/`setVoidDamageMinBuildHeightOffset(double)`. PR 11436.
- `World#createExplosion(Entity source, Location, float power, boolean setFire, boolean breakBlocks,
  boolean excludeSourceFromDamage)`: pass `false` to let the explosion also damage its source.
  The old five-argument method now delegates with `true`. PR 11180.
- `Bukkit.getWorld(Key)` / `Server#getWorld(Key)` look up worlds by Adventure `Key`; the
  `NamespacedKey` overload is now a default method delegating to it. PR 11199.

## Blocks
- `Sign#getAllowedEditorUniqueId()` / `setAllowedEditorUniqueId(UUID)`: which player may edit the
  sign. PR 10637.
- `DecoratedPot` block data `isCracked()` / `setCracked(boolean)`. PR 11365.
- `BrewingStand#getRecipeBrewTime()` / `setRecipeBrewTime(int)` (experimental) and on
  `BrewingStandView`; `BrewingStartEvent` gained `getRecipeBrewTime()`/`setRecipeBrewTime(int)` and
  `getBrewingTime()`/`setBrewingTime(int)`, deprecating `getTotalBrewTime()`/`setTotalBrewTime(int)`
  for removal. PR 11406.
- New `io.papermc.paper.block.TileStateInventoryHolder` groups `getInventory()` and
  `getSnapshotInventory()` for container block states (`Container`, `Lectern`,
  `ChiseledBookshelf`, ...). PR 11420.
- `Block#isValidTool(ItemStack)` is deprecated for removal: it recomputed drops from the loot
  table and could return different results on each call. PR 11439.
- `BlockType#isInteractable()` is deprecated, mirroring the existing `Material` deprecation.
  PR 11427.

## Entities
- `EntityEffect` cleanup: `TAMING_FAILED` and `TAMING_SUCCEEDED` replace `WOLF_SMOKE` and
  `WOLF_HEARTS` (deprecated); hurt effects such as `HURT_DROWN` and `THORNS_HURT` are deprecated for
  removal in favour of `LivingEntity#playHurtAnimation(float)` or the new
  `Entity#broadcastHurtAnimation(Collection<Player>)`; `Player#sendEntityEffect(EntityEffect, Entity)`
  plays an effect for one player only; `ARMADILLO_PEEK` and `BODY_BREAK` were added. PR 11444.
- `launchProjectile` javadoc now states that only projectiles the source can fire in vanilla are
  guaranteed to work. PR 11300.
- Upstream added `HumanEntity#startRiptideAttack(int, float, ItemStack)` and
  `LivingEntity#setRiptiding(boolean)`.
- `BlockProjectileSource#launchProjectile` again rejects tridents, ender pearls and breeze wind
  charges, which have no sensible dispenser behaviour (build 128).

## Items and inventory
- `CompassMeta#isLodestoneCompass()` and `clearLodestone()` turn a lodestone compass back into a
  normal one. PR 11308.
- `ItemMeta` CanPlaceOn/CanDestroy methods and `com.destroystokyo.paper.Namespaced` were restored
  as deprecated-for-removal shims; the javadoc warns that using them may lose place/destroy
  predicate data. PR 11238.
- `RecipeChoice.MaterialChoice` rejects materials that are not items. PR 11325.
- `InventoryView#setTitle(String)` and `getOriginalTitle()` are deprecated: changing a menu
  title is not supported and has broken behaviour. PR 11309.
- `ItemStack` tooltip context: `TooltipContext.create(...)` passed its flags in the wrong order;
  fixed. PR 11254.
- Upstream added `FireworkMeta#hasPower()`, the `Skull`/`WallSkull` block data powered state, and
  `getTopInventory()` overrides on the typed views.

## Particles
- `ParticleBuilder#color(int)` now accepts ARGB (an alpha of 0 is treated as opaque RGB) and
  `color(int a, int r, int g, int b)` was added; colour checks now use the particle's data type
  instead of only allowing `DUST`. PR 10895.

## Registries and deprecations
- `Art#getKey()` and `Sound#getKey()` are deprecated because data-driven values can exist without
  a key; use `Registry#getKey(Keyed)`. PR 11230.
- All `OldEnum` methods (`valueOf`, `values`, `name`, `ordinal`, `compareTo`) on the
  [former enums](/laminate/changes/1.21/registry-types-no-longer-enums/) are deprecated for
  removal, scheduled for 1.22. PR 11371.
- Generated key classes were regenerated for 1.21.1, tag key output cleaned up (PR 11218) and
  `Registry#getOrThrow(NamespacedKey)` added upstream.

## Misc
- `ChannelNameTooLongException(int, String)` replaces the `String` constructor, and plugin
  messaging errors show a shortened channel name.
- Javadoc fixes for `Effect` (PR 11182) and `HeightMap.MOTION_BLOCKING_NO_LEAVES` (PR 11291).
