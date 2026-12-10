---
title: "New item data components in 26.3: sign text, mob visibility, villager food, attack and interact animations"
summary: "DataComponentTypes gains SIGN_TEXT_FRONT/BACK, MOB_VISIBILITY, VILLAGER_FOOD, ATTACK_ANIMATION, INTERACT_ANIMATION, WAXED, CUSHION_COLOR and PROVIDES_POTTERY_PATTERN; SWING_ANIMATION and MAP_COLOR were removed."
version: "26.3"
build: 1
date: 2026-09-15
type: changed
breaking: true
areas: [data-components, items]
classes:
  - io.papermc.paper.datacomponent.DataComponentTypes
  - io.papermc.paper.datacomponent.item.SignText
  - io.papermc.paper.datacomponent.item.MobVisibility
  - io.papermc.paper.datacomponent.item.VillagerFood
  - io.papermc.paper.datacomponent.item.SwingAnimation
  - io.papermc.paper.datacomponent.item.MapItemColor
  - io.papermc.paper.block.pot.PotPatternType
  - org.bukkit.inventory.meta.MapMeta
commits: ["2307f8f477", "0f0cb00e6d"]
---

## What changed
Minecraft 26.3 added, renamed and removed several item data components. Paper's
`DataComponentTypes` follows.

## Now
New component types:

| Constant | Value type | Notes |
| --- | --- | --- |
| `SIGN_TEXT_FRONT`, `SIGN_TEXT_BACK` | `SignText` | `lines()`, `color()`, `hasGlowingText()`; build with `SignText.signText()` or `SignText.signText(List<? extends ComponentLike>)` |
| `MOB_VISIBILITY` | `MobVisibility` | `MobVisibility.mobVisibility(RegistryKeySet<EntityType> targetingEntityTypes, float visibility)` |
| `VILLAGER_FOOD` | `VillagerFood` | `VillagerFood.villagerFood(int nutrition)` |
| `ATTACK_ANIMATION`, `INTERACT_ANIMATION` | `SwingAnimation` | `type()` (`NONE`, `WHACK`, `STAB`) and `duration()`; duration may now be 0 |
| `WAXED` | non-valued | |
| `CUSHION_COLOR` | `DyeColor` | |
| `PROVIDES_POTTERY_PATTERN` | `PotPatternType` | new `io.papermc.paper.block.pot.PotPatternType` registry type, constants in `PotPatternTypes` |

`SignText.Builder` has `lines(List)`, `line(int, ComponentLike)` (throws
`IndexOutOfBoundsException` for a missing line), `color(DyeColor)` and `hasGlowingText(boolean)`.
During the release, `SignText.signText(List)` was changed to return a built `SignText` instead
of a builder, and `filteredLines()` and `Builder#addLine(...)` were removed (build 4).

`DataComponentTypeKeys` also lists `BLOCK_TRANSFORMER`, `BREWING_FUEL`, `COMPOSTABLE` and
`COOKING_FUEL`, which do not have `DataComponentTypes` constants yet.

**Removed:** `DataComponentTypes.SWING_ANIMATION`, `DataComponentTypes.MAP_COLOR` and the
`MapItemColor` interface (maps no longer have a color). `MapMeta#hasColor()`, `getColor()` and
`setColor(Color)` are deprecated and now return `false`/`null` or do nothing.

## How to use
```java
ItemStack sign = ItemStack.of(Material.OAK_SIGN);
sign.setData(DataComponentTypes.SIGN_TEXT_FRONT, SignText.signText()
    .line(0, Component.text("Welcome"))
    .color(DyeColor.BLUE)
    .hasGlowingText(true)
    .build());

ItemStack spear = ItemStack.of(Material.IRON_SPEAR);
spear.setData(DataComponentTypes.ATTACK_ANIMATION, SwingAnimation.swingAnimation()
    .type(SwingAnimation.Animation.STAB)
    .duration(8)
    .build());
```

## Migration
- `DataComponentTypes.SWING_ANIMATION` → `ATTACK_ANIMATION` or `INTERACT_ANIMATION`; both use
  the same `SwingAnimation` value type, so only the constant changes.
- Remove uses of `MAP_COLOR` / `MapItemColor` and `MapMeta` colors; they have no effect in 26.3.
