---
title: "Recipes can now accept ingredients by predicate with RecipeChoice.predicateChoice"
summary: "RecipeChoice#predicateChoice(Predicate<? super ItemStack>, ItemStack example) creates a choice that matches any item your code accepts; RecipeChoice.exactChoice factories replace the ExactChoice constructors."
version: "26.2"
build: 120
date: 2026-08-28
type: added
breaking: false
areas: [recipes, items]
classes:
  - org.bukkit.inventory.RecipeChoice
  - org.bukkit.inventory.RecipeChoice$PredicateChoice
  - org.bukkit.inventory.RecipeChoice$ExactChoice
  - io.papermc.paper.potion.PotionMix
prs: [12017]
commits: ["1797fbccf1"]
---

## What changed
`MaterialChoice` matches by type and `ExactChoice` matches exact items. Recipes that should accept
"any sword with Sharpness" or "any item with my plugin's PDC tag" needed workarounds. Paper already
had a predicate choice for brewing (`PotionMix.createPredicateChoice`); it is now a general
`RecipeChoice`.

## Now
- `static RecipeChoice.PredicateChoice RecipeChoice.predicateChoice(Predicate<? super ItemStack> stackPredicate, ItemStack exampleStack)`.
  The example stack is shown in the recipe book and must not be empty. Do not mutate the stack
  inside the predicate.
- `RecipeChoice.PredicateChoice` is a new `@ApiStatus.NonExtendable` interface.
- `static RecipeChoice.ExactChoice RecipeChoice.exactChoice(ItemStack first, ItemStack... others)` and
  `exactChoice(List<ItemStack> stacks)`.
- Deprecated for removal: the `RecipeChoice.ExactChoice` constructors (`ExactChoice(ItemStack)`,
  `ExactChoice(ItemStack...)`, `ExactChoice(List<ItemStack>)`).
- Deprecated: `PotionMix.createPredicateChoice(Predicate)`; it now returns a predicate choice with
  stone as the example item.

## How to use
```java
NamespacedKey key = new NamespacedKey(plugin, "sharp_upgrade");
ShapelessRecipe recipe = new ShapelessRecipe(key, upgradedSword());
recipe.addIngredient(RecipeChoice.predicateChoice(
    item -> Tag.ITEMS_SWORDS.isTagged(item.getType()) && item.containsEnchantment(Enchantment.SHARPNESS),
    ItemStack.of(Material.DIAMOND_SWORD)));
recipe.addIngredient(Material.DIAMOND);
Bukkit.addRecipe(recipe);
```

## Migration
Replace `new RecipeChoice.ExactChoice(item)` with `RecipeChoice.exactChoice(item)`.
