---
title: "New DataComponent API reads and writes item components directly on ItemStack"
summary: "ItemStack#getData/setData/unsetData/resetData work with typed DataComponentTypes (lore, food, consumable, equippable, tool, enchantments, ...) and immutable builders, covering every vanilla item component without going through ItemMeta."
version: "1.21.3"
build: 38
date: 2024-11-18
type: added
breaking: false
areas: [data-components, items]
classes:
  - io.papermc.paper.datacomponent.DataComponentTypes
  - io.papermc.paper.datacomponent.DataComponentType
  - io.papermc.paper.datacomponent.DataComponentBuilder
  - io.papermc.paper.datacomponent.item.ItemLore
  - io.papermc.paper.datacomponent.item.Consumable
  - io.papermc.paper.datacomponent.item.FoodProperties
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.ItemType
  - org.bukkit.Registry
prs: [10845, 11642, 11660]
commits: ["de6173b061", "751e9bd125", "9bc147178d"]
---

## What changed
Since 1.20.5 items are made of typed **data components**, but Bukkit's `ItemMeta` only covers
some of them, through per-item-type meta classes that copy the item on every read. Paper 1.21.3
added an API that maps one-to-one onto vanilla's components:

- Every vanilla component has a constant in `io.papermc.paper.datacomponent.DataComponentTypes`
  (`MAX_STACK_SIZE`, `ITEM_NAME`, `LORE`, `ENCHANTMENTS`, `FOOD`, `CONSUMABLE`, `EQUIPPABLE`,
  `TOOL`, `USE_COOLDOWN`, `DAMAGE_RESISTANT`, `GLIDER`, `ITEM_MODEL`, `DEATH_PROTECTION`,
  `CAN_PLACE_ON`, `CAN_BREAK`, `CONTAINER`, `BUNDLE_CONTENTS`, `POTION_CONTENTS` and more).
- A `DataComponentType.Valued<T>` carries a value; a `DataComponentType.NonValued` is a flag
  (`GLIDER`, `HIDE_TOOLTIP`, `HIDE_ADDITIONAL_TOOLTIP`, `INTANGIBLE_PROJECTILE`).
- Complex values are immutable interfaces in `io.papermc.paper.datacomponent.item` with builders
  (`ItemLore.lore()`, `FoodProperties.food()`, `Consumable.consumable()`, ...).
- The registry of component types is `Registry.DATA_COMPONENT_TYPE` / `RegistryKey.DATA_COMPONENT_TYPE`.

The whole API is `@ApiStatus.Experimental`.

## Before
```java
ItemStack apple = new ItemStack(Material.GOLDEN_APPLE);
ItemMeta meta = apple.getItemMeta();     // full copy of the item's data
meta.lore(List.of(Component.text("Shiny")));
apple.setItemMeta(meta);                 // written back as a whole
```
Components without an `ItemMeta` equivalent (for example `consumable` or `death_protection`)
could not be set at all.

## Now
On `ItemStack`:
- `<T> T getData(DataComponentType.Valued<T>)`, `getDataOrDefault(type, fallback)`,
  `boolean hasData(DataComponentType)`, `Set<DataComponentType> getDataTypes()`
- `setData(Valued<T>, T)`, `setData(Valued<T>, DataComponentBuilder<T>)`, `setData(NonValued)`
- `unsetData(type)`: remove the component, even if the item type has it by default
- `resetData(type)`: go back to the item type's default
- `boolean isDataOverridden(type)`: whether the stack differs from the default
- `matchesWithoutData(ItemStack other, Set<DataComponentType> exclude)` (and an overload with
  `boolean ignoreCount`): compare stacks while ignoring some components

On `ItemType`: `getDefaultData(Valued<T>)`, `hasDefaultData(type)`, `getDefaultDataTypes()`.

## How to use
```java
ItemStack totem = ItemStack.of(Material.PAPER);
totem.setData(DataComponentTypes.ITEM_NAME, Component.text("Lucky charm"));
totem.setData(DataComponentTypes.LORE, ItemLore.lore()
    .addLine(Component.text("Eat to recover", NamedTextColor.GRAY)));
totem.setData(DataComponentTypes.MAX_STACK_SIZE, 1);
totem.setData(DataComponentTypes.FOOD, FoodProperties.food()
    .nutrition(4).saturation(2.0f).canAlwaysEat(true));
totem.setData(DataComponentTypes.CONSUMABLE, Consumable.consumable()
    .consumeSeconds(0.8f)
    .animation(ItemUseAnimation.EAT)
    .addEffect(ConsumeEffect.applyStatusEffects(
        List.of(new PotionEffect(PotionEffectType.REGENERATION, 100, 1)), 1.0f)));

if (totem.hasData(DataComponentTypes.MAX_STACK_SIZE)) {
    int max = totem.getData(DataComponentTypes.MAX_STACK_SIZE); // 1
}
totem.resetData(DataComponentTypes.MAX_STACK_SIZE);            // back to the default for Material.PAPER (64)
```
Follow-up fixes in the same release corrected the jukebox component (PR 11642) and builder
annotations (PR 11660).
