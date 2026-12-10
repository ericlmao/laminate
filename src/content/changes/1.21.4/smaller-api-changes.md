---
title: "Smaller API changes in 1.21.4"
summary: "Every other API change in Paper 1.21.4: new getters and setters, renamed methods, deprecations, removed constructors, behaviour fixes, dependency bumps and javadoc corrections."
version: "1.21.4"
date: 2024-12-05
type: added
breaking: true
roundup: true
areas: [players, entities, blocks, items, inventory, events, world, text, misc, plugins, registry, scoreboard, recipes, data-components]
classes:
  - org.bukkit.Server
  - org.bukkit.World
  - org.bukkit.entity.Player
  - org.bukkit.entity.HumanEntity
  - org.bukkit.entity.Sheep
  - org.bukkit.entity.Bogged
  - org.bukkit.entity.Sittable
  - org.bukkit.entity.Turtle
  - org.bukkit.entity.AbstractArrow
  - org.bukkit.entity.LivingEntity
  - org.bukkit.block.BlockType
  - org.bukkit.block.Skull
  - org.bukkit.block.TrialSpawner
  - org.bukkit.generator.ChunkGenerator$ChunkData
  - org.bukkit.inventory.ItemFactory
  - org.bukkit.inventory.Inventory
  - org.bukkit.event.inventory.InventoryAction
  - org.bukkit.event.entity.CreatureSpawnEvent$SpawnReason
  - org.bukkit.event.entity.EntityRemoveEvent
  - org.bukkit.event.player.PlayerChangedMainHandEvent
  - org.bukkit.event.player.PlayerRespawnEvent
  - org.bukkit.Tag
  - com.destroystokyo.paper.MaterialTags
  - io.papermc.paper.registry.keys.tags.EntityTypeTagKeys
  - io.papermc.paper.datacomponent.item.consumable.ItemUseAnimation
  - io.papermc.paper.event.player.PlayerPickItemEvent
  - org.bukkit.UnsafeValues
  - org.bukkit.damage.DamageSource
  - io.papermc.paper.plugin.loader.library.impl.MavenLibraryResolver
prs: [11708, 11712, 11662, 11720, 11715, 11782, 11823, 11826, 11832, 11809, 11836, 11860, 11864, 11861, 11872, 11883, 11923, 11938, 11902, 11950, 11959, 11958, 11961, 11969, 11967, 11968, 11977, 11992, 12008, 11998, 12020, 12028, 12041, 12016, 12042, 12088, 12101, 12102, 12103, 12099, 12025, 12112, 12109, 12125, 12106, 12131, 12140, 12177, 12195, 12227, 12243, 12209, 12250, 12287, 12302, 12311, 12330, 12391, 12422, 11757, 12692]
commits: ["77afb9aa78", "346b9b8d2d", "ae060b31f0", "d4630f1223", "dae475b636", "fabd859878", "15b2aa1d30", "4c6ea8416b", "eb793c3131", "63c94c90d9", "62d4130bba", "3331805d0b", "a14c06bbd8", "a5b8df6674", "13c94e40ad", "ca8709b30f", "d00344af65", "60edd611f2", "1e4669e8be", "bdfad1c838", "daddcf6742", "08fc33ca03", "5e14504f20", "19ddbeff9e", "08ac057fda", "2ea6aee343", "3709150bc1", "1bb3677651", "c44f891d99", "85d0040f57", "e82f7e6bb6", "b6be7cd0ae", "30fdfb1aa1", "336ea9dfeb", "2477f1f6a9", "7e21cb8181", "d4a957849c", "e0711af5d5", "53ae5c95b7", "61312fdb59", "3bd69f2e56", "13c80a5eb3", "db2aa1803d", "cf7c6c7483", "072a8317b2", "0680485095", "6cfa2f7f31", "404167841d", "a6e82d90ce", "7bee99714a", "b27e11cce6", "09f1f88f58", "7f3d3591de", "1d5e5a57e9", "5538d24d72", "8e69d981fa", "43f37b1b5e", "f4f275519f", "c37b890c8b", "2d3a1385f1", "9f00461456", "f49d18df89", "bb3b7e6979", "7819df10a4", "37b9ca1f90", "0cf731589a", "a838a886dc", "413751ae2d", "6abf5f0b74"]
---

Changes that are small enough not to need their own page. Build numbers are the first Paper
1.21.4 build that contained the change.

## Players and entities
- `Player#getDeathScreenScore()` / `setDeathScreenScore(int)`: the score shown on the death screen,
  which grows as the player gains experience (#12243, build 196).
- `Sheep#isSheared()`/`setSheared(boolean)` and `Bogged#isSheared()`/`setSheared(boolean)` are now
  declared on the entity interfaces themselves. Before, they only came from Bukkit's
  `org.bukkit.entity.Shearable`, which Paper deprecated for removal in 1.21 (in favour of
  `io.papermc.paper.entity.Shearable`); these copies are not deprecated and stay when that interface
  goes (#11715, build 11).
- `HumanEntity#getPotentialRespawnLocation()` replaces `getPotentialBedLocation()`, which is
  deprecated because it also returns respawn anchor locations (#11950, build 97).
- `Turtle#isDigging()` is deprecated in favour of `isLayingEgg()` (#11959, build 101).
- `AbstractArrow#getAttachedBlocks()` returns every block holding the arrow in place (empty list if
  none); `getAttachedBlock()` is deprecated because an arrow can rest on several blocks (#12099,
  build 148).
- `Sittable` now extends `Entity` (javadoc says "an entity that can sit still"), and `Panda` no
  longer redeclares `isSitting()`/`setSitting(boolean)`; it inherits them (#12016, build 140).
- `LivingEntity#getSidewaysMovement()` / `getForwardsMovement()` now work for players: they return
  `-1`, `0` or `1` from the keys the client reports as held (see `Player#getCurrentInput()`).
  Previously players only had values while riding (#12140, build 172).
- `Player#sendEquipmentChange(LivingEntity, Map)` now throws `IllegalArgumentException` for an empty
  map, and the map values are annotated `@Nullable` (`null` sets the slot to air) (#12008, build
  122; #12112, build 151).

## Events
- `PlayerRespawnEvent#isMissingRespawnBlock()`: `true` when the player's respawn block is obstructed,
  or on the first death after it was destroyed or (respawn anchor) ran out of charges. The internal
  constructor gained a `boolean missingRespawnBlock` parameter (#12422, build 226).
- `PlayerChangedMainHandEvent#getNewMainHand()` returns the new main hand. `getMainHand()` has always
  returned the *old* hand; it keeps doing so for compatibility and is deprecated for removal. The
  event is `@ApiStatus.Obsolete` in favour of `PlayerClientOptionsChangeEvent#getMainHand()`
  (#12020, build 128).
- `CreatureSpawnEvent.SpawnReason.BUCKET`: mobs released from a bucket (fish, axolotls, tadpoles)
  used to report `DEFAULT` (#12227, build 190).
- `InventoryAction` gained bundle actions: `PICKUP_FROM_BUNDLE`, `PICKUP_ALL_INTO_BUNDLE`,
  `PICKUP_SOME_INTO_BUNDLE`, `PLACE_FROM_BUNDLE`, `PLACE_ALL_INTO_BUNDLE`, `PLACE_SOME_INTO_BUNDLE`.
  Bundle clicks previously reported a wrong action (#11902, build 92).
- `EntityRemoveEvent` is no longer deprecated. Its javadoc now explains how it differs from
  `EntityRemoveFromWorldEvent` in when it is called (#11961, build 107).
- `EntityDamageByEntityEvent` and `EntityDamageByBlockEvent`: the deprecated constructors without a
  `DamageSource` now pass a plain `DamageSource.builder(DamageType.GENERIC).build()` instead of
  filling in the causing entity or block location. `DamageSource` javadoc notes that the location's
  world may be `null` for a position-only source (#12106, build 154).
- `PlayerPickItemEvent` javadoc: the event also fires for picking entities and in creative mode;
  `getSourceSlot()` is `-1` when the item is not in the inventory, and then creative players get the
  item spawned in (update commit `ae060b31f0` and `346b9b8d2d`, builds 1 to 3).
- Javadoc fixes: `PlayerUseUnknownEntityEvent` fires for any click, not only right clicks (#11969);
  `BlockFadeEvent#getNewState()` is the state that *replaces* the fading block (#12250);
  `PlayerShearBlockEvent` wording (#12101).

## Blocks and world
- `BlockType#createBlockDataStates()` and `BlockType.Typed#createBlockDataStates()`: every possible
  `BlockData` combination of a block type (#11958, build 104).
- `Skull#customName()` / `customName(Component)`: the name a skull keeps when placed from a named
  item. Only player heads carry it back to the item when broken (#12302, build 214). `Skull`
  owner-profile methods now document `getPlayerProfile()`/`setPlayerProfile(...)` as replacements
  (#12195).
- `TrialSpawner#getCooldownEnd()`/`setCooldownEnd(long)` and
  `getNextSpawnAttempt()`/`setNextSpawnAttempt(long)`, both in world game time (#12025, build 150).
- `ChunkGenerator.ChunkData#getHeight(HeightMap, int x, int z)`: the current height in the chunk
  being generated, reflecting the generation stages run so far (#12311, build 218).
- `World#save(boolean flush)`: `flush = true` waits for the chunk writer to finish. `save()` is now a
  default method calling `save(false)` (#12330, build 219). Server owners got a matching
  "flush region files on save" config option in build 121.
- `World#regenerateChunk(int, int)` is now a default method that throws
  `UnsupportedOperationException` (it was never implemented on modern versions) and is deprecated
  for removal (#12109, build 152).
- Javadoc: `World#setAutoSave(false)` only stops periodic autosaves, not the save on shutdown
  (#12088); `getChunkAtAsyncUrgently` prioritises the load over queued loads (#12125); chunk
  coordinate parameters no longer show a wrong formula (#12131); `getTemperature` docs no longer
  claim it ignores height (#11967).

## Items, inventories and recipes
- `ItemFactory#enchantWithLevels` and `ItemStack#enchantWithLevels` no longer require `levels` in
  `[1, 30]`; any value is accepted, as in vanilla (#12209, build 199).
- Data component `ItemUseAnimation.BUNDLE` for the 1.21.4 bundle animation (#11708, build 2).
- `UnsafeValues#getSpawnEggLayerColor(EntityType, int)` is deprecated: "the color is no longer
  available to the server" (#12041, build 136).
- Javadoc: `Inventory#addItem` stacks never exceed `min(ItemStack#getMaxStackSize(),
  Inventory#getMaxStackSize())` (#11782); `Inventory#setMaxStackSize` notes that stacks above 99
  fail to serialize and that the client ignores larger sizes (#11968); `Server#addRecipe` and
  `Bukkit#addRecipe` now say the `resendRecipes` flag is ignored for now and recipes are always
  updated (#12287); `ConsumeEffect.removeEffects` parameter renamed to `effects` and docs fixed
  (#11998); `DamageResistant` docs (#11992).

## Tags
- `Tag.ITEMS_STONE_CRAFTING_MATERIALS` added. `Tag.ITEMS_FURNACE_MATERIALS` (the vanilla
  `#furnace_materials` tag is gone) is now an alias of it and deprecated for removal (#11823,
  build 42).
- `MaterialTags.COMMAND_BLOCKS`: command block, chain and repeating command block (#11720, build 9).
- `io.papermc.paper.registry.keys.tags.EntityTypeTagKeys`: generated `TagKey<EntityType>` constants
  for all vanilla entity type tags, plus `create(Key)` (#11832, build 50).

## Text and server
- `Server#sendRichMessage(String)`, `sendRichMessage(String, TagResolver...)` and
  `sendPlainMessage(String)` (#11872, build 69). Since #12177 (build 181) `sendRichMessage` on
  `Server` and `CommandSender` passes the receiver as the MiniMessage `Pointered` target, so tags
  that depend on the audience resolve against it.
- Adventure was updated to 4.18.0 (#11809, build 54) and 4.20.0 (#12391, build 224).
- `CustomTimingsHandler` now warns "Timings has been removed." (#11923, build 82).
- `MavenLibraryResolver.MAVEN_CENTRAL_DEFAULT_MIRROR` (#12692): a Google-hosted Maven Central mirror
  (configurable with `PAPER_DEFAULT_CENTRAL_REPOSITORY`), used by default by the `libraries:` loader;
  adding Maven Central itself as a repository logs a warning. This was cherry-picked to the
  1.21.4 branch on 2025-06-23, after the last 1.21.4 server build (232, 2025-06-09). It is in the
  final `paper-api` 1.21.4 snapshot but not in any 1.21.4 server download, so do not reference the
  constant if your plugin targets 1.21.4 servers.

## Deprecation and annotation cleanup
- "Update a whole lot of deprecated annotations" (build 213) set `forRemoval = true` on hundreds of
  long-deprecated members: all legacy `Material` constants, deprecated `Effect` constants,
  `FurnaceRecipe` constructors, and members of many events and entities. It also turned
  `@Deprecated` on internal event constructors into `@ApiStatus.Internal`, made
  `Server#shouldSendChatPreviews()` a default method returning `false`, and **removed** four
  deprecated constructors: `SkeletonHorseTrapEvent(SkeletonHorse)`,
  `PlayerClientOptionsChangeEvent(Player, String, int, ChatVisibility, boolean, SkinParts, MainHand)`,
  `ProfileWhitelistVerifyEvent(PlayerProfile, boolean, boolean, boolean, String)` and
  `PaperServerListPingEvent(StatusClient, String, int, int, String, int, CachedServerIcon)`.
  `ServerListPingEvent(String, InetAddress, String, int, int)` is deprecated.
- `@ApiStatus.Experimental` was removed from 1.21 and 1.21.2+ content such as `Crafter`,
  `TrialSpawner`, `Vault`, `Breeze`, `WindCharge`, `Bogged`, `Creaking`, `CreakingHeart`, pale oak
  boats and `BundleMeta` (#12028, build 134).
- Missing deprecation javadoc for `isEnabledByFeature` on `Material`, `BlockType`, `EntityType`
  (#11938).
- Nullability: `Player`, `OfflinePlayer` and `HumanEntity` switched to JSpecify annotations, fixing
  doubled annotations on arrays (#12042); more array nullability fixes (#11836); `@NullMarked`
  moved to `package-info` for `io.papermc.paper.registry.data` (#11662); JetBrains annotations
  26.0.1 (#11860); `EntityShootBowEvent` and `FurnaceRecipe` annotation fixes (build 216).
- `NamespacedKey` validates length without building the string, and some error messages are built
  lazily (build 210).

## Build and repository housekeeping
No API surface change: JOML no longer pulls Kotlin onto plugin classpaths (#11712, build 4), JOML
javadoc link (#11883), JUnit platform launcher moved (build 20), repository reorganisation cleanups
after the hard fork (builds 21 and 26), annotation test fixes (#11826), generated API sources moved
to `paper-api/src/generated/java` (#11977, build 114). Javadoc typo fixes: `Attribute` "ignition"
(#11864), `Mob#isAggressive` "whether" (#11757, build 20), tag registrar examples (#12102, #12103),
`Lootable#setLootTable(null)` resets to the default loot table (#11861).
