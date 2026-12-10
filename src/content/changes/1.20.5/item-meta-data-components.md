---
title: "ItemMeta can now set item name, stack size, rarity, food and other item components"
summary: "Minecraft 1.20.5 replaced item NBT with data components, and ItemMeta gained getters and setters for the new per-item components: item name, max stack size, rarity, food, fire resistance, hidden tooltip, glint override and max damage."
version: "1.20.5"
build: 16
date: 2024-04-28
type: added
breaking: false
areas: [items, data-components]
classes:
  - org.bukkit.inventory.meta.ItemMeta
  - org.bukkit.inventory.meta.Damageable
  - org.bukkit.inventory.meta.components.FoodComponent
  - org.bukkit.inventory.ItemRarity
prs: [10471]
commits: ["52ff3b7382", "abc49bf069"]
---

## What changed
Minecraft 1.20.5 replaced free-form item NBT with typed **data components**. Many properties that
used to be fixed per item type (how far it stacks, its rarity colour, whether it is edible) are now
components that any single item stack can override. Paper 1.20.5 exposes these through new
`ItemMeta` methods, so you can, for example, make a stick edible, stack swords to 16, or give an
item a fixed name without touching NBT.

## Before
Stack size, rarity and food behaviour came from the `Material` and could not be changed per item.
Item names could only be set with `displayName(...)`, which shows in italics and can be renamed in
an anvil.

## Now
New methods on `org.bukkit.inventory.meta.ItemMeta`:

| Component | Methods |
| --- | --- |
| Item name (not italic, not editable in an anvil) | `boolean hasItemName()`, `Component itemName()`, `void itemName(Component)`; `getItemName()`/`setItemName(String)` exist but are deprecated in favour of the Component versions |
| Max stack size (1 to 99) | `boolean hasMaxStackSize()`, `int getMaxStackSize()`, `void setMaxStackSize(Integer)` |
| Rarity | `boolean hasRarity()`, `ItemRarity getRarity()`, `void setRarity(ItemRarity)` |
| Food | `boolean hasFood()`, `FoodComponent getFood()`, `void setFood(FoodComponent)` |
| Fire resistance | `boolean isFireResistant()`, `void setFireResistant(boolean)` |
| Hide the whole tooltip | `boolean isHideTooltip()`, `void setHideTooltip(boolean)` |
| Enchantment glint | `boolean hasEnchantmentGlintOverride()`, `Boolean getEnchantmentGlintOverride()`, `void setEnchantmentGlintOverride(Boolean)` |

`org.bukkit.inventory.meta.Damageable` also gained `hasMaxDamage()`, `getMaxDamage()` and
`setMaxDamage(Integer)`, so any damageable item can have its own durability. Passing `null` to the
`Integer`/`Boolean` setters removes the override.

`FoodComponent` (package `org.bukkit.inventory.meta.components`) has `setNutrition(int)`,
`setSaturation(float)`, `setCanAlwaysEat(boolean)`, `setEatSeconds(float)` and
`addEffect(PotionEffect, float probability)`.

`org.bukkit.inventory.ItemRarity` is a new Bukkit enum (`COMMON`, `UNCOMMON`, `RARE`, `EPIC`).
Paper's older `io.papermc.paper.inventory.ItemRarity` and `ItemStack#getRarity()` /
`Material#getItemRarity()` were deprecated for removal at the same time.

## How to use
```java
ItemStack snack = new ItemStack(Material.STICK);
snack.editMeta(meta -> {
    meta.itemName(Component.text("Trail Snack"));
    meta.setMaxStackSize(16);
    meta.setRarity(ItemRarity.UNCOMMON);
    meta.setEnchantmentGlintOverride(true);

    FoodComponent food = meta.getFood();
    food.setNutrition(4);
    food.setSaturation(2.5f);
    food.setCanAlwaysEat(true);
    food.addEffect(new PotionEffect(PotionEffectType.SPEED, 20 * 10, 0), 1.0f);
    meta.setFood(food);
});
player.getInventory().addItem(snack);
```

## Migration
If you read rarity through Paper's `io.papermc.paper.inventory.ItemRarity`, switch to
`ItemMeta#getRarity()` (per item) and the Bukkit `org.bukkit.inventory.ItemRarity` enum.
