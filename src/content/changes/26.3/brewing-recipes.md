---
title: "Brewing recipes are now regular recipes, replacing PotionBrewer and PotionMix"
summary: "Minecraft 26.3 made brewing data driven, so Paper added org.bukkit.inventory.BrewingRecipe for Server#addRecipe and deprecated PotionBrewer, PotionMix and Bukkit.getPotionBrewer() for removal."
version: "26.3"
build: 1
date: 2026-09-15
type: deprecated
breaking: false
areas: [recipes, potions]
classes:
  - org.bukkit.inventory.BrewingRecipe
  - org.bukkit.potion.PotionBrewer
  - io.papermc.paper.potion.PotionMix
  - org.bukkit.Bukkit
  - org.bukkit.Server
commits: ["2307f8f477", "1e37b938d9"]
---

## What changed
Brewing stand recipes are now data driven in vanilla. Paper models them as a normal recipe type,
`BrewingRecipe`, which you register with `Bukkit.addRecipe(...)` like a crafting recipe. The
old Paper-specific `PotionMix` and `PotionBrewer#addPotionMix` path is deprecated for removal.

## Before
```java
PotionMix mix = new PotionMix(key, result, input, ingredient);
Bukkit.getPotionBrewer().addPotionMix(mix);
```

## Now
```java
public BrewingRecipe(NamespacedKey key, ItemStack result, RecipeChoice input, RecipeChoice ingredient)
```

`input` is what goes in the three bottom slots, `ingredient` the top slot, `result` what replaces
the bottles. Getters: `getKey()`, `getResult()`, `getInput()`, `getIngredient()` (all return copies).

Deprecated for removal since 26.3: `PotionBrewer` (whole interface), `PotionMix`,
`Bukkit.getPotionBrewer()` and `Server#getPotionBrewer()`. `PotionBrewer#addPotionMix`,
`removePotionMix` and `resetPotionMixes` still work: `addPotionMix` now creates a
`BrewingRecipe` and calls `Server#addRecipe`, and `removePotionMix` calls `Server#removeRecipe`.

## How to use
```java
static ItemStack potion(PotionType type) {
    ItemStack stack = ItemStack.of(Material.POTION);
    stack.setData(DataComponentTypes.POTION_CONTENTS,
        PotionContents.potionContents().potion(type).build());
    return stack;
}

BrewingRecipe recipe = new BrewingRecipe(
    new NamespacedKey(plugin, "sugar_rush"),
    potion(PotionType.STRONG_SWIFTNESS),
    new RecipeChoice.ExactChoice(potion(PotionType.AWKWARD)),
    new RecipeChoice.MaterialChoice(Material.SUGAR_CANE));
Bukkit.addRecipe(recipe);
```

## Migration
Replace `new PotionMix(key, result, input, ingredient)` + `addPotionMix(mix)` with
`Bukkit.addRecipe(new BrewingRecipe(key, result, input, ingredient))`, and
`removePotionMix(key)` with `Bukkit.removeRecipe(key)`.
