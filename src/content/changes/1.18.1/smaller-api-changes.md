---
title: "Smaller API changes in Paper 1.18.1"
summary: "Item entity health, dolphin state, sculk sensor range, block data minimums, furnace fuel checks, copper and deepslate MaterialTags, STRUCTURE_TYPE registry, GameEvent tags, deprecations for PlayerProfile setters and getLog4JLogger, and nullability fixes."
version: "1.18.1"
build: 68
date: 2021-12-10
type: added
breaking: false
roundup: true
areas: [entities, blocks, items, inventory, registry, events, plugins, text, misc]
classes:
  - org.bukkit.entity.Item
  - org.bukkit.entity.Dolphin
  - org.bukkit.entity.AbstractSkeleton
  - org.bukkit.block.SculkSensor
  - org.bukkit.block.data.Levelled
  - org.bukkit.block.data.type.Candle
  - org.bukkit.block.data.type.Leaves
  - org.bukkit.inventory.FurnaceInventory
  - org.bukkit.inventory.Inventory
  - org.bukkit.Registry
  - org.bukkit.StructureType
  - org.bukkit.Tag
  - org.bukkit.Nameable
  - com.destroystokyo.paper.MaterialTags
  - com.destroystokyo.paper.profile.PlayerProfile
  - io.papermc.paper.chat.ChatRenderer
  - io.papermc.paper.event.entity.EntityLoadCrossbowEvent
  - org.bukkit.plugin.Plugin
  - org.spigotmc.CustomTimingsHandler
prs: [6514, 7102, 6443, 6790, 7181, 7141, 7174, 6400, 6439, 7120, 7471, 5739, 7055, 7392, 7205, 6842, 7076, 7096, 7227, 7500]
commits: ["8a21c1742b", "a058ac05d8", "75f4cb074a", "392acfdaa4", "b757019dc5", "329912b816", "3d9385e665", "2be9beb5dc", "9490475b02", "f5b9e07a2a", "92c777d393", "128691a963", "2a4aef3d97", "686bbd33d4", "0a9602c412", "9567753460", "04a337af59", "874532613c", "8f65f378ce", "f1db23e47f", "1c779c2d2e", "df8d28a450", "58c41d0f60", "e9947f8145"]
---

## Entities

- **Item entity health** (`8a21c1742b`, #6514): `Item#getHealth()` / `setHealth(int)`. Dropped items
  have 5 health by default; setting 0 or less runs the item's normal "on destroy" behaviour.
- **Dolphin state** (`a058ac05d8`, #7102): `Dolphin#getMoistness()` / `setMoistness(int)` (below 0 the
  dolphin starts taking damage), `hasFish()` / `setHasFish(boolean)`, and `getTreasureLocation()` /
  `setTreasureLocation(Location)` for the treasure it leads players to after being fed.
- **`shouldBurnInDay()` / `setShouldBurnInDay(boolean)` moved from `Skeleton` to `AbstractSkeleton`**
  (`75f4cb074a`, #7120), so strays and wither skeletons have them too. Calls on `Skeleton` still work.
- **`EntityLoadCrossbowEvent`** (`686bbd33d4`, #5739): the server now resends the player's open container
  when the event is cancelled (or loading fails), so the javadoc note asking plugins to call `updateInventory()` was
  removed.

## Blocks and inventories

- **Sculk sensor range** (`392acfdaa4`, #6443): `SculkSensor#getListenerRange()` /
  `setListenerRange(int)`.
- **Block data bounds** (`b757019dc5`, #6790): `Levelled#getMinimumLevel()`,
  `Candle#getMinimumCandles()`, `Leaves#getMinimumDistance()` and `getMaximumDistance()`, matching the
  existing `getMaximum...` methods.
- **`FurnaceInventory#isFuel(ItemStack)` and `canSmelt(ItemStack)`** (`329912b816`, #7181): whether an
  item is a fuel, or can be smelted, in this furnace type (furnace, blast furnace or smoker).
- **Nullability of `ItemStack[]` contents** (`0a9602c412`, #7055): `Inventory#getContents()`,
  `setContents`, `getStorageContents()`, `setStorageContents`, `PlayerInventory#getArmorContents()`,
  `getExtraContents()` and `CraftingInventory#getMatrix()`/`setMatrix` are annotated
  `@Nullable ItemStack @NotNull []`: the array is never null, its elements can be.

## Tags and registries

- **Copper `MaterialTags`** (`3d9385e665`, #7141): `COPPER_BLOCKS`, `FULL_COPPER_BLOCKS`,
  `CUT_COPPER_BLOCKS`, `CUT_COPPER_STAIRS`, `CUT_COPPER_SLABS`, `WAXED_COPPER_BLOCKS`,
  `UNWAXED_COPPER_BLOCKS`, and the oxidation stages `UNAFFECTED_COPPER_BLOCKS`,
  `EXPOSED_COPPER_BLOCKS`, `WEATHERED_COPPER_BLOCKS`, `OXIDIZED_COPPER_BLOCKS`.
- **`MaterialTags.DEEPSLATE_ORES`** (`2be9beb5dc`, #7174).
- **`Registry.STRUCTURE_TYPE`** (`9490475b02`, #6400): `StructureType` now implements `Keyed`
  (`getKey()` returns `minecraft:<name>`), and the registry looks structure types up by key.
- **GameEvent tags** (`f5b9e07a2a`, #6439): `Tag.REGISTRY_GAME_EVENTS`, `Tag.GAME_EVENT_VIBRATIONS` and
  `Tag.GAME_EVENT_IGNORE_VIBRATIONS_SNEAKING`.

## Deprecations

- **`PlayerProfile#setName(String)` and `setId(UUID)`** (`92c777d393`, #7471) are
  `@Deprecated(forRemoval = true)`. The commit notes that a modifiable hash (name and id) is flawed and
  that most developers should never need these setters; create a new profile instead. The same change
  fixed Bukkit object serialization of profiles.
- **`Plugin#getLog4JLogger()`** (`128691a963`) is deprecated; use `getSLF4JLogger()`.
- **`Nameable#getCustomName()` / `setCustomName(String)`** (`04a337af59`, #7500) are deprecated in
  favour of `customName()` / `customName(Component)`. The same commit deprecated the `String`
  resource pack prompts ([details](/laminate/changes/1.18.1/resource-pack-component-prompt/)).
- **`ChatRenderer#render`** (`2a4aef3d97`) is annotated `@ApiStatus.OverrideOnly`: implement it, but
  do not call it yourself.

## Plugin loading and timings

- Files in the plugins folder whose name starts with `.` are no longer loaded as plugins, unless they
  were passed as extra plugin jars (`9567753460`, #7392).
- `CustomTimingsHandler` dropped its Java 8 `sun.reflect.Reflection` code (`874532613c`, #7096); its
  timings are now always registered under "Minecraft" as "(Deprecated API) <name>" instead of being
  attributed to the calling plugin.

## Housekeeping (no API effect)

Javadoc fixes (`8f65f378ce` for `getNearbyLivingEntities`, `f1db23e47f` for `Pathfinder`), the 1.18.1
version bump (`1c779c2d2e`), and dependency updates: checker-qual 3.21.0 and log4j-api 2.17.0
(`df8d28a450`), then log4j-api 2.17.1 (`58c41d0f60`). The log4j-api version in `paper-api` only affects
what plugins compile against, not the server's runtime version.

## Paper-MojangAPI and build

- Paper-MojangAPI dependency versions synced with paper-api. No API change. (`e9947f8145`)
