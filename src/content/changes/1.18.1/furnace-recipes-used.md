---
title: "You can read and change the recipe counts a furnace uses for experience"
summary: "Furnace#getRecipeUsedCount, hasRecipeUsedCount, setRecipeUsedCount and setRecipesUsed control the stored recipe uses that decide how much XP a player gets when taking items out."
version: "1.18.1"
build: 205
date: 2022-02-19
type: added
breaking: false
areas: [blocks, recipes]
classes:
  - org.bukkit.block.Furnace
prs: [7399]
commits: ["36a1650dbf"]
---

## What changed
A furnace counts how many times each recipe was used since a player last took items from the result
slot; vanilla uses those counts to calculate the experience reward. Paper exposes them on
`org.bukkit.block.Furnace` (also covering blast furnaces and smokers):

```java
int getRecipeUsedCount(@NotNull NamespacedKey furnaceRecipe);            // 0 if none
boolean hasRecipeUsedCount(@NotNull NamespacedKey furnaceRecipe);
void setRecipeUsedCount(@NotNull CookingRecipe<?> furnaceRecipe, int count); // <= 0 removes it
void setRecipesUsed(@NotNull Map<CookingRecipe<?>, Integer> recipesUsed);
```

## Before
The counts were only in the block entity's NBT (`RecipesUsed`).

## How to use
```java
// Stop an auto-smelter from accumulating experience
if (block.getState() instanceof Furnace furnace) {
    furnace.setRecipesUsed(Map.of());
    furnace.update();
}
```
