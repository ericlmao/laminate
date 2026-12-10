---
title: "Recipes now reject empty results and air ingredients; RecipeChoice.empty() marks optional smithing slots"
summary: "Recipe constructors validate results and ingredients up front, and the new RecipeChoice.empty() lets smithing recipes leave the template, base or addition slot empty."
version: "1.20.6"
build: 71
date: 2024-05-12
type: changed
breaking: true
areas: [recipes]
classes:
  - org.bukkit.inventory.RecipeChoice
  - org.bukkit.inventory.CraftingRecipe
  - org.bukkit.inventory.CookingRecipe
  - org.bukkit.inventory.MerchantRecipe
  - org.bukkit.inventory.SmithingTransformRecipe
prs: [10707, 10710]
commits: ["11c39637de", "218d33ccb1", "7d2e5c33ea"]
---

## What changed
Recipe creation is validated when the recipe object is built, instead of failing later when the
server converts it:

- Crafting, cooking and merchant recipes throw `IllegalArgumentException` ("Recipe cannot have an
  empty result.") if the result `ItemStack` is empty. Complex (special) recipes are exempt
  (build 73).
- `RecipeChoice.ExactChoice` rejects empty item stacks. (`MaterialChoice` rejecting air arrived
  from upstream Bukkit in build 139.)
- Ingredient choices are cloned when stored, and `MerchantRecipe#getResult()` returns a copy.

Paper also added `RecipeChoice.empty()`, a choice that matches nothing and represents an empty
slot. It is only allowed where vanilla allows an empty slot: the template, base and addition of
smithing recipes. Using it elsewhere throws `IllegalArgumentException`.

## Before
Crafting and cooking recipes only checked that the result type was not `AIR`, so a result with
an amount of 0 passed; merchant recipes and `ExactChoice` ingredients were not checked at all.
Smithing recipes had no way to declare an empty input slot.

## Now
- `static RecipeChoice RecipeChoice.empty()`
- `RecipeChoice validate(boolean allowEmptyRecipes)` (used internally by the recipe classes).

## How to use
```java
// A smithing recipe with no template item
SmithingTransformRecipe recipe = new SmithingTransformRecipe(
    new NamespacedKey(plugin, "reinforced_pickaxe"),
    new ItemStack(Material.NETHERITE_PICKAXE),
    RecipeChoice.empty(),                                  // template slot left empty
    new RecipeChoice.MaterialChoice(Material.DIAMOND_PICKAXE),
    new RecipeChoice.MaterialChoice(Material.NETHERITE_INGOT));
Bukkit.addRecipe(recipe);
```

## Migration
Check recipe code that might pass an empty or `AIR` item: it now fails immediately with an
exception instead of at registration time.
