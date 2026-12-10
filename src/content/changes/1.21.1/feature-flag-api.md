---
title: "New FeatureFlag API tells whether items, blocks and entities are enabled in a world"
summary: "Item, block and entity types, potion types and menu types now implement FeatureDependant (requiredFeatures()), and worlds implement FeatureFlagSetHolder (getFeatureFlags(), isEnabled(...)), replacing the isEnabledByFeature methods."
version: "1.21.1"
build: 69
date: 2024-09-07
type: added
breaking: false
areas: [world, datapacks, items, blocks, entities]
classes:
  - io.papermc.paper.world.flag.FeatureDependant
  - io.papermc.paper.world.flag.FeatureFlagSetHolder
  - org.bukkit.FeatureFlag
  - org.bukkit.World
  - org.bukkit.inventory.ItemType
  - org.bukkit.block.BlockType
  - org.bukkit.entity.EntityType
  - org.bukkit.inventory.MenuType
prs: [8952, 11377]
commits: ["925c3b9d2b", "426f9924a5", "61fe23cd08", "acdd6d35ad"]
---

## What changed
Experimental content (for example the 1.21 "bundle" or "trade rebalance" features) only exists in
worlds whose data packs enable the matching feature flag. Paper added a general API to ask which
flags something needs and which flags a world has.

## Before
Each type had its own check, for example `Material#isEnabledByFeature(World)`,
`EntityType#isEnabledByFeature(World)` or `DataPackManager#isEnabledByFeature(ItemType, World)`.

## Now
- `io.papermc.paper.world.flag.FeatureDependant` with `Set<FeatureFlag> requiredFeatures()`,
  implemented by `ItemType`, `BlockType`, `EntityType`, `PotionType` and `MenuType` (build 97).
  Enchantments are data-driven and therefore not feature-dependent (PR 11377).
- `io.papermc.paper.world.flag.FeatureFlagSetHolder` with `Set<FeatureFlag> getFeatureFlags()` and
  `boolean isEnabled(FeatureDependant)`, implemented by `World` (through `WorldInfo`).
- `FeatureFlag.ALL_FLAGS`: an Adventure `Index<Key, FeatureFlag>` of all known flags.
- Deprecated for removal: `isEnabledByFeature(World)` on `Material`, `EntityType`, `ItemType` and
  `BlockType`. `UnsafeValues#getFeatureFlag(NamespacedKey)` was removed.

Both new interfaces are `@ApiStatus.Experimental`.

## How to use
```java
EntityType type = EntityType.ARMADILLO;
if (!world.isEnabled(type)) {
    sender.sendMessage(Component.text(type.getKey() + " is not enabled in " + world.getName()));
    return;
}
world.spawnEntity(location, type);
```

## Migration
Replace `material.isEnabledByFeature(world)` with `world.isEnabled(material.asItemType())` (or
`asBlockType()`), and `entityType.isEnabledByFeature(world)` with `world.isEnabled(entityType)`.
