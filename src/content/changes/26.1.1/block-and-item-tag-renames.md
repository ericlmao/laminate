---
title: "Vanilla 26.1 renamed several block, item and enchantment tags"
summary: "Plant-support block tags were replaced by SUPPORTS_* / CANNOT_SUPPORT_* tags, the item tag DYEABLE and the TRADES_*_SPECIAL enchantment tags were removed, and Bukkit's Tag keeps deprecated aliases only for the renamed block tags."
version: "26.1.1"
date: 2026-04-03
type: changed
breaking: true
areas: [blocks, items, enchantments, registry]
classes:
  - org.bukkit.Tag
  - io.papermc.paper.registry.keys.tags.BlockTypeTagKeys
  - io.papermc.paper.registry.keys.tags.ItemTypeTagKeys
  - io.papermc.paper.registry.keys.tags.EnchantmentTagKeys
  - io.papermc.paper.datacomponent.DataComponentTypes
prs: []
commits: ["28f8027abb"]
---

## What changed
Minecraft 26.1 reorganised the block tags that decide what plants and other blocks can be placed
on, and removed a few item and enchantment tags. The generated tag constants follow the game, so
some constants disappeared.

## Now
Block tags renamed in `org.bukkit.Tag`; the old fields remain as deprecated aliases
(`@Deprecated(since = "26.1", forRemoval = true)`) that point at the new tag:

| Old (`Tag`) | New |
| --- | --- |
| `SNOW_LAYER_CANNOT_SURVIVE_ON` | `CANNOT_SUPPORT_SNOW_LAYER` |
| `SNOW_LAYER_CAN_SURVIVE_ON` | `SUPPORT_OVERRIDE_SNOW_LAYER` |
| `MUSHROOM_GROW_BLOCK` | `OVERRIDES_MUSHROOM_LIGHT_REQUIREMENT` (partial replacement) |
| `SMALL_DRIPLEAF_PLACEABLE` | `SUPPORTS_SMALL_DRIPLEAF` |
| `BIG_DRIPLEAF_PLACEABLE` | `SUPPORTS_BIG_DRIPLEAF` |
| `BAMBOO_PLANTABLE_ON` | `SUPPORTS_BAMBOO` |
| `DRY_VEGETATION_MAY_PLACE_ON` | `SUPPORTS_DRY_VEGETATION` |

`Tag.CARPETS` (already deprecated) is now also marked for removal.

Removed without an alias:

- `BlockTypeTagKeys`: `BAMBOO_PLANTABLE_ON`, `BIG_DRIPLEAF_PLACEABLE`, `DRY_VEGETATION_MAY_PLACE_ON`,
  `MUSHROOM_GROW_BLOCK`, `SMALL_DRIPLEAF_PLACEABLE`, `SNOW_LAYER_CANNOT_SURVIVE_ON`,
  `SNOW_LAYER_CAN_SURVIVE_ON` (use the new names above).
- `Tag.ITEMS_DYEABLE` and `ItemTypeTagKeys.DYEABLE`. The javadoc of `DataComponentTypes.DYED_COLOR`
  no longer refers to the tag. New related item tags: `ITEMS_DYES` / `DYES`, `CAT_COLLAR_DYES`,
  `WOLF_COLLAR_DYES`, `LOOM_DYES`, `CAULDRON_CAN_REMOVE_DYE`.
- `EnchantmentTagKeys.TRADES_DESERT_SPECIAL`, `TRADES_JUNGLE_SPECIAL`, `TRADES_PLAINS_SPECIAL`,
  `TRADES_SAVANNA_SPECIAL`, `TRADES_SNOW_SPECIAL`, `TRADES_SWAMP_SPECIAL`, `TRADES_TAIGA_SPECIAL`.

Many new block tags were added alongside (`SUPPORTS_CACTUS`, `SUPPORTS_CROPS`, `SUPPORTS_VEGETATION`,
`GRASS_BLOCKS`, `MOSS_BLOCKS`, `MUD`, `PREVENTS_NEARBY_LEAF_DECAY`, `ENABLES_BUBBLE_COLUMN_PUSH_UP`, ...),
plus fluid tags such as `Tag.FLUIDS_SUPPORTS_LILY_PAD`.

## Migration
- Replace the deprecated `Tag` aliases with their new names.
- Code using the removed `BlockTypeTagKeys`, `ItemTypeTagKeys.DYEABLE`, `Tag.ITEMS_DYEABLE` or the
  `TRADES_*_SPECIAL` enchantment tag keys no longer compiles. For dyeable items, check for the
  `DataComponentTypes.DYED_COLOR` component instead of the tag.
