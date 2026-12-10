---
title: "Smaller API changes in Paper 1.19.3"
summary: "Entity sneaking and body yaw, Map-based sendEquipmentChange, explosive minecart ignite/explode, tadpole age lock, rabbit carrot ticks, exploded block state, WaterBottleSplashEvent, a fixed UnknownCommandEvent, NamespacedKey equality with Adventure keys, and more."
version: "1.19.3"
build: 309
date: 2022-12-09
type: added
breaking: false
roundup: true
areas: [entities, players, blocks, items, world, events, commands, text, misc]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Player
  - org.bukkit.entity.Rabbit
  - org.bukkit.entity.Tadpole
  - org.bukkit.entity.minecart.ExplosiveMinecart
  - org.bukkit.OfflinePlayer
  - org.bukkit.event.block.BlockExplodeEvent
  - org.bukkit.event.vehicle.VehicleBlockCollisionEvent
  - io.papermc.paper.event.entity.WaterBottleSplashEvent
  - io.papermc.paper.event.entity.EntityInsideBlockEvent
  - com.destroystokyo.paper.event.entity.ProjectileCollideEvent
  - com.destroystokyo.paper.event.entity.PreCreatureSpawnEvent
  - com.destroystokyo.paper.event.inventory.PrepareResultEvent
  - org.bukkit.event.inventory.PrepareInventoryResultEvent
  - org.bukkit.event.command.UnknownCommandEvent
  - org.bukkit.event.entity.PlayerDeathEvent
  - org.bukkit.ChunkSnapshot
  - org.bukkit.Tag
  - org.bukkit.Material
  - org.bukkit.NamespacedKey
prs: [8485, 8822, 8800, 8896, 8297, 8627, 6818, 8457, 8710, 8678, 8790, 8672, 8232, 8656, 8629, 8639, 8648, 8843, 8919, 8824, 8878, 8734, 8795, 8848, 8912, 8622, 8628]
commits: ["28c7d40326", "0c3311c3b2", "5eca9642e1", "2eca2a27b0", "2f953a8843", "f26e9ccdd0", "ec772bb8b8", "c1bca9ad34", "fa42c68b73", "048ee5872d", "8e83c3c7b4", "567ff90111", "1c535f96ac", "f9dc371fd8", "1845cec507", "20549ff2d7", "812efd3826", "eeeb8d5adc", "bb05fcf4ca", "ed44f69c9b", "39aef524ee", "ddc0a99f52", "ddd8745d14", "b1b19b67f2", "afe633df08", "88367398d9", "e2b8e6b548", "a172880e7d", "f97bb11e4b", "c7c3cf1dd7"]
---

## Entities and players

- **`Entity#isSneaking()` / `setSneaking(boolean)`** (`28c7d40326`, #8485): moved up from `Player`
  to every entity. For most entities it does not change the pose; it only makes the name tag less
  visible.
- **`LivingEntity#getBodyYaw()` / `setBodyYaw(float)`** (`0c3311c3b2`, #8822; `5eca9642e1`
  rebuilt patches): the body rotation, separate from the head yaw in `Location#getYaw()`.
- **`Player#sendEquipmentChange(LivingEntity entity, Map<EquipmentSlot, ItemStack> changes)`**
  (`2eca2a27b0`, #8800): fake several equipment slots in one call. The single-slot overload is now
  a default method that calls it. (Upstream added the same method in this release.)
- **`ExplosiveMinecart#isIgnited()`, `ignite()`, `explode()` and `explode(double power)`**
  (`2f953a8843`, #8896). `explode()` uses power based on the cart's horizontal speed.
- **`Tadpole#setAgeLock(boolean)` / `getAgeLock()`** (`f26e9ccdd0`, #8297): stop a tadpole from
  growing into a frog.
- **`Rabbit#getMoreCarrotTicks()` / `setMoreCarrotTicks(int)`** (`ec772bb8b8`, #8627): ticks until
  the rabbit looks for carrots again.
- **`OfflinePlayer#getPlayerProfile()` returns `com.destroystokyo.paper.profile.PlayerProfile`**
  (`048ee5872d`, #8710) instead of Bukkit's `org.bukkit.profile.PlayerProfile`. The Paper type
  extends the Bukkit one, so assigning to either type compiles.

## Events

- **`WaterBottleSplashEvent`** (`f97bb11e4b`, #8622, added before the first 1.19.3 build): extends
  `PotionSplashEvent` for splash water bottles, which since 1.19.3 also extinguish entities. It has
  `getToDamage()` (water-sensitive entities), `damageAsWaterSensitive` /
  `doNotDamageAsWaterSensitive`, `getToRehydrate()` (axolotls) and `getToExtinguish()`.
- **`BlockExplodeEvent#getExplodedBlockState()`** (`c1bca9ad34`, #6818): a captured, unplaced
  `BlockState` of the block that caused the explosion (bed, respawn anchor), or `null`. The event's
  `getBlock()` is only the block at the origin.
- **`VehicleBlockCollisionEvent#getVelocity()`** (`fa42c68b73`, #8457): the vehicle's velocity before
  the collision. The constructor without a velocity is deprecated.
- **`EntityInsideBlockEvent`** (`20549ff2d7`, #8629) now also fires for big dripleaf, frogspawn and
  powdered snow.
- **`ProjectileCollideEvent` is deprecated** (`8e83c3c7b4`, #8678): use `ProjectileHitEvent` and
  check `getHitEntity()`.
- **`UnknownCommandEvent`** (`f9dc371fd8`, #8232): fixes issue #8225 (the event was only fired when
  the console used an unknown command) and #8329 (a configured no-permission message came back
  different). The deprecated `UnknownCommandEvent(CommandSender, String, String)` constructor was
  removed.
- **`PlayerDeathEvent`** (`1845cec507`, #8656): `setDeathMessage(null)` now stores `null` instead of
  an empty component, so no empty death message is broadcast.
- **`PreCreatureSpawnEvent`** (`567ff90111`, #8790) no longer clones the location passed to its
  constructor (the caller already creates a new one).
- **Prepare result events** (`1c535f96ac`, #8672): upstream added
  `org.bukkit.event.inventory.PrepareInventoryResultEvent` in this release. Paper's
  `com.destroystokyo.paper.event.inventory.PrepareResultEvent` now extends it (and uses its handler
  list), and Paper marks the upstream class `@Deprecated` in favour of `PrepareResultEvent` with
  `@Warning(false)`, so listening to it does not log a deprecation warning.

## Blocks, world and items

- **`Tag.ITEMS_NON_FLAMMABLE_WOOD`** (`eeeb8d5adc`, #8648): Minecraft 1.19.3 turned
  `non_flammable_wood` into an item-only tag, so Paper adds the item tag constant; the block tag
  `Tag.NON_FLAMMABLE_WOOD` was removed.
- **`Material#isFuel()`** (`bb05fcf4ca`, #8843): returns `true` for the new bamboo blocks and
  hanging signs.
- **`ChunkSnapshot` biome getter** (`812efd3826`, #8639): the `y` parameter is world height
  (min to max), not 0 to 15, and the javadoc says so.

## Text and utilities

- **`NamespacedKey#equals` accepts any Adventure `Key`** (`ed44f69c9b`, #8919):
  `new NamespacedKey("test", "key").equals(Key.key("test", "key"))` is now `true` both ways, and
  `hashCode()` matches Adventure's, so mixed sets and maps work.
- **`Tick#addTo` and `Tick#between` fixed** (`39aef524ee`, #8824): they caused a
  `StackOverflowError`. See [Tick](/laminate/changes/1.19.2/tick-temporal-unit/).
- Experimental API is marked `@ApiStatus.Experimental` (`c7c3cf1dd7`, #8628, before the first 1.19.3
  build).

## Housekeeping (no API surface change)

- Javadoc: `damageItemStack` (`ddc0a99f52`, #8878), `Hoglin` conversion time (`ddd8745d14`, #8734),
  `PiglinBarterEvent` (`b1b19b67f2`, #8795), Adventure documentation links (`88367398d9`,
  `e2b8e6b548`, #8912).
- Build and tests: tests moved to Mockito (`afe633df08`, #8848); ForgeFlower update
  (`a172880e7d`).
