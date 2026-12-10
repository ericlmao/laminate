---
title: "Smaller API changes in Paper 1.12.2"
summary: "Armor stand item meta, Tameable#getOwnerUniqueId, sign editor, potion effect copies, shield delay, projectile hit faces, World#getEntity(UUID), Entity#getChunk, BlockPhysicsEvent source block and many fixes."
version: "1.12.2"
build: 1205
date: 2017-09-18
type: added
breaking: false
roundup: true
areas: [entities, items, inventory, blocks, world, events, potions, players, plugins, recipes, commands, misc]
classes:
  - com.destroystokyo.paper.inventory.meta.ArmorStandMeta
  - org.bukkit.entity.Tameable
  - org.bukkit.entity.HumanEntity
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.ArmorStand
  - org.bukkit.entity.Entity
  - org.bukkit.potion.PotionEffect
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.ArmoredHorseInventory
  - org.bukkit.inventory.SaddledHorseInventory
  - org.bukkit.inventory.LlamaInventory
  - org.bukkit.event.inventory.InventoryMoveItemEvent
  - org.bukkit.event.entity.ProjectileHitEvent
  - org.bukkit.event.block.BlockPhysicsEvent
  - com.destroystokyo.paper.event.entity.EntityTeleportEndGatewayEvent
  - com.destroystokyo.paper.event.entity.EntityPathfindEvent
  - org.bukkit.World
  - org.bukkit.permissions.PermissibleBase
  - com.destroystokyo.paper.VersionHistoryManager
prs: [1154, 1158, 1040, 1035]
commits: ["09182f737d", "dcbb0f1e27", "34e91b6e40", "c6ac33816b", "5c8bd61d24", "2e423c8954", "1ae07ecf52", "708d52ca03", "2ed792d699", "e19ed02025", "5913a2cc1a", "ae79aa3436", "a1e9cd39d2", "edb9d18aed", "18c3716c49", "89a61a21ef", "094bb03a37", "ece3333123", "b02d49beaa", "efb52083b9", "ec58c208b3", "5228a4f24c", "6793fee387", "aedd155be1", "35b4136815", "d4c3e49a06", "e74e4584d6", "e67d55d00d", "e5ea4656b2", "d934dcc1e3", "73e1b3f2f0", "1d03f56bd6", "bc1804b0e4", "caec68907d", "7f12781017", "a693cb21ab", "09692269ca", "9daa9cec93", "77229ce7ab", "8595189ab6", "de3bd3f635", "4f4a4fc100", "c1cd6183f5", "e7245e68bd", "1627071d50", "14eac29ac6", "1073a39560", "5e4ae76bc3", "b8c184a4d9"]
---

## Entities

- **`ArmorStandMeta`** (`09182f737d`, `com.destroystokyo.paper.inventory.meta`): item meta for armor
  stand items with `isInvisible`, `hasNoBasePlate`, `shouldShowArms`, `isSmall`, `isMarker` and their
  setters, used when an armor stand is spawned from the item.
- **`Tameable#getOwnerUniqueId()`** (`dcbb0f1e27`, renamed from `getOwnerUUID()` in `34e91b6e40` the
  same day): the owner's UUID without loading an `OfflinePlayer` from disk, `null` if untamed.
- **`LivingEntity#getShieldBlockingDelay()` / `setShieldBlockingDelay(int)`** (`1ae07ecf52`, PR #1154):
  ticks before a raised shield starts blocking. `708d52ca03` only renumbered the patch.
- **`ArmorStand#canTick()` / `setCanTick(boolean)`** (`edb9d18aed`): turn off ticking for individual
  armor stands; the default comes from `paper.yml`.
- **`Entity#getChunk()`** (`18c3716c49`): the chunk the entity is currently in.
- **`World#getEntity(UUID)`** (`e19ed02025`): look up an entity in one world by UUID.
- **`EntityTeleportEndGatewayEvent`** (`5913a2cc1a`, issue #1124): an `EntityTeleportEvent` for
  non-player entities using an end gateway, with `getGateway()`.
- **`EntityPathfindEvent` now extends `EntityEvent`** (`ae79aa3436`) instead of `Event`; `getEntity()`
  is unchanged for callers.

## Players and inventories

- **`HumanEntity#openSign(Sign)`** (`c6ac33816b`): opens the sign editor for an already placed sign.
- **Horse inventory hierarchy follows upstream** (`89a61a21ef`): `ArmoredHorseInventory` now extends
  `AbstractHorseInventory`, `SaddledHorseInventory` is an empty sub-interface of
  `AbstractHorseInventory` (the saddle methods come from upstream), and `LlamaInventory` extends
  `SaddledHorseInventory`.
- **`InventoryMoveItemEvent#getItem()` no longer clones in the API** (`094bb03a37`, "Optimize
  Hoppers"); the server records whether `getItem()` or `setItem()` was called (public fields
  `calledGetItem` / `calledSetItem`) to choose its hopper fast path. Treat the returned stack as
  read-only and use `setItem` to change it.

## Items and potions

- **`PotionEffect#withType`, `withDuration`, `withAmplifier`, `withAmbient`, `withParticles(boolean)`,
  `withParticles(boolean, Color)`, `withColor(Color)`** (`5c8bd61d24`): return modified copies.
- **`ItemStack#getMaxItemUseDuration()`** (`2e423c8954`): ticks it takes to use the item (eat, drink,
  draw), `0` for non-items.

## Events and blocks

- **`ProjectileHitEvent#getHitBlockFace()`** (`2ed792d699`): the face of the block the projectile hit,
  or `null`.
- **`BlockPhysicsEvent#getSourceBlock()`** (`a1e9cd39d2`, PR #1364): the block whose change caused the
  physics update.
- **`PluginCommand` exceptions reach `ServerExceptionEvent` unwrapped** (`b02d49beaa`).
- **`Event#callEvent()` javadoc** (`efb52083b9`, PR #1158): returns `false` if the event was cancelled.

## Plugins and server

- **Deprecated recipe constructors warn** (`ece3333123`): creating a `ShapedRecipe` or
  `ShapelessRecipe` without a `NamespacedKey` prints a stack trace asking the author to use a static key.
- **Permissions** (`ec58c208b3`): `PermissibleBase#isPermissionSet` / `hasPermission` read the cached
  attachment info first, and attachment add/remove/recalculate methods are `synchronized`.
  `5228a4f24c` makes `SimplePluginManager#isPluginEnabled`, `enablePlugin` and `disablePlugin`
  `synchronized` to remove a deadlock risk when firing async events; `6793fee387` removes the tests
  that no longer apply.
- **ASM 6.1.1** (`aedd155be1`): event executor generation can load plugins compiled for Java 9 and 10.
- **`/version` shows the previous version** (`35b4136815`, `com.destroystokyo.paper.VersionHistoryManager`
  writes `version_history.json`); `d4c3e49a06` and `e74e4584d6` touch the version checker URL and patch
  context.
- **Short-lived profile method** (`e67d55d00d`, `e5ea4656b2`, build 1510): `PlayerProfile#complete(boolean, boolean)`
  was added and removed again in the same build. The server-side change from that work, refreshing the
  skin of a player whose profile is changed, stayed.

## Housekeeping (no API surface change)

- Update and upstream rebases: `d934dcc1e3` (1.12.2), `73e1b3f2f0` (no Eclipse compiler, JDK 9 builds),
  `1d03f56bd6`, `bc1804b0e4`, `caec68907d`, `7f12781017`, `a693cb21ab`, `8595189ab6`, `09692269ca`,
  `9daa9cec93`, `77229ce7ab` (patch context only), `de3bd3f635` and `c1cd6183f5` (Maven repository URLs).
- Javadoc: `4f4a4fc100`.
- Timings internals: `e7245e68bd`, `1627071d50`, `14eac29ac6`, `1073a39560`, `5e4ae76bc3`, `b8c184a4d9`
  (thread safety, stack corruption detection, `Timings.NULL`, Java 9+ support in the deprecated
  `CustomTimingsHandler`). `1073a39560` also makes event and command timings close via
  try-with-resources, so an exception in a listener no longer corrupts the timings stack.
