---
title: "Smaller API changes in Paper 1.19.2"
summary: "isUnderWater, ThrownPotion#splash, swingHand(EquipmentSlot), fake block damage from any entity, Bukkit.isTickingWorlds, elder guardian effect, tool material tags, new client options, recipe getter deprecations and plugin class loader fixes."
version: "1.19.2"
build: 112
date: 2022-08-05
type: added
breaking: false
roundup: true
areas: [entities, players, blocks, items, inventory, world, events, recipes, plugins, misc]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.ThrownPotion
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Player
  - org.bukkit.inventory.EquipmentSlot
  - org.bukkit.block.data.type.Bed
  - com.destroystokyo.paper.event.block.BlockDestroyEvent
  - org.bukkit.Bukkit
  - org.bukkit.Server
  - org.bukkit.UnsafeValues
  - org.bukkit.Fluid
  - com.destroystokyo.paper.MaterialTags
  - com.destroystokyo.paper.ClientOption
  - com.destroystokyo.paper.event.player.PlayerClientOptionsChangeEvent
  - com.destroystokyo.paper.entity.villager.Reputation
  - org.bukkit.inventory.CookingRecipe
  - org.bukkit.inventory.ShapedRecipe
  - org.bukkit.inventory.ShapelessRecipe
  - org.bukkit.inventory.StonecuttingRecipe
  - org.bukkit.event.vehicle.VehicleEntityCollisionEvent
  - com.destroystokyo.paper.event.player.PlayerLaunchProjectileEvent
  - com.destroystokyo.paper.event.entity.TurtleLayEggEvent
  - org.bukkit.plugin.java.PluginClassLoader
prs: [8454, 5840, 8349, 8316, 8382, 8455, 8458, 8456, 8477, 8049, 7595, 8258, 8608, 8453, 8498, 8027, 8385, 8335, 8417, 8484, 8506, 8250, 8263, 8291, 8244, 7719, 8390, 8539, 8068, 8573, 8249, 8261]
commits: ["b097a241c0", "4516aedb43", "f5f84ff476", "36a5f150c5", "4d52f1d247", "abe53a7eb4", "514a60647d", "eb68bd49a2", "236a29623c", "d713b47b14", "5bf259115c", "3d50709776", "2432233d24", "5f4952fbce", "476ef25d05", "b560034488", "aaf5e3997f", "ebc0f6bfb5", "6d630052fd", "f8742e26cc", "e9618f8780", "011caa4d8e", "3dcfec4499", "8a4b752fe2", "bef2c9d005", "3624637a19", "db17048325", "34777cdcbe", "f528f53e81", "f7d16f656a", "8ee344f18e", "b58c0cf14a", "f7e68091a0", "b95d4b28b8", "a15152e96a", "0118c0bd79"]
---

## Entities and players

- **`Entity#isUnderWater()`** (`b097a241c0`, #8454): whether the entity is under water, next to the
  existing `isInWater()`, `isInLava()`, `isInRain()` and related checks.
- **`ThrownPotion` extends `ThrowableProjectile`** (`4516aedb43`) and gained `void splash()`, which
  splashes the potion at its current location. `ThrowableProjectile` gives it `getItem()` /
  `setItem(ItemStack)`.
- **`LivingEntity#swingHand(EquipmentSlot hand)`** (`236a29623c`, #8456): swings the main or off
  hand; throws `IllegalArgumentException` for non-hand slots.
- **`EquipmentSlot#isHand()` and `isArmor()`** (`d713b47b14`, #8477).
- **`Player#sendBlockDamage(Location loc, float progress, int destroyerIdentity)`** (`f5f84ff476`,
  #5840): fake block-breaking progress that appears to come from the entity with that entity id.
  The existing `sendBlockDamage(Location, float)` uses the player itself.
- **`Player#showElderGuardian()` and `showElderGuardian(boolean silent)`** (`514a60647d`, #8455):
  shows the elder guardian curse effect, with or without its sound.
- **`ClientOption.ALLOW_SERVER_LISTINGS` and `ClientOption.TEXT_FILTERING_ENABLED`** (`2432233d24`,
  #7595), read with `Player#getClientOption`. `PlayerClientOptionsChangeEvent` gained
  `allowsServerListings()`, `hasAllowServerListingsChanged()`, `hasTextFilteringEnabled()`,
  `hasTextFilteringChanged()` and a `Map<ClientOption<?>, ?>` constructor; the long positional
  constructor is deprecated.
- **Villager `Reputation`** (`5f4952fbce`, #8258): backed by an `EnumMap`.
  `hasReputationSet(ReputationType)` tells whether a value is set at all. The `Reputation(Map)`
  constructor now uses the map you pass instead of copying it.

## Blocks and world

- **`BlockDestroyEvent#setWillDrop(boolean)`** (`36a5f150c5`, #8349): prevent (or force) item drops
  when a block is destroyed.
- **`org.bukkit.block.data.type.Bed#setOccupied(boolean)`** (`eb68bd49a2`, #8458).
- **`Bukkit.isTickingWorlds()` / `Server#isTickingWorlds()`** (`4d52f1d247`, #8316, typo fixes in
  `abe53a7eb4`): `true` while the server is ticking worlds. `createWorld` and `unloadWorld` now
  document that they throw `IllegalStateException` during that time; schedule world loading and
  unloading outside the tick.
- **`UnsafeValues#getBiomeKey(RegionAccessor, int, int, int)` and
  `setBiomeKey(RegionAccessor, int, int, int, NamespacedKey)`** (`5bf259115c`): read and set custom
  (datapack) biomes by key. `setBiomeKey` throws `IllegalStateException` for an unknown key.
- **`Fluid.EMPTY`** (`476ef25d05`, #8608): the "no fluid" value was missing from the enum.

## Items and recipes

- **`MaterialTags.WOODEN_TOOLS`, `STONE_TOOLS`, `IRON_TOOLS`, `GOLDEN_TOOLS`, `DIAMOND_TOOLS`,
  `NETHERITE_TOOLS`** (`3d50709776`, #8049): axe, hoe, pickaxe, shovel and sword of each tier.
- **Recipe getters that lose information are deprecated** (`b560034488`, #8453):
  `CookingRecipe#getInput()` and `StonecuttingRecipe#getInput()` (use `getInputChoice()`),
  `ShapedRecipe#getIngredientMap()` (use `getChoiceMap()`), `ShapelessRecipe#getIngredientList()`
  (use `getChoiceList()`). `ShapelessRecipe#removeIngredient` now compares with `RecipeChoice#test`
  instead of `RecipeChoice#getItemStack()`.

## Events

- **`PlayerLaunchProjectileEvent` fires for thrown tridents** (`ebc0f6bfb5`, #8027). The javadoc now
  notes it is not called for arrows; use `EntityShootBowEvent` for bows and crossbows.
- **Unused `VehicleEntityCollisionEvent` methods are deprecated for removal** (`aaf5e3997f`, #8498):
  `isPickupCancelled`, `setPickupCancelled`, `isCollisionCancelled`, `setCollisionCancelled`. They
  had no effect.
- **`TurtleLayEggEvent#setEggCount` works** (`6d630052fd`, #8385): it assigned the parameter to
  itself, so the new count was ignored.
- **Event executor fix** (`8a4b752fe2`, #8506): the ASM event executor generator used a wrong method
  descriptor in one place.
- **Failures while posting `ServerExceptionEvent`** are logged as a warning instead of printed to
  stderr (`3dcfec4499`, #8484).

## Plugins

- **Resources from `libraries` are visible** (`f8742e26cc`, #8335): `getResource` and
  `getResources` on a plugin's class loader also search the libraries loaded from `plugin.yml`.
- **`-DPaper.printStacktraceOnBadPluginClassAccess=true`** (`e9618f8780`, #8417; `011caa4d8e` logs
  it through the plugin logger): when a plugin loads a class from a plugin it does not depend on,
  the server logs a stack trace with the warning.

## Housekeeping (no API surface change)

- Version bump to 1.19.2 (`bef2c9d005`, #8250); SnakeYAML 1.33 (`b58c0cf14a`).
- Javadoc: `Inventory#removeItem` vs `removeItemAnySlot` (`3624637a19`, #8263);
  `@UndefinedNullability` is now documented (`db17048325`, #8291); `RegainReason.EATING` covers
  animals (`34777cdcbe`, #8244); `PlayerArmorStandManipulateEvent` items are air, not null
  (`f528f53e81`, #7719); `SpawnReason.EXPLOSION` wording (`f7d16f656a`, #8390); comment marker
  (`8ee344f18e`, #8539).
- Patch renumbering and renames only: `f7e68091a0` (#8068), `b95d4b28b8` (#8573).

## Paper-MojangAPI and build

- `CommandRegisteredEvent#setRawCommand(boolean)` / `isRawCommand()`: a "raw" command only uses the event's node for the command tree sent to clients, while execution keeps Bukkit's default greedy-string handling. This was the only behaviour on older Paper versions; it is now opt-in. (#8249, `a15152e96a`)
- The Paper-MojangAPI Brigadier events (`AsyncPlayerSendCommandsEvent`, `AsyncPlayerSendSuggestionsEvent`, `CommandRegisteredEvent`) are marked `@ApiStatus.Experimental` instead of `@Deprecated`, and their javadoc now says when they fire. `AsyncPlayerSendCommandsEvent` usually fires twice (async, then sync), so guard with `event.isAsynchronous() || !event.hasFiredAsync()`. (#8261, `0118c0bd79`)
