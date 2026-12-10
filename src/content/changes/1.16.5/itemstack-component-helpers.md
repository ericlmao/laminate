---
title: "ItemStack gained Adventure lore, a formatted display name and a translation key"
summary: "ItemStack#lore() and lore(List<Component>) replace the String getLore/setLore helpers, ItemStack#displayName() returns the name as the client shows it in chat, and ItemStack#getTranslationKey() returns the language key."
version: "1.16.5"
build: 558
date: 2021-03-19
type: added
breaking: false
areas: [items, text]
classes:
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.ItemFactory
  - org.bukkit.UnsafeValues
prs: [5616, 5628]
commits: ["087aa70e7c", "453c7f05c7", "e0a021ccc6", "d7795080c7"]
---

## What changed

Paper's `ItemStack` already had shortcut methods for lore and item flags that avoid
`getItemMeta()`/`setItemMeta()` round trips. They now have Adventure versions, and two read-only
helpers were added.

## Now

```java
// org.bukkit.inventory.ItemStack
@Nullable List<Component> lore();                 // 087aa70e7c
void lore(@Nullable List<Component> lore);
@Deprecated @Nullable List<String> getLore();
@Deprecated void setLore(@Nullable List<String> lore);

@NotNull Component displayName();                 // 453c7f05c7: "[Name]" with rarity color and item hover
@NotNull String getTranslationKey();              // e0a021ccc6
```

`displayName()` is the component vanilla uses when it mentions the item in chat (for example in
`/give` feedback): the custom name or the translated item name in square brackets, colored by
rarity, with the item as hover event. It is backed by `ItemFactory#displayName(ItemStack)`.
`getTranslationKey()` is backed by `UnsafeValues#getTranslationKey(ItemStack)`.

d7795080c7 made the meta helpers safe on `AIR` stacks (which have no meta): `lore(...)`,
`addItemFlags` and `removeItemFlags` throw `IllegalStateException("Cannot set lore on AIR")`-style
errors instead of a `NullPointerException`, and `getItemFlags()` / `hasItemFlag()` return empty /
`false`.

## How to use

```java
// "Steve found [Diamond Sword]!" with the real tooltip on hover
Bukkit.getServer().sendMessage(Component.text(player.getName() + " found ")
    .append(item.displayName())
    .append(Component.text("!")));

item.lore(Arrays.asList(
    Component.text("Soulbound", NamedTextColor.DARK_PURPLE),
    Component.translatable(item.getTranslationKey())));
```
