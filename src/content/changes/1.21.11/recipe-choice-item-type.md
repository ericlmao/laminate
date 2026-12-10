---
title: "Recipes can use ItemType-based ingredients, and ExactChoice is now final"
summary: "RecipeChoice.itemType(...) creates an ItemTypeChoice from item types or a registry key set; MaterialChoice is marked obsolete and RecipeChoice.ExactChoice can no longer be subclassed."
version: "1.21.11"
build: 106
date: 2026-02-05
type: added
breaking: true
areas: [recipes, items]
classes:
  - org.bukkit.inventory.RecipeChoice
  - org.bukkit.inventory.RecipeChoice$ItemTypeChoice
  - org.bukkit.inventory.RecipeChoice$MaterialChoice
  - org.bukkit.inventory.RecipeChoice$ExactChoice
prs: [12049, 13607]
commits: ["0d768aac6e", "e2b76dfd33"]
---

## What changed
Paper is moving from `Material` to the registry-based `ItemType`. Recipe ingredients now have an
`ItemType` equivalent of `MaterialChoice`.

## Before
```java
recipe.setIngredient('P', new RecipeChoice.MaterialChoice(Material.OAK_PLANKS, Material.BIRCH_PLANKS));
```

## Now
- `static ItemTypeChoice RecipeChoice.itemType(ItemType first, ItemType... others)`
- `static ItemTypeChoice RecipeChoice.itemType(RegistryKeySet<ItemType> itemTypes)`: for example
  from `RegistrySet.keySet(RegistryKey.ITEM, ...)` or a tag.
- `RecipeChoice.ItemTypeChoice` (sealed) with `RegistryKeySet<ItemType> itemTypes()`. The
  implementation extends `MaterialChoice`, so code that reads recipes and checks
  `instanceof MaterialChoice` keeps working; `getChoices()` returns the matching materials.
  Empty sets and `minecraft:air` are rejected.
- `MaterialChoice` is `@ApiStatus.Obsolete(since = "1.21.11")`; its docs recommend `ItemTypeChoice`.
- `RecipeChoice` is now `@ApiStatus.NonExtendable` and `@NullMarked`, and **`ExactChoice` is now
  `final`**.
- `getItemStack()` on an `ItemTypeChoice` threw `UnsupportedOperationException` until build 107
  (PR 13607); it now returns a stack of the first type, like `MaterialChoice` does.

## How to use
```java
ShapedRecipe recipe = new ShapedRecipe(new NamespacedKey(plugin, "plank_box"), ItemStack.of(Material.CHEST));
recipe.shape("PPP", "P P", "PPP");
recipe.setIngredient('P', RecipeChoice.itemType(ItemType.OAK_PLANKS, ItemType.BIRCH_PLANKS, ItemType.SPRUCE_PLANKS));
Bukkit.addRecipe(recipe);
```

## Migration
Classes that extended `RecipeChoice.ExactChoice` no longer compile; wrap an `ExactChoice` or use
a predicate of your own instead. Other code needs no change.
