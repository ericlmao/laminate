---
title: "Smaller API changes in 1.15.2"
summary: "Pathfinder door and float options, potential bed location, arrow item, snapshot-free inventory holders, BlockMultiPlaceEvent hand, Drowned as RangedEntity, offline-mode profile completion, several fixes and internal timings and class loader work."
version: "1.15.2"
build: 63
date: 2020-01-22
type: added
breaking: false
areas: [entities, inventory, events, players, items, potions, plugins, commands, world, misc]
classes:
  - com.destroystokyo.paper.entity.Pathfinder
  - org.bukkit.entity.HumanEntity
  - org.bukkit.entity.AbstractArrow
  - org.bukkit.entity.Drowned
  - org.bukkit.entity.Tameable
  - org.bukkit.inventory.Inventory
  - org.bukkit.block.DoubleChest
  - org.bukkit.event.block.BlockMultiPlaceEvent
  - org.bukkit.event.player.AsyncPlayerPreLoginEvent
  - com.destroystokyo.paper.event.player.PlayerInitialSpawnEvent
  - com.destroystokyo.paper.profile.PlayerProfile
  - org.bukkit.potion.Potion
  - org.bukkit.Location
  - org.bukkit.plugin.SimplePluginManager
  - org.bukkit.command.defaults.ReloadCommand
  - org.bukkit.UnsafeValues
prs: [2887, 2968, 2998, 2803, 3026, 3216, 3511, 3535]
commits: ["19de9af63c", "ba71c5d6e7", "49503ef043", "892f479fb4", "5ce1dd48e1", "ccf1d5908f", "0ad8cf73ff", "ebbca5cedb", "fce69af70c", "5553e6b3e3", "f2d1b6e549", "75819fac2d", "a6a197b11f", "5729bc716e", "a9e20e5f62", "52564b1f89", "b4e629a283", "5ca5f131bb", "7befec4420", "edd6b6a2ba", "b6cf80ee66", "e470f1effe", "51f9edf22d", "2c4499b71c", "c7e4c45f26", "b6a25a5356", "24b2f54b7b", "be4d74d933", "8ce3dd5f71"]
roundup: true
---

## Entities

- `Pathfinder` (Paper's mob pathfinding API) gained `canOpenDoors()` / `setCanOpenDoors(boolean)`,
  `canPassDoors()` / `setCanPassDoors(boolean)` and `canFloat()` / `setCanFloat(boolean)`. The
  first pair controls paths through closed doors, the second through open doors, and the third
  whether the pathfinder assumes the mob can float. (52564b1f89)
- `Drowned` now extends `RangedEntity`, so `rangedAttack(LivingEntity, float)` and
  `setChargingAttack(boolean)` work for trident-throwing drowned. (ebbca5cedb)
- `AbstractArrow#getItemStack()` returns the item a player would get by picking the arrow up
  (for example a tipped arrow or trident). (b6a25a5356)
- `Tameable#getOwnerUniqueId()` is annotated `@Nullable` instead of `@NotNull`; untamed mobs have
  no owner. (892f479fb4)

## Players

- `HumanEntity#getPotentialBedLocation()` returns the location of the bed the player last slept
  in, or `null`, without checking whether the bed still exists (unlike `getBedSpawnLocation()`).
  (7befec4420)
- `AsyncPlayerPreLoginEvent#getName()` and `getUniqueId()` now read from the event's
  `PlayerProfile`, so they reflect a profile replaced with `setPlayerProfile`. (51f9edf22d)
- `PlayerInitialSpawnEvent` now extends Spigot's `org.spigotmc.event.player.PlayerSpawnLocationEvent`
  and shares its handler list instead of being a separate copy of the same event. Listeners of
  either class receive the same event. (f2d1b6e549)
- `PlayerProfile` gained `completeFromCache(boolean onlineMode)`,
  `completeFromCache(boolean lookupUUID, boolean onlineMode)` and
  `complete(boolean textures, boolean onlineMode)`, used to fix player heads on offline-mode
  servers. (24b2f54b7b)

## Inventory

- `Inventory#getHolder(boolean useSnapshot)` returns the holder without creating a `BlockState`
  snapshot when `useSnapshot` is `false`. Snapshots copy the whole tile entity, which is costly
  for chests and hoppers checked in `InventoryMoveItemEvent`. `DoubleChest` gained
  `getLeftSide(boolean)` and `getRightSide(boolean)`. (c7e4c45f26)

## Events

- `BlockMultiPlaceEvent` has a new constructor taking an `EquipmentSlot hand`, so `getHand()`
  reports the off hand correctly; the old constructor is deprecated and assumes the main hand.
  (5ce1dd48e1)
- Firing a synchronous event off the main thread no longer throws while the server is stopping
  (`Bukkit.isStopping()`), so shutdown hooks do not spam errors. (5553e6b3e3)

## Items and potions

- `Potion#toItemStack(int)` passed the `extended` and `upgraded` flags to `PotionData` in the wrong
  order, so extended potions came out as level II and vice versa. Fixed. (75819fac2d)

## World

- `Location#createExplosion(Entity source, float power, boolean setFire, boolean breakBlocks)`
  exploded at the source entity's location instead of at the `Location` it was called on. Fixed.
  (be4d74d933)

## Commands

- `/reload` tab completion now suggests `commands` as well as `permissions`. (5729bc716e)

## Misc and internal

- Timings: report generation moved into the server (`UnsafeValues#reportTimings()`), timings
  reports include more data (game rules, view distances, memory), `/timings cost` was removed,
  plugin event listeners are grouped under the plugin in the combined total, exporting a config
  with `null` values no longer throws, timings are skipped during shutdown, and the timing stack
  corruption message was reworded. (e470f1effe, 2c4499b71c, 49503ef043, b6cf80ee66, edd6b6a2ba)
- The ASM library used for generated event executors was updated to 7.3.1 for the 1.15.2 update
  and then to 8.0.1, matching the server. (19de9af63c, a6a197b11f)
- Commits that only touched API patch metadata or context while changing server code, with no
  API effect: ba71c5d6e7, ccf1d5908f, 0ad8cf73ff, fce69af70c, a9e20e5f62, b4e629a283, and the
  full patch rebuild 5ca5f131bb.

## Paper-MojangAPI and build

- Build fix for the Brigadier dependency of the Paper-MojangAPI module. No API change. (`8ce3dd5f71`)
