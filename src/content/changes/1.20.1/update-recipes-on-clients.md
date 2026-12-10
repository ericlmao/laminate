---
title: "Recipe changes can now be pushed to connected clients"
summary: "Bukkit#updateRecipes, updateResources and the addRecipe/removeRecipe overloads with a resendRecipes flag make clients see added or removed recipes without a relog."
version: "1.20.1"
build: 106
date: 2023-08-06
type: added
breaking: false
areas: [recipes, players]
classes:
  - org.bukkit.Bukkit
  - org.bukkit.Server
prs: [6463]
commits: ["31358d5e48"]
---

## What changed
Clients receive the recipe list (and recipe book) when they join. Recipes a plugin added or removed
later did not show up in the recipe book of online players. Paper adds methods to resend the data.

## Before
`Bukkit.addRecipe(recipe)` and `Bukkit.removeRecipe(key)` changed the server's recipes, but online
players kept the old recipe book until they rejoined or someone ran `/minecraft:reload`.

## Now
- `Bukkit.updateRecipes()`: resends recipe data and the recipe book to all connected clients.
- `Bukkit.updateResources()`: resends advancements, tags and recipes to all connected clients.
- `boolean Bukkit.addRecipe(Recipe recipe, boolean resendRecipes)`.
- `boolean Bukkit.removeRecipe(NamespacedKey key, boolean resendRecipes)`: only resends when a recipe
  was actually removed.

The same methods exist on `Server`. The old one-argument `addRecipe`/`removeRecipe` behave as
before (no resend).

## How to use
```java
ShapedRecipe recipe = new ShapedRecipe(new NamespacedKey(plugin, "golden_apple_block"),
        new ItemStack(Material.ENCHANTED_GOLDEN_APPLE));
recipe.shape("GGG", "GAG", "GGG");
recipe.setIngredient('G', Material.GOLD_BLOCK);
recipe.setIngredient('A', Material.APPLE);

Bukkit.addRecipe(recipe, true); // online players see it immediately
```
When adding many recipes, pass `false` and call `Bukkit.updateRecipes()` once at the end.
