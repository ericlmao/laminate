---
title: "Smaller API changes in 1.20.5"
summary: "Damage-increase lookup by entity type, smithing recipes that keep data components, entity snapshots from strings, conduit and vault API, wolf variants, ominous bottles, and a batch of deprecations."
version: "1.20.5"
date: 2024-04-25
type: added
breaking: false
roundup: true
areas: [enchantments, recipes, entities, blocks, items, world, plugins, misc]
classes:
  - org.bukkit.enchantments.Enchantment
  - org.bukkit.inventory.SmithingRecipe
  - org.bukkit.entity.EntityFactory
  - org.bukkit.entity.Entity
  - org.bukkit.block.BlockState
  - org.bukkit.block.Conduit
  - org.bukkit.block.Vault
  - org.bukkit.block.data.type.Vault
  - org.bukkit.block.data.type.TrialSpawner
  - org.bukkit.block.spawner.SpawnerEntry
  - org.bukkit.entity.Wolf
  - org.bukkit.entity.OminousItemSpawner
  - org.bukkit.inventory.meta.OminousBottleMeta
  - org.bukkit.plugin.PluginManager
  - org.bukkit.World
commits: ["bab31b6f55", "ccf158a817", "c38f96b0e5", "abc49bf069"]
---

## Enchantments
- `Enchantment#getDamageIncrease(int level, EntityType type)`: new overload. The
  `EntityCategory` overload is deprecated for removal because 1.20.5 decides bonus damage with entity
  tags such as `Tag.ENTITY_TYPES_SENSITIVE_TO_SMITE`, which a category cannot express.
- `Enchantment#getItemTarget()` and `Enchantment#getRarity()` (with Paper's `EnchantmentRarity`)
  are deprecated for removal; vanilla no longer has enchantment targets or rarities.
- `LivingEntity#getCategory()` is deprecated for removal for the same reason.

## Recipes
- `SmithingRecipe`, `SmithingTransformRecipe` and `SmithingTrimRecipe` constructors take
  `boolean copyDataComponents` and `SmithingRecipe#willCopyDataComponents()` reports it. This is
  Paper's former "copy NBT" option renamed for data components; `willCopyNbt()` is marked obsolete.

## Entities
- `Server#getEntityFactory()` / `Bukkit.getEntityFactory()` return an `EntityFactory` whose
  `createEntitySnapshot(String)` parses the string form of an entity (as returned by
  `getAsString()`) into an `EntitySnapshot`.
- `Entity#getAsString()` and `EntitySnapshot#getAsString()` return that string form.
- `Wolf#getVariant()` / `setVariant(Wolf.Variant)` with `Registry.WOLF_VARIANT`; `Wolf.Variant`
  constants `PALE`, `SPOTTED`, `SNOWY`, `BLACK`, `ASHEN`, `RUSTY`, `WOODS`, `CHESTNUT`, `STRIPED`.
- New entity interfaces: `Armadillo`, `Bogged`, `BreezeWindCharge`, `AbstractWindCharge` and
  `OminousItemSpawner` (`getItem()`, `setItem(ItemStack)`, `getSpawnItemAfterTicks()`,
  `setSpawnItemAfterTicks(long)`). `Skeleton.SkeletonType.BOGGED` was added.

## Blocks
- `BlockState#copy(Location)` copies a block state to another location.
- `Conduit`: `isHunting()`, `getFrameBlocks()`, `getFrameBlockCount()`, `getHuntingArea()`,
  `hasTarget()`, `setTarget(LivingEntity)`.
- New `org.bukkit.block.Vault` tile state and `org.bukkit.block.data.type.Vault` block data
  (`getTrialSpawnerState()`, `setTrialSpawnerState(Vault.State)`, `isOminous()`, `setOminous(boolean)`).
- `org.bukkit.block.data.type.TrialSpawner#isOminous()` / `setOminous(boolean)`.
- `SpawnerEntry` gained an `Equipment` (equipment loot table plus per-slot drop chances) with a new
  constructor, `getEquipment()` and `setEquipment(SpawnerEntry.Equipment)`.

## Items
- `OminousBottleMeta`: `hasAmplifier()`, `getAmplifier()`, `setAmplifier(int)`.
- `ItemFlag.HIDE_STORED_ENCHANTS` was added.
- Paper's `io.papermc.paper.inventory.ItemRarity`, `ItemStack#getRarity()` and
  `Material#getItemRarity()` are deprecated for removal in favour of the Bukkit
  `org.bukkit.inventory.ItemRarity` and `ItemMeta#getRarity()`.

## World and server
- `GameRule.SPAWN_CHUNK_RADIUS` was added (vanilla's spawn-chunk radius); `World#getKeepSpawnInMemory()`
  and `setKeepSpawnInMemory(boolean)` are deprecated.
- `Registry.MAP_DECORATION_TYPE` was added and `MapCursor.Type#getKey()` returns the type's key.
- `MinecraftExperimental#value()` now returns a `MinecraftExperimental.Requires` enum
  (`UPDATE_1_21`, `BUNDLE`, `TRADE_REBALANCE`) instead of a `String`.

## Plugins
- `PluginManager#loadPlugins(File[])` loads an explicit list of plugin files.

## Deprecations without a direct replacement
`NamespacedKey#randomKey()`, `MapCanvas#setPixel(int, int, byte)`,
`EntityShootBowEvent#setConsumeItem(boolean)`, `Command#permissionMessage()` /
`permissionMessage(Component)`, `PotionBrewer#createEffect(...)`, `Effect.GUST_DUST` and
`Effect.VILLAGER_PLANT_GROW`, and the `Tag` constants `AXOLOTL_TEMPT_ITEMS`, `FOX_FOOD`,
`PIGLIN_FOOD` and `ENTITY_TYPES_DEFLECTS_ARROWS` (vanilla replaced them with the new
`ITEMS_*_FOOD` and `ENTITY_TYPES_DEFLECTS_PROJECTILES` tags).
