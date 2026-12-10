---
title: "Hiding tooltip parts now goes through the tooltip_display data component"
summary: "Minecraft 1.21.5 removed the per-component show_in_tooltip flags; the ShownInTooltip interface, the Unbreakable value type and the HIDE_TOOLTIP / HIDE_ADDITIONAL_TOOLTIP components are gone, replaced by DataComponentTypes.TOOLTIP_DISPLAY."
version: "1.21.5"
build: 1
date: 2025-04-12
type: changed
breaking: true
areas: [data-components, items]
classes:
  - io.papermc.paper.datacomponent.item.TooltipDisplay
  - io.papermc.paper.datacomponent.DataComponentTypes
  - io.papermc.paper.datacomponent.item.ShownInTooltip
  - io.papermc.paper.datacomponent.item.Unbreakable
  - org.bukkit.inventory.ItemFlag
  - org.bukkit.inventory.meta.components.JukeboxPlayableComponent
commits: ["f00727c57e"]
---

## What changed
In Minecraft 1.21.5 individual item components no longer carry their own "show in tooltip"
flag. Instead one `minecraft:tooltip_display` component lists which components are hidden, or
hides the whole tooltip. Paper's data component API followed: the `ShownInTooltip` mixin
interface was deleted, so every component that used it (`DyedItemColor`, `ItemEnchantments`,
`ItemArmorTrim`, `ItemAttributeModifiers`, `JukeboxPlayable`, `ItemAdventurePredicate`,
`Unbreakable`, ...) lost its `showInTooltip()` getter and builder method.

## Before
```java
// 1.21.4
item.setData(DataComponentTypes.UNBREAKABLE, Unbreakable.unbreakable(false)); // hidden
item.setData(DataComponentTypes.DYED_COLOR, DyedItemColor.dyedItemColor(Color.RED, false));
item.setData(DataComponentTypes.HIDE_TOOLTIP);
```

## Now
- `DataComponentTypes.TOOLTIP_DISPLAY` is a `Valued<TooltipDisplay>`. `TooltipDisplay` has
  `boolean hideTooltip()` and `Set<DataComponentType> hiddenComponents()`, built with
  `TooltipDisplay.tooltipDisplay().hideTooltip(boolean).addHiddenComponents(DataComponentType...)`
  or `.hiddenComponents(Set<DataComponentType>)`.
- `DataComponentTypes.UNBREAKABLE` is now a `NonValued` type; the `Unbreakable` interface was removed.
- `DataComponentTypes.HIDE_TOOLTIP` and `HIDE_ADDITIONAL_TOOLTIP` were removed.
- Convenience factories lost their boolean: `DyedItemColor.dyedItemColor(Color)`,
  `ItemEnchantments.itemEnchantments(Map)`; `ItemArmorTrim.itemArmorTrim(ArmorTrim, boolean)` was removed.
- `ItemFlag.HIDE_ITEM_SPECIFICS` (an alias of `HIDE_ADDITIONAL_TOOLTIP`) was removed and
  `ItemFlag.HIDE_ADDITIONAL_TOOLTIP` is deprecated, because it cannot express individually hidden components.
- `JukeboxPlayableComponent#isShowInTooltip` / `setShowInTooltip` are deprecated for removal and do nothing useful.

## How to use
```java
ItemStack sword = ItemStack.of(Material.DIAMOND_SWORD);
sword.setData(DataComponentTypes.UNBREAKABLE);
sword.setData(DataComponentTypes.DYED_COLOR, DyedItemColor.dyedItemColor(Color.RED));
// hide the "Unbreakable" line and the enchantment list, keep the rest of the tooltip
sword.setData(DataComponentTypes.TOOLTIP_DISPLAY, TooltipDisplay.tooltipDisplay()
    .addHiddenComponents(DataComponentTypes.UNBREAKABLE, DataComponentTypes.ENCHANTMENTS)
    .build());
```

## Migration
Replace every `showInTooltip(false)` with an entry in `TOOLTIP_DISPLAY`'s hidden components,
replace `HIDE_TOOLTIP` with `TooltipDisplay.tooltipDisplay().hideTooltip(true)`, and set
`UNBREAKABLE` with `setData(DataComponentTypes.UNBREAKABLE)` (no value). `ItemFlag`s still work
for the classic flags but are translated to the new component internally.
