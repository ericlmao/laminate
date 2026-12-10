---
title: "Smaller API changes in 1.16.4"
summary: "Villager resetOffers, merchant ignore-discounts, lightning flashes, hurt direction, clearActiveItem, zombie door breaking, boat and minecart materials, item spawners, sendable Title objects, tile entities by predicate, toHighestLocation(HeightMap), multi-release plugin jars and several fixes."
version: "1.16.4"
build: 256
date: 2020-11-03
type: added
breaking: true
areas: [entities, inventory, world, blocks, events, players, plugins, text, recipes, misc]
classes:
  - org.bukkit.entity.AbstractVillager
  - org.bukkit.inventory.MerchantRecipe
  - org.bukkit.entity.LightningStrike
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Zombie
  - org.bukkit.entity.Boat
  - org.bukkit.entity.Minecart
  - org.bukkit.block.CreatureSpawner
  - org.bukkit.Chunk
  - org.bukkit.Location
  - org.bukkit.World
  - com.destroystokyo.paper.Title
  - com.destroystokyo.paper.event.entity.SkeletonHorseTrapEvent
  - com.destroystokyo.paper.event.player.IllegalPacketEvent
  - org.bukkit.event.player.PlayerBedEnterEvent
  - org.bukkit.inventory.PlayerInventory
  - org.bukkit.inventory.ShapelessRecipe
  - org.bukkit.plugin.java.PluginClassLoader
  - com.destroystokyo.paper.utils.UnsafeUtils
prs: [4728, 4770, 4825, 4867, 4913]
commits: ["e792da723a", "becb478cd5", "5b123cd1d5", "f842ed1f61", "a162213b24", "1c63aff6d9", "7263cbca77", "0081e8ef81", "fd33bcee19", "4729e6b906", "f15abda562", "9a129fa99a", "3dc82c2008", "5fc07bd634", "3fdeba1f5c", "de31e8c709", "cab361600b", "0bdfb01589", "a5201ac989", "2b312dfbe2", "1c2571224e", "b4000b01a7", "4b37929208", "4a7962cd13", "7878e3bc24", "b63c890ec2", "05af2837cd", "4740bd6c89"]
roundup: true
---

## Entities

- `AbstractVillager#resetOffers()` clears and regenerates a villager's trades. (1c63aff6d9)
- `LightningStrike#getFlashCount()` / `setFlashCount(int)` (number of flashes before the bolt
  disappears, 1 to 3 by default) and `getLifeTicks()` / `setLifeTicks(int)` (how long the current
  flash keeps dealing damage). (4729e6b906)
- `LivingEntity#getHurtDirection()` / `setHurtDirection(float)` read and set the entity's internal
  hurt direction value. (cab361600b)
- `LivingEntity#clearActiveItem()` interrupts the current item use (eating, drawing a bow,
  blocking with a shield). (fd33bcee19)
- `Zombie#canBreakDoors()` / `setCanBreakDoors(boolean)`. (4a7962cd13)
- `Boat#getBoatMaterial()` and `Minecart#getMinecartMaterial()` return the item `Material` that
  matches the vehicle (for example `Material.SPRUCE_BOAT`, `Material.HOPPER_MINECART`). (b4000b01a7)
- `SkeletonHorseTrapEvent#getEligibleHumans()` lists the players close enough to trigger the
  trap; a new constructor takes that list. (9a129fa99a)

## Inventory and recipes

- `MerchantRecipe#shouldIgnoreDiscounts()` / `setIgnoreDiscounts(boolean)` and a new constructor
  with an `ignoreDiscounts` flag make a trade ignore all price discounts. (becb478cd5)
- `ShapelessRecipe#addIngredient(ItemStack)` (a Paper helper) now uses the stack's amount instead
  of always `1`. (7878e3bc24)
- `PlayerInventory#getItem(EquipmentSlot)` is annotated `@Nullable`. (4740bd6c89)

## Blocks and world

- `CreatureSpawner#setSpawnedItem(ItemStack)` turns a spawner into an item spawner
  (`EntityType.DROPPED_ITEM`); the spawn count is the number of stacks, not items. (b63c890ec2)
- `Chunk#getTileEntities(Predicate<Block> blockPredicate, boolean useSnapshot)` returns only the
  tile entities whose block matches, avoiding snapshots of everything else. (0bdfb01589)
- `Location#toHighestLocation(HeightMap)` was added using Bukkit's `HeightMap`, and
  `toHighestLocation(HeightmapType)` (Paper's older enum) is deprecated. The no-argument
  `toHighestLocation()` now uses `HeightMap.WORLD_SURFACE` instead of
  `HeightmapType.LIGHT_BLOCKING`, which can return a different Y (for example above glass).
  (a162213b24)
- The callback variants of `World#getChunkAtAsync` now log exceptions thrown by the callback
  instead of swallowing them. (f842ed1f61)

## Events and players

- `PlayerBedEnterEvent.BedEnterResult.OBSTRUCTED` was added for beds the player cannot use
  because they are obstructed. (2b312dfbe2)
- `IllegalPacketEvent` is deprecated: the server no longer fires it. (3dc82c2008)
- `com.destroystokyo.paper.Title` gained `send(Player)`, `send(Collection<? extends Player>)`,
  `send(Player[])` and `broadcast()`. (5fc07bd634)

## Plugins

- Plugin jars are opened as multi-release jars on Java 9+, so classes under
  `META-INF/versions/<n>/` are used on matching Java versions. (f15abda562)
- `com.destroystokyo.paper.utils.UnsafeUtils` (a `sun.misc.Unsafe` accessor) was removed from the
  API. (de31e8c709)

## Misc

- `/plugins` lists a plugin's `provides` right after its name again. (0081e8ef81)
- Javadoc fixes in `World`, `AreaEffectCloud`, `Player` and `ItemStack`. (4b37929208)
- Update to the latest upstream Bukkit/CraftBukkit/Spigot (e792da723a); automatic patch rebuilds
  (5b123cd1d5, 7263cbca77, 3fdeba1f5c, a5201ac989, 1c2571224e); better `AnnotationTest` output
  (05af2837cd). No API changes.
