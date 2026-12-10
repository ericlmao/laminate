---
title: "Smaller API changes in 1.20.4"
summary: "Arrow and stinger removal timers, conduit and hopper block state API, fireball power, primed TNT block data, spawn egg colours, ParticleBuilder colour transitions, suspicious effect overloads, world on entity add/remove events, a generated VanillaGoal, and many fixes and cleanups."
version: "1.20.4"
build: 321
date: 2023-12-10
type: added
breaking: true
roundup: true
areas: [entities, blocks, items, potions, particles, events, world, players, registry, plugins, text, network, misc]
classes:
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Fireball
  - org.bukkit.entity.TNTPrimed
  - org.bukkit.entity.MushroomCow
  - org.bukkit.block.Conduit
  - org.bukkit.block.Hopper
  - org.bukkit.block.DecoratedPot
  - org.bukkit.block.BlockState
  - org.bukkit.Chunk
  - org.bukkit.inventory.meta.BlockStateMeta
  - org.bukkit.inventory.meta.SuspiciousStewMeta
  - org.bukkit.UnsafeValues
  - org.bukkit.Bukkit
  - com.destroystokyo.paper.ParticleBuilder
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - com.destroystokyo.paper.event.entity.EntityAddToWorldEvent
  - com.destroystokyo.paper.event.entity.EntityRemoveFromWorldEvent
  - io.papermc.paper.event.entity.WaterBottleSplashEvent
  - io.papermc.paper.event.player.AsyncChatDecorateEvent
  - io.papermc.paper.registry.keys.StructureKeys
  - org.bukkit.event.entity.PlayerDeathEvent
prs: [10018, 10015, 10012, 10006, 8123, 10090, 10095, 10110, 10117, 10165, 9980, 10146, 10183, 10160, 10023, 10153, 10158, 10175, 10202, 10216, 10193, 10195, 10203, 10234, 10250, 10258, 10245, 10328, 10302, 10388, 10366, 10365, 10415, 10406, 10395, 10342, 10411, 10445]
commits: ["166761f29f", "3434a6fc66", "b4c9e7e5d4", "ff7b9b0380", "e4ab50de34", "e56e53f83a", "0ae58c09a1", "ae001ae6ee", "259bc76026", "c151c956e0", "f9fdedf2d7", "848a3960f6", "94807a1d2e", "42e88a8b7b", "8e41ef4cc5", "27cabc19a0", "581b101180", "24dc2bfc50", "76da4bc683", "1831240d1c", "ed130f1170", "b333831b70", "b3c81089ae", "294347bee2", "534659e97e", "9c04729de1", "cbe62d91fb", "bf6e803c6c", "cde5587e58", "a07d526698", "9a66f2b2e1", "b21eb4d9a4", "99a641690a", "41ffa0cf8c", "bbee11fb0e", "d8456ee65b", "acf838f535", "37db2d7e4c", "526795bacd", "8fe90dede7", "3263470312", "9e886c4310", "f4c7d373e4"]
---

## Entities
- `LivingEntity#getNextArrowRemoval()` / `setNextArrowRemoval(int ticks)` and
  `getNextBeeStingerRemoval()` / `setNextBeeStingerRemoval(int ticks)`: ticks until the next stuck
  arrow or bee stinger falls out of the entity (#10193).
- `Fireball#getPower()` / `setPower(Vector)`: the acceleration applied every tick. `setVelocity`
  javadoc notes that a fireball's movement also depends on its power (#10302).
- `TNTPrimed#getBlockData()` / `setBlockData(BlockData)`: the block shown for the primed TNT; the
  explosion is unchanged (#10146).
- `UnsafeValues#getSpawnEggLayerColor(EntityType, int layer)`: the background (0) or foreground (1)
  colour of a spawn egg, or null without a spawn egg (#10158).
- `MushroomCow#addEffectToNextStew(SuspiciousEffectEntry, boolean overwrite)` and
  `SuspiciousStewMeta#addCustomEffect(SuspiciousEffectEntry, boolean overwrite)` overloads. The
  `PotionEffect` overloads Bukkit added are deprecated, because only the effect type and duration
  are used (#10245).
- `EntityAddToWorldEvent#getWorld()` and `EntityRemoveFromWorldEvent#getWorld()` (#10183).
- `PlayerUntrackEntityEvent` now fires for every way an entity stops being tracked (#10110).
- `VanillaGoal` is now generated from the game (#9980). `VanillaGoal.SKELETON_MELEE` was renamed to
  `ABSTRACT_SKELETON_MELEE` (breaking), and the generator backport adds
  `PinkPetals#getMinimumFlowerAmount()` and deprecates `MemoryKey.SNIFFER_EXPLORED_POSITIONS` (wrong
  generic type; use the `Sniffer` methods) (#10365).

## Blocks and world
- `Conduit#isActive()`, `getRange()` (radius of the Conduit Power effect) and `getTarget()` (the
  hostile mob it attacks), all requiring a placed conduit (#10195).
- `Hopper#getTransferCooldown()` / `setTransferCooldown(int)` (#10328).
- `DecoratedPot` is `Lootable`, exposing its loot table (#10023).
- `BlockStateMeta#clearBlockState()`: remove the stored block entity data from an item (#10160).
- `Chunk#getChunkSnapshot(boolean includeMaxblocky, boolean includeBiome, boolean includeBiomeTempRain,
  boolean includeLightData)`: skip copying light data for cheaper snapshots (#10234).
- `BlockState#getDrops()` and `getDrops(ItemStack)` are default methods delegating to
  `getDrops(ItemStack, Entity)`, so an unplaced block state throws the documented
  `IllegalStateException` instead of a `NullPointerException` (#10366).
- `RegistryKey.STRUCTURE` and generated `StructureKeys` for 1.20.4 (#10015).

## Particles, potions and events
- `ParticleBuilder#colorTransition(Color from, Color to[, float size])`, `colorTransition(int, int)`,
  `colorTransition(int r1, g1, b1, r2, g2, b2)` for `DUST_COLOR_TRANSITION`, `color(int rgb)`, and
  `ParticleBuilder` now implements `Cloneable` with `clone()` (#10342).
- `WaterBottleSplashEvent` now passes the hit entity, block and face to `PotionSplashEvent` (#10203).
- `AsyncChatDecorateEvent` and `AsyncChatCommandDecorateEvent` constructors lost their unused `async`
  and `result` parameters (#10411). Only code that constructs these events is affected.
- `PlayerDeathEvent` stores the death message as a component only; `getDeathMessage()` serializes it
  with the legacy serializer, which renders vanilla translations in English. Paper's constructors
  that took both a `Component` and a separate `String` message were replaced by `Component`-only
  ones marked `@ApiStatus.Internal`; Bukkit's `String`-only constructors remain (#10095).

## Players, text and plugins
- `Player#chat(String)` called off the main thread now throws through the async catcher, and
  `AsyncChatEvent`'s javadoc explains when it is synchronous (#8123).
- `Player#locale()` and `PlayerLocaleChangeEvent#locale()` fall back to `Locale.US` instead of
  returning null for an unparsable client language (#10216).
- Login disconnect messages: translatable components are rendered with `Locale.US` because the
  player's locale is unknown at that point (javadoc on `AsyncPlayerPreLoginEvent`) (#10090).
- `Player#getNoTickViewDistance()`/`setNoTickViewDistance(int)` (and the `World` versions) are
  default methods that delegate to the normal view distance (1831240d1c).
- `Bukkit#getLogger()` and `Server#getLogger()` are marked `@ApiStatus.Internal`: use your plugin's
  `getLogger()` or `getSLF4JLogger()` (#10388).
- The default maximum length of custom payload channel names is now 32767 (`Short.MAX_VALUE`)
  instead of 64 (`paper.maxCustomChannelName` system property) (#10006).
- The Paper plugin Maven resolver passes system properties to the repository session (#10117).

## Annotations, javadoc and build only
No API behaviour change: dependency updates (#10018), missing `@ApiStatus.Experimental` on
experimental `Material`s and `FeatureFlag`s (#10012), patch reorganisation commits
(c151c956e0, f9fdedf2d7, 94807a1d2e, 42e88a8b7b, 27cabc19a0), event cleanup (#10202, which made
several Paper event constructors take narrower types and removed redundant overrides), Vineflower
patch rebuild (#10406), and javadoc fixes (#10153, #10175, #10250, #10258, #10415, #10395, #10445).
