---
title: "Materials, items, blocks, entity types and more are now Adventure Translatable"
summary: "Many Bukkit types implement net.kyori.adventure.translation.Translatable, giving a uniform translationKey() for building translatable components; the older getTranslationKey() methods are deprecated."
version: "1.17.1"
build: 181
date: 2021-08-14
type: added
breaking: false
areas: [text, items, blocks, entities]
classes:
  - org.bukkit.Material
  - org.bukkit.inventory.ItemStack
  - org.bukkit.block.Block
  - org.bukkit.entity.EntityType
  - org.bukkit.entity.Villager.Profession
  - org.bukkit.enchantments.Enchantment
  - org.bukkit.attribute.Attribute
  - org.bukkit.GameRule
  - org.bukkit.Difficulty
  - org.bukkit.FireworkEffect.Type
  - com.destroystokyo.paper.ClientOption.ChatVisibility
prs: [6248, 6542]
commits: ["c2f47a76ae", "fdef125b19", "d2c2b7a9be"]
---

## What changed
Adventure's `Translatable` interface has one method, `String translationKey()`, which returns the
vanilla language key used by `Component.translatable(String)`. In 1.17.1 these types implement it (#6248):

- `Material`, `ItemStack`, `Block`, `EntityType`, `Enchantment` (and `EnchantmentWrapper`)
- `Attribute`, `GameRule`, `Difficulty`, `FireworkEffect.Type`
- `com.destroystokyo.paper.ClientOption.ChatVisibility`
- `Villager.Profession` (#6542), returning `entity.minecraft.villager.<profession>`

`FireworkEffect.Type` and `ClientOption.ChatVisibility` also gained an Adventure
`Index<String, ...> NAMES` lookup by their vanilla names.

The Paper-specific `getTranslationKey()` methods on `Material`, `ItemStack`, `Block` and
`EntityType` are now deprecated in favour of `translationKey()`. Separately, `EntityType#getTranslationKey()`
had been package-private by mistake and was made `public` first (`fdef125b19`).

## Before
```java
String key = Bukkit.getUnsafe().getTranslationKey(material); // or material.getTranslationKey()
player.sendMessage(Component.translatable(key));
```

## Now
```java
player.sendMessage(Component.translatable(material.translationKey()));
player.sendMessage(Component.translatable(entity.getType().translationKey()));
```

## How to use
```java
@EventHandler
public void onBreak(BlockBreakEvent event) {
    // Shown in each player's own client language
    event.getPlayer().sendActionBar(Component.text("You broke ")
        .append(Component.translatable(event.getBlock().translationKey(), NamedTextColor.YELLOW)));
}
```

## Migration
Replace `getTranslationKey()` with `translationKey()`. The returned keys are the same.
