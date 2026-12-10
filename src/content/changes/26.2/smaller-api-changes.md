---
title: "Smaller API changes in 26.2"
summary: "Command source helpers, client brand on connections, Vex owners, renamed Effect constants, kick cause KICKED, Pathfinder reach range, picked item in pick events, new world types and attributes, and many smaller deprecations and fixes."
version: "26.2"
date: 2026-06-12
type: changed
breaking: true
roundup: true
areas: [commands, network, entities, players, events, world, items, inventory, blocks, particles, sound, plugins, recipes, misc]
classes:
  - io.papermc.paper.command.brigadier.CommandSourceStack
  - io.papermc.paper.connection.PlayerCommonConnection
  - org.bukkit.entity.Vex
  - org.bukkit.entity.Mob
  - org.bukkit.entity.Player
  - org.bukkit.entity.Entity
  - org.bukkit.entity.EntityType
  - org.bukkit.entity.Firework
  - org.bukkit.Effect
  - org.bukkit.event.player.PlayerKickEvent$Cause
  - org.bukkit.event.entity.EntityDamageEvent$DamageCause
  - org.bukkit.event.entity.PigZapEvent
  - com.destroystokyo.paper.entity.Pathfinder
  - io.papermc.paper.event.player.PlayerPickItemEvent
  - io.papermc.paper.world.damagesource.CombatTracker
  - org.bukkit.RegionAccessor
  - org.bukkit.generator.LimitedRegion
  - org.bukkit.inventory.meta.TropicalFishBucketMeta
  - com.destroystokyo.paper.MaterialTags
  - org.bukkit.Tag
  - org.bukkit.WorldType
  - org.bukkit.attribute.Attribute
  - org.bukkit.Particle
  - org.bukkit.World
  - org.bukkit.event.Event
  - org.bukkit.Bukkit
  - org.bukkit.NamespacedKey
  - org.bukkit.entity.ItemDisplay
prs: [14020, 13969, 13931, 14037, 14055, 14100, 13026, 14116, 13854, 14016, 12853, 14083, 13567, 14132, 14147, 11859, 14198, 14235, 13970]
commits: ["e00936a32e", "11427785e0", "250ea42064", "1e3ffb92e5", "9d320c511f", "f86d935a4e", "213718b009", "0ae1b4239e", "c7d6b3de23", "f6ce454471", "111d388863", "1cb58fb4e2", "a00ccce33c", "a95ae8d00f", "f538c61c2c", "c692832618", "281bd76517", "0a993450f1", "3c6ac856f8", "06a75871be", "a40947c0ac", "1cd6d5799c", "0bdc80db32", "e5fe71723e", "e5643cd4d7", "fe1b210d18", "58e1f844b1", "19d83f9dc9"]
---

Larger 26.2 changes have their own pages, linked from the
[26.2 release overview](/laminate/releases/26.2/). Commits up to build 40 were developed on a separate
branch and squashed into "Combined 26.2 dev work" (`0ae1b4239e`, #14001) on Paper's main branch;
where this page names one of those commits, its diff is only visible inside that combined commit.

## Commands and connections

- `CommandSourceStack#getPlayerOrThrow()` and `getEntityOrThrow()` return the executor or throw a
  `CommandSyntaxException` if it is not a player / entity, for use inside Brigadier command
  handlers (`f538c61c2c`, #14116).
- `PlayerCommonConnection#getClientBrandName()` exposes the client brand (`vanilla` for the vanilla
  client) during the configuration phase too; `Player#getClientBrandName()` now links to it
  (`f6ce454471`, #13931).
- `PlayerKickEvent.Cause.KICKED` replaces `KICK_COMMAND`, because kicks can also come from the server
  management protocol. `KICK_COMMAND` is now a deprecated static field equal to `KICKED`, not an
  enum constant, so `case KICK_COMMAND:` in a switch no longer compiles. Other missing kick causes
  were wired up (`250ea42064`).

## Entities and players

- `Vex#getOwner()` / `setOwner(LivingEntity)` replace `getSummoner()` / `setSummoner(Mob)` (deprecated
  for removal); a vex's owner can now be any living entity. `getLifeTicks()` and `hasLimitedLife()`
  became default methods delegating to `getLimitedLifetimeTicks()` / `hasLimitedLifetime()`
  (`e5643cd4d7`, `fe1b210d18`).
- `Mob#getDespawnInPeacefulOverride()` / `setDespawnInPeacefulOverride(TriState)` are deprecated since
  26.2: the client no longer allows changing that behaviour and does not render such mobs in
  peaceful (`58e1f844b1`).
- `Player#resetFlyingTicks()` resets the player's flying tick counter used for flight checks; only
  valid once the connection is initialised (`281bd76517`, #14016).
- `Player#unsetFixedPose()` recalculates the pose from game state and clears a pose fixed with
  `setPose(Pose, true)` (`0a993450f1`, #12853).
- `Player#playSound(net.kyori.adventure.sound.Sound, Position)` and the same on `World` play an
  Adventure sound at a position (`a00ccce33c`, #14100).
- `CombatTracker#getLastDamageTime()`: ticks since the entity was last damaged (`c692832618`, #13854).
- `EntityType#getSpawnCategory()`; throws for `UNKNOWN` (`3c6ac856f8`, #14083).
  `EntityType#getDefaultAttributes()` now checks `hasDefaultAttributes()` first and throws
  `IllegalArgumentException` otherwise; `hasDefaultAttributes()` returns `false` for `UNKNOWN`.
- `Entity#getEntitySpawnReason()` is now nullable: `null` if the entity has not been spawned yet.
- `Firework#getLife()` / `getMaxLife()` (deprecated) became default methods returning
  `getTicksFlown()` / `getTicksToDetonate()`.
- `PigZapEvent` is deprecated (use `EntityZapEvent`, which it extends); `getLightning()` is
  deprecated in favour of `getBolt()`. Since build 60 the class also carries
  `@Warning(reason = "This event has become obsolete, the more generic EntityZapEvent should be used instead.")`
  (`1cb58fb4e2`, #14055).
- `ItemDisplay` javadoc: the default transform is `NONE`, not `FIXED` (`213718b009`, #14020).
- New attributes `AIR_DRAG_MODIFIER`, `BOUNCINESS`, `FRICTION_MODIFIER`, `NAME_TAG_DISTANCE`,
  `BELOW_NAME_DISTANCE`.

## Pathfinding and events

- `Pathfinder#findPath(Location, int reachRange)` and `findPath(Entity, int reachRange)`: the path
  counts as reached within the given Manhattan distance of the target (`0` = exact). The old
  overloads are now default methods passing `0` (`a95ae8d00f`, #13026).
- `PlayerPickItemEvent#getItem()` (and thus on `PlayerPickBlockEvent` / `PlayerPickEntityEvent`): a
  copy of the item being picked. The internal constructors take the item as a new parameter
  (`a40947c0ac`, #14132).
- `EntityDamageEvent.DamageCause.CAMPFIRE` and `HOT_FLOOR` are deprecated since 26.2: vanilla reports
  `CONTACT` for those, and `CONTACT` now also covers sulfur cube contact. Two
  `EntityDamageEvent` / `EntityDamageByBlockEvent` constructors are deprecated for removal.
- `Event#getEventName()` returns `getClass().getSimpleName()` without caching it in a field
  (`0bdc80db32`, #14198).
- Event executors are no longer wrapped for Timings v1 (`c7d6b3de23`, #13969), same as in
  [26.1.2](/laminate/changes/26.1.2/smaller-api-changes/).
- Fixes from the 26.2 development branch, known here only by their commit titles because their
  diffs are folded into the combined commit: "only pre cancel InventoryClickEvent when in spectator"
  (`11427785e0`), "fix FurnaceBurnEvent" (`f86d935a4e`), "resend block entity data to clients from
  API" (`9d320c511f`) and "clean block placement from API" (`1e3ffb92e5`). The API diff shows no
  signature changes attributable to them.

## World

- `RegionAccessor` gained `getBlockState(Vector)`, `getBlockData(Vector)` and
  `setBlockData(Vector, BlockData)`; the identical default methods were removed from `LimitedRegion`,
  which inherits them. Out-of-bounds access on a `LimitedRegion` fails fast.
- `WorldType.SINGLE_BIOME_SURFACE` and `WorldType.DEBUG_ALL_BLOCK_STATES`.
- `Bukkit.setSpawnRadius(int)` is no longer deprecated (`e5fe71723e`, #14235).
- `Bukkit.getWorldContainer()` is now also `@ApiStatus.Obsolete`, matching `Server`
  (`19d83f9dc9`, #13970).
- `NamespacedKey` now rejects `..` as a namespace and reports invalid values with a clearer message.

## Blocks, items and tags

- `MaterialTags.CONCRETES` and `MaterialTags.GLAZED_TERRACOTTA` are deprecated in favour of the new
  vanilla tags `Tag.CONCRETE` and `Tag.GLAZED_TERRACOTTA` (`111d388863`, #14037).
  `Tag.CONCRETE_POWDER` is deprecated for removal (use `Tag.CONCRETE_POWDERS`), and
  `BlockTypeTagKeys.CONCRETE_POWDER` was removed (use `CONCRETE_POWDERS`).
- `TropicalFishBucketMeta#hasPattern()`, `hasBodyColor()` and `hasPatternColor()` replace
  `hasVariant()` (deprecated for removal); each getter throws `IllegalStateException` if its value is
  not set.
- `ChiseledBookshelf` javadoc import cleanup; the server now removes items from shelves and jukeboxes
  properly through their inventories (`06a75871be`, #13567).
- `Effect`: new constants with vanilla-style names (`DESTROY_BLOCK`, `DISPENSER_DISPENSE`,
  `DISPENSER_FAIL`, `DISPENSER_PROJECTILE_LAUNCH`, `RECORD_STOP`, `ENDER_DRAGON_SHOOT`,
  `ENDER_DRAGON_GROWL`, `ENDER_DRAGON_BREATH`, `ZOMBIE_CONVERTED_TO_VILLAGER`, `WIND_CHARGE_SHOOT`,
  `SMOKE_SHOOT`, `WHITE_SMOKE_SHOOT`, `SCULK_CHARGE`, `SCULK_SHRIEK`, `BRUSH_BLOCK_COMPLETE`,
  `EGG_CRACK`, and `SULFUR_SPIKE_LAND`). The old names (`CLICK1`, `CLICK2`, `BOW_FIRE`,
  `SOUND_STOP_JUKEBOX_SONG`, `ENDERDRAGON_SHOOT`, `ENDERDRAGON_GROWL`, `DRAGON_BREATH`,
  `ZOMBIE_CONVERTED_VILLAGER`, `SOUND_WITH_CHARGE_SHOT`, `SMOKE`, `SHOOT_WHITE_SMOKE`,
  `PARTICLES_SCULK_CHARGE`, `PARTICLES_SCULK_SHRIEK`, `PARTICLES_AND_SOUND_BRUSH_BLOCK_COMPLETE`,
  `PARTICLES_EGG_CRACK`) are now deprecated static fields aliasing the new constants. They still
  work as values, but cannot be used as `case` labels or with `Effect.valueOf("CLICK1")`.
  `STEP_SOUND` is different: it stays a real enum constant, deprecated for removal in favour of
  `DESTROY_BLOCK`.
- New particles `GEYSER` (data `Particle.Geyser`, water block count), `GEYSER_BASE`
  (`Particle.GeyserBase`, water blocks and burst impulse), `GEYSER_PLUME`, `GEYSER_POOF`,
  `NOXIOUS_GAS`, `NOXIOUS_GAS_CLOUD`, `SULFUR_BUBBLES`, `SULFUR_CUBE_GOO`.

## Build and annotations

- The API now uses Log4j API 2.26.0 (`e00936a32e`, 26.2-rc-2), Guava 33.6.0 and Gson 2.14.0. JSpecify
  and `adventure-key` are declared as API dependencies.
- Checkstyle now runs on the API; `@NullMarked` moved to `package-info.java` for several packages
  (`1cd6d5799c`, #11859). No public signatures changed.
- `AngleImpl` validates finite degrees (`5b3f87ac10` is covered on the
  [relative rotation page](/laminate/changes/26.2/relative-rotation-angles/)).
