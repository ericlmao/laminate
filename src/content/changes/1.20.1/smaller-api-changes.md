---
title: "Smaller API changes in 1.20.1"
summary: "Entity coordinate getters, clearing all potion effects, trident damage, piglin dancing, ungenerated chunk lookup by key, sculk bloom at a position, explorer maps for the new structure API, a batch of deprecations and many nullability and javadoc fixes."
version: "1.20.1"
build: 18
date: 2023-06-13
type: added
breaking: false
roundup: true
areas: [entities, players, world, blocks, items, inventory, events, text, scoreboard, plugins, misc]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.AreaEffectCloud
  - org.bukkit.entity.Trident
  - org.bukkit.entity.Piglin
  - org.bukkit.entity.Boat
  - org.bukkit.World
  - org.bukkit.Server
  - org.bukkit.block.SculkCatalyst
  - org.bukkit.block.Barrel
  - org.bukkit.block.data.BlockData
  - org.bukkit.inventory.MerchantRecipe
  - org.bukkit.Effect
  - org.bukkit.MusicInstrument
  - org.bukkit.command.CommandSender
  - com.destroystokyo.paper.loottable.LootableInventory
  - com.destroystokyo.paper.event.player.PlayerUseUnknownEntityEvent
  - com.destroystokyo.paper.event.player.PlayerArmorChangeEvent
  - org.bukkit.event.entity.EntityBreakDoorEvent
  - org.bukkit.event.inventory.FurnaceBurnEvent
prs: [9333, 9336, 9345, 9311, 9355, 9254, 9361, 9292, 9395, 9401, 9435, 9445, 9379, 9364, 9513, 9505, 9538, 9525, 9533, 9347, 9143, 7652, 9595, 9548, 9466, 9604, 9462, 8643, 9461, 9115, 8703, 8132, 9623, 9645, 9716, 9696, 8894, 9687, 8753, 9497, 8886]
commits: ["2e363c73ba", "62262d73d2", "b134eb406a", "f6139de06c", "02e3b5a91a", "3a0373901e", "faf9a65b62", "873533b129", "b1696788d6", "e8bec64217", "8582999344", "d7d3f6371e", "e105354330", "836586d59b", "aefb73c234", "40adc2345b", "aa93dcfdce", "7d1cc6d409", "6c7e3c5193", "69a801305d", "8fe8ca6658", "3b4839ee32", "20a71c58d3", "29aaf7bc24", "2df309bd49", "1dfdbef42b", "73af2d4cea", "eb8f2bb2a1", "fd4f0c7741", "2bd6ba2c63", "666a2147a7", "88891c37b1", "97b9c4a2a4", "e3f29f4345", "a712766995", "7a1863ed78", "6813244fb0", "1c15111f08", "eea0c649ca", "e68fd7162a", "6378792a99", "99b311de54", "deb92c2129", "3cec9c985f", "3fd1502717"]
---

## Entities
- `Entity#getX()`, `getY()`, `getZ()`, `getYaw()`, `getPitch()`: read the position and rotation
  without allocating a `Location` (#9461).
- `String Entity#getScoreboardEntryName()`: the string the entity is tracked under in scoreboards,
  for use with `Scoreboard#getScores(String)` and team entries (#9462).
- `boolean LivingEntity#clearActivePotionEffects()`: removes all active effects; returns true if any
  were removed (#9361).
- `AreaEffectCloud#getOwnerUniqueId()` / `setOwnerUniqueId(UUID)`: read or set the cloud's owner by
  entity UUID (null clears it) (#9364).
- `Trident#getDamage()` / `setDamage(double)`: the damage a thrown trident deals on hit (#8132).
- `Piglin#isDancing()`, `setDancing(boolean)` and `setDancing(long duration)` (#8894).
- `Boat.Status.NOT_IN_WORLD`: returned by `Boat#getStatus()` for a boat that is not in a world,
  which used to throw a `NullPointerException` (#9115).
- `PlayerUseUnknownEntityEvent#getClickedRelativePosition()`: the clicked position relative to the
  virtual entity, or null when the client did not send one. The event can fire several times per
  click (per hand, with and without a position) (#9604, null fix in eb8f2bb2a1).
- `EntityBreakDoorEvent` now reports the correct new block data (the door's fluid state instead of
  always air), and `EntityChangeBlockEvent` before a block removal uses the same rule. The
  constructor takes the target `BlockData` (#9445).

## Blocks and world
- `World#getChunkAt(long chunkKey, boolean generate)`: look up a chunk by its packed key without
  forcing generation; `getChunkAt(long)` keeps generating. `World#getLocationAtKey(long)` is
  deprecated (#9254).
- `SculkCatalyst#bloom(Position, int charge)`: Paper overload next to Bukkit's new
  `bloom(Block, int)` (#9466).
- `BlockData#getDestroySpeed(ItemStack)` and `getDestroySpeed(ItemStack, boolean considerEnchants)`:
  the destroy speed for a block data without a placed block; `Block#getDestroySpeed` now delegates to
  it (#9645).
- `Barrel` now extends Paper's `LootableBlockInventory`, so barrels have the same loot refill API as
  chests (#9687).
- `LootableInventory#canPlayerLoot(UUID)`: checks the world's lootable settings, including the new
  `restrict-player-reloot-time` option (#7652).
- `Server#createExplorerMap(World, Location, org.bukkit.generator.structure.StructureType,
  MapCursor.Type)` and the overload with `int radius, boolean findUnexplored` replace the versions
  that take the deprecated `org.bukkit.StructureType` (#8643, patch rebuild in 666a2147a7).
- `World#createExplosion(Entity source, ...)`: the source is now `@Nullable` (#9435).

## Items, inventories and recipes
- `new MerchantRecipe(MerchantRecipe)`: copy constructor (#8703).
- `FurnaceBurnEvent#setBurnTime(int)` clamps to the `short` range, the size the furnace stores
  (#9623).
- `PlayerArmorChangeEvent.SlotType.HEAD` now includes `DRAGON_HEAD` and `PIGLIN_HEAD` (#9379). Its
  old/new item getters are `@NotNull` (#9696).
- `BrushableBlock#getItem()` is `@NotNull` (#9345).

## Text, commands and misc
- `CommandSender#sendRichMessage(String, TagResolver...)`: MiniMessage with tag resolvers (#9505).
- `MusicInstrument` implements Adventure's `Translatable` (`translationKey()`) (#9538).
- `Player#addAdditionalChatCompletions` / `removeAdditionalChatCompletions` are deprecated in
  favour of `addCustomChatCompletions` / `removeCustomChatCompletions` (#9401).
- `Effect` now accepts `BlockData` for `STEP_SOUND` and a `Color` for `POTION_BREAK`, and gains
  `SOUND_STOP_JUKEBOX_SONG`, `PARTICLES_SCULK_CHARGE`, `PARTICLES_SCULK_SHRIEK`,
  `PARTICLES_AND_SOUND_BRUSH_BLOCK_COMPLETE`, `PARTICLES_EGG_CRACK`. `Effect#getType()` and
  `Effect.Type` are deprecated ("some effects can be both or neither"). `Effect#getData()` now returns
  only the first accepted data class; the new `Effect#isApplicable(Object)` checks a value against
  all of them (#9548).
- `Criteria.statistic(Statistic)` now builds the correct criteria name (backed by the new
  `UnsafeValues#getStatisticCriteriaKey`) (#9595).
- More deprecations (#8886): `Player#setResourcePack(String, byte[])` (use an overload with a
  prompt), `LightningStrike#spigot()` and its `isSilent()`, the `World.Spigot` lightning methods and
  `World#spigot()` (use the regular `strikeLightning`/`strikeLightningEffect`),
  `PlayerBedLeaveEvent#setSpawnLocation`/`shouldSetSpawnLocation` (for removal; they had no effect
  since 1.15).
- `ChatColor`'s deprecation message points to Adventure (#9336).
- `/version` output is clickable to copy the version (#9347).
- The Paper plugin `MavenLibraryResolver` logs through SLF4J instead of `java.util.logging` (#9395).
- `Player#setPlayerProfile` javadoc states that the player's UUID is never swapped (#9143).

## Javadoc, annotations and build only
No API behaviour change: version bump to 1.20.1 (#9333), Sniffer javadoc and
`removeExploredLocation` fix (#9311), javadoc links (#9355, #9497), test changes (faf9a65b62),
patch hash updates (#9292), JarLibrary javadoc (#9513), chat viewer javadoc (#9525),
`InventoryCloseEvent` javadoc (#9533), particle javadoc (#9716), nullability annotations on several
Paper events such as `EnderDragonFireballHitEvent`, `AnvilDamagedEvent` and
`PlayerChangeBeaconEffectEvent` (#9696), furnace event javadoc (#8753).
