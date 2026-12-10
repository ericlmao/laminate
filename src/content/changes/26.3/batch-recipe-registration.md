---
title: "Recipes can now be added and removed in batches with a single client update"
summary: "Server#addRecipes(Iterable<Recipe>) and #removeRecipes(Iterable<NamespacedKey>) resend the recipe book once instead of once per recipe; hasRecipe(NamespacedKey) checks for a recipe, and the resendRecipes boolean overloads are deprecated."
version: "26.3"
build: 166
date: 2026-10-09
type: added
breaking: false
areas: [recipes]
classes:
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [13945]
commits: ["cc7b98af63"]
---

## What changed
Minecraft sends the full recipe list to every player whenever a recipe is added or removed. A
plugin that registers dozens of recipes at startup or on reload triggered dozens of full resends.
The new batch methods change the registry first and resend once.

## Before
```java
for (Recipe recipe : recipes) {
    Bukkit.addRecipe(recipe, false); // "false" was ignored, recipes were resent every time
}
```

## Now
On both `Server` and `Bukkit`:

- `boolean addRecipes(Iterable<Recipe> recipes)`: true if any recipe was added. Throws
  `IllegalStateException` if any recipe is already registered.
- `boolean removeRecipes(Iterable<NamespacedKey> keys)`: true if any recipe was removed.
- `boolean hasRecipe(NamespacedKey key)`.
- `addRecipe(Recipe)` and `removeRecipe(NamespacedKey)` are now the abstract methods. Their
  javadoc now says recipes are sent to clients automatically and that `addRecipe` throws
  `IllegalStateException` if the recipe is already added.
- `addRecipe(Recipe, boolean resendRecipes)` and `removeRecipe(NamespacedKey, boolean resendRecipes)`
  are deprecated; the boolean is ignored.

## How to use
```java
List<Recipe> recipes = new ArrayList<>();
for (String id : config.getKeys(false)) {
    recipes.add(buildRecipe(new NamespacedKey(plugin, id), config.getConfigurationSection(id)));
}
recipes.removeIf(r -> r instanceof Keyed k && Bukkit.hasRecipe(k.getKey()));
Bukkit.addRecipes(recipes);
```

Note the parameter type is `Iterable<Recipe>`, so a `List<ShapedRecipe>` has to be declared as
`List<Recipe>` (or copied into one).

## Migration
Replace `addRecipe(recipe, bool)` and `removeRecipe(key, bool)` with the single-argument
versions, or with the batch methods when you change more than one recipe.
