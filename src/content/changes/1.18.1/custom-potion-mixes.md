---
title: "Plugins can add custom brewing stand recipes"
summary: "PotionMix (key, result, input, ingredient) registered through Bukkit.getPotionBrewer().addPotionMix() adds brewing recipes; removePotionMix and resetPotionMixes manage them."
version: "1.18.1"
build: 214
date: 2022-02-23
type: added
breaking: false
areas: [potions, recipes, items]
classes:
  - io.papermc.paper.potion.PotionMix
  - org.bukkit.potion.PotionBrewer
  - org.bukkit.Server
prs: [6744]
commits: ["bfa50ad5b3"]
---

## What changed
Paper adds custom brewing recipes. A `io.papermc.paper.potion.PotionMix` describes one, and the
server's `PotionBrewer` (now reachable through `Bukkit.getPotionBrewer()`) registers it.

```java
public class PotionMix implements Keyed {
    public PotionMix(NamespacedKey key, ItemStack result, RecipeChoice input, RecipeChoice ingredient);
    public ItemStack getResult();        // appears in the 3 bottom slots
    public RecipeChoice getInput();      // what must be in the 3 bottom slots
    public RecipeChoice getIngredient(); // what goes in the top slot
}

// PotionBrewer
void addPotionMix(@NotNull PotionMix potionMix);
void removePotionMix(@NotNull NamespacedKey key);
void resetPotionMixes();
```

## Before
Brewing recipes were hard-coded. Plugins faked them with `BrewEvent` and inventory listeners.

## How to use
```java
ItemStack luckPotion = new ItemStack(Material.POTION);
luckPotion.editMeta(PotionMeta.class, meta -> meta.setBasePotionData(new PotionData(PotionType.LUCK)));

Bukkit.getPotionBrewer().addPotionMix(new PotionMix(
    new NamespacedKey(this, "luck"),
    luckPotion,
    new RecipeChoice.MaterialChoice(Material.POTION),        // any water bottle or potion
    new RecipeChoice.MaterialChoice(Material.RABBIT_FOOT)));
```
`RecipeChoice.ExactChoice` can match a specific potion item instead of any potion.
