---
title: "Smaller API changes in 1.21.5"
summary: "Getters, small additions, deprecations, fixes and documentation changes in Paper 1.21.5 that do not need their own page."
version: "1.21.5"
build: 1
date: 2025-04-12
type: added
breaking: true
roundup: true
areas: [entities, players, blocks, items, world, events, inventory, registry, commands, plugins, text, particles, scoreboard, recipes, misc]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.LivingEntity
  - org.bukkit.entity.Armadillo
  - org.bukkit.entity.Villager
  - org.bukkit.block.Block
  - org.bukkit.block.BlockState
  - org.bukkit.World
  - org.bukkit.WorldCreator
  - org.bukkit.GameRule
  - org.bukkit.MusicInstrument
  - org.bukkit.inventory.InventoryView
  - org.bukkit.inventory.meta.PotionMeta
  - io.papermc.paper.datacomponent.item.PotionContents
  - org.bukkit.inventory.EquipmentSlot
  - org.bukkit.EntityEffect
  - org.bukkit.Tag
  - org.bukkit.tag.DamageTypeTags
  - org.bukkit.UnsafeValues
  - org.bukkit.inventory.SmithingTrimRecipe
  - com.destroystokyo.paper.util.VersionFetcher
  - io.papermc.paper.command.brigadier.CommandRegistrationFlag
  - com.destroystokyo.paper.MaterialTags
prs: [12332, 12445, 12429, 12344, 12446, 12476, 12488, 12489, 12492, 12031, 12499, 12216, 12193, 12507, 12508, 12510, 12390, 12520, 12559, 12502, 12204, 12581, 12580, 12570, 12415, 12608, 12672, 12421]
commits: ["f00727c57e", "4511edb849", "1b889688a5", "ae512811db", "dcb755acc6", "121a7bf4eb", "33e8928f53", "a55345f991", "89cdcba573", "a820bdaeb9", "3409e2d73f", "952338b33e", "1db3785307", "02d20ff7eb", "a7a76c8fc7", "a74400d92c", "0e9b94d533", "835b955913", "b9b3cd652e", "ec421715ed", "d637ae85dd", "2bd84f6f0e", "42a2a6c2b5", "7171d29985", "ce0fa4c438", "fa360aa836", "a3909f5486", "7774243d11", "220b57add4", "b9d6ba243c", "3527ccdf2e", "39203a65e0", "a1b30587d9"]
---

## Entities and players
- `Entity#isTrackedBy(Player)`: whether the player currently tracks (receives updates for) the entity (build 8, PR 12332).
- `Armadillo#getState()` (new enum `Armadillo.State`: `IDLE`, `ROLLING`, `SCARED`, `UNROLLING`), `rollUp()` and `rollOut()` (build 45, PR 12031).
- `Villager#updateDemand()` recalculates trade demand (demand is stored per offer), `Villager#restock()` resets offer uses and fires `VillagerReplenishTradeEvent` per offer (build 109, PR 12608).
- `setInvisible`/`isInvisible` now live only on `Entity`; the `LivingEntity` overrides were removed (source compatible, the methods are inherited).
- `Entity#isInBubbleColumn()`, `isInWaterOrRain()`, `isInWaterOrBubbleColumn()`, `isInWaterOrRainOrBubbleColumn()` are deprecated; bubble columns count as water, so use `isInWater()` / `isInRain()`.
- `Player#getBedSpawnLocation()` override was removed; the `OfflinePlayer` default delegates to `getRespawnLocation()`.
- `HumanEntity#closeInventory()`, `Player#kick(Component)`, `Player#sendBlockChanges(Collection, boolean)`, `SkeletonHorse#isTrap/setTrap`, `Bell#ring(...)` and the `Scoreboard#registerNewObjective` overloads became default methods delegating to the full overload.
- `EquipmentSlot.SADDLE` and `EquipmentSlotGroup.SADDLE` for the new saddle slot (pigs, horses, striders).
- `EntityEffect.DROWN_PARTICLES` and `BREAK_EQUIPMENT_SADDLE`; `SHIELD_BLOCK` and `SHIELD_BREAK` are deprecated for removal (replaced by the `blocks_attacks` component).
- `EntityDamageEvent.DamageCause.DRAGON_BREATH` is deprecated: vanilla never uses it, dragon breath damage reports `ENTITY_ATTACK`.
- `EntityTransformEvent` no longer throws `NoSuchElementException` when a slime splits into zero slimes (build 62, PR 12510).
- `EndermanEscapeEvent` javadoc fixes: cancelling does not remove innate immunities; the `DROWN` reason covers damage from rain and drowning (build 97, PR 12570).
- Nullability fixes on `Player#retrieveCookie`, `sendSignChange(..., String[] ...)` and `addResourcePack(..., byte[] hash, ...)` (build 87, PR 12204).
- Javadoc: `Player#listPlayer` exceptions (PR 12488) and `PlayerDeathEvent` "soulbound" example now uses the persistent data container instead of lore (PR 12421).

## Blocks and world
- `Block#isSuffocating()` and `BlockState#isSuffocating()` (build 34, PR 12445).
- `WorldCreator#bonusChest(boolean)` / `bonusChest()` and `World#hasBonusChest()` (build 15, PR 12344).
- `GameRule` implements `FeatureDependant`, so `world.isEnabled(gameRule)` (`FeatureFlagSetHolder#isEnabled`) tells whether a game rule from an experimental feature is available (build 12, PR 12429).
- New game rules `GameRule.ALLOW_FIRE_TICKS_AWAY_FROM_PLAYER` and `TNT_EXPLODES`.
- `Server#getMap(int)` no longer throws a `NullPointerException` before worlds are loaded (build 42, PR 12492).
- `MaterialTags.ENCHANTABLE` now contains `MACE` (build 35, PR 12476).
- `Raid#getId()` is deprecated for removal (it is an internal value and returns -1 for raids without one).
- Javadoc: `BlockType#isOccluding` no longer links to the wiki (PR 12446).

## Items and inventories
- `PotionMeta#getAllEffects()` / `computeEffectiveColor()` and `PotionContents#allEffects()` / `computeEffectiveColor()`: base potion plus custom effects, and the colour the client would render (build 65, PR 12390).
- `InventoryView#getMenuType()` (experimental): the `MenuType` of the open view, or `null` for entity inventories such as the player's own or a horse's (build 54, PR 12193).
- `SmithingTrimRecipe` now takes the `TrimPattern` explicitly: new constructors `(NamespacedKey, RecipeChoice, RecipeChoice, RecipeChoice, TrimPattern[, boolean])` and `getTrimPattern()`; the old constructors guess the pattern from the template and are deprecated for removal.
- `Material#isEmpty()` is deprecated, use `isAir()`.
- `ItemStack#asHoverEvent(UnaryOperator)` and `ItemFactory#asHoverEvent(ItemStack, UnaryOperator)` document that they throw `IllegalArgumentException` when the amount is not between 1 and 99; `displayName()` notes that its hover event follows the same rules (build 53, PR 12216).
- `ItemMeta` can-place-on / can-break methods now point to `DataComponentTypes.CAN_PLACE_ON` / `CAN_BREAK` in their deprecation notes (PR 12559).
- `UnsafeValues#serializeStack(ItemStack)` / `deserializeStack(Map)`. `ConfigurationSerializable#serialize` is now `@ApiStatus.OverrideOnly` (call it through `ConfigurationSerialization`), and item deserialization accepts a `components` entry that comes back from a config as a section instead of a `Map` (build 20).
- Javadoc: off-hand swaps through `InventoryClickEvent#getHotbarButton` (PR 12489).

## Events
- `FoodLevelChangeEvent(HumanEntity, int)` and `PlayerAdvancementDoneEvent(Player, Advancement)` constructors are deprecated for removal.
- Many Bukkit event classes were cleaned up: protected fields in `BlockPlaceEvent` and `BlockFromToEvent` were renamed from `cancel` to `cancelled`, and constructors were marked `@ApiStatus.Internal`. Only subclasses that touch these fields are affected.

## Tags and registries
- `Tag` constants are now generated. Item tags that were missing the `ITEMS_` prefix were renamed: `CLUSTER_MAX_HARVESTABLES`, `FREEZE_IMMUNE_WEARABLES` and `IGNORED_BY_PIGLIN_BABIES` became `ITEMS_CLUSTER_MAX_HARVESTABLES`, `ITEMS_FREEZE_IMMUNE_WEARABLES` and `ITEMS_IGNORED_BY_PIGLIN_BABIES` (old names removed). `DRIPSTONE_REPLACEABLE`, `DEAD_BUSH_MAY_PLACE_ON` and `ITEMS_NOTE_BLOCK_TOP_INSTRUMENTS` are deprecated for `DRIPSTONE_REPLACEABLE_BLOCKS`, `DRY_VEGETATION_MAY_PLACE_ON` and `ITEMS_NOTEBLOCK_TOP_INSTRUMENTS`.
- `DamageTypeTags.BYPASSES_COOLDOWN` was removed (vanilla no longer has the tag); `IS_MACE_SMASH` is deprecated for `MACE_SMASH`.
- `MusicInstrument#getDuration()`, `getRange()`, `description()` and `getSound()` (build 100, PR 12415).
- `MemoryKey` gained constants such as `ATE_RECENTLY`, `DANGER_DETECTED_RECENTLY`, `IS_PANICKING`, `SNIFFER_DIGGING` and `VISIBLE_ADULT_PIGLIN_COUNT`.

## Commands and text
- `CommandRegistrationFlag.SERVER_ONLY` keeps a Brigadier command out of the tree sent to clients. The enum is `@ApiStatus.Internal` and used through `Commands#registerWithFlags`, so treat it as unstable (build 70, PR 12520).
- The `/version` command was rewritten with Brigadier. `VersionFetcher#getVersionMessage()` (no argument) is the new method to implement; `getVersionMessage(String)` is deprecated and delegates to it. `org.bukkit.command.defaults.VersionCommand` is deprecated for removal (build 86, PR 12502).
- The Bukkit `/help` command and `FormattedCommandAlias` error now use Adventure components instead of `ChatColor` (builds 57-58, PRs 12507, 12508).
- Adventure updated to 4.21.0 (build 46, PR 12499).

## Plugins and build
- `PluginClassLoader` adds the plugin name to "zip file closed" errors (build 96, PR 12580).
- The legacy `LibraryLoader` (`libraries:` in `plugin.yml`) reads the central repository URL from the `PAPER_DEFAULT_CENTRAL_REPOSITORY` environment variable or the `org.bukkit.plugin.java.LibraryLoader.centralURL` system property (build 114).
- Pull request builds of the API and dev bundle are published to the Paper repository (PR 12672); javadoc link fixes for Log4j and `@link` formatting (PR 12581) and general javadoc fixes.
