---
title: "Item display names and lore can now be set as chat components"
summary: "ItemMeta gained getDisplayNameComponent/setDisplayNameComponent and getLoreComponents/setLoreComponents using BungeeCord BaseComponent arrays, so names and lore can use hex colors, translations and fonts."
version: "1.16.1"
build: 41
date: 2020-07-02
type: added
breaking: false
areas: [items, text]
classes:
  - org.bukkit.inventory.meta.ItemMeta
prs: [3513]
commits: ["1eeb8ad14b"]
---

## What changed

Minecraft stores item names and lore as JSON text components. Bukkit's
`setDisplayName(String)` converts legacy `§` strings, which cannot express translatable text,
keybinds or (since 1.16) fonts. Paper adds component-based setters using the BungeeCord chat API
that Spigot already ships.

## Now

```java
// org.bukkit.inventory.meta.ItemMeta
@NotNull net.md_5.bungee.api.chat.BaseComponent[] getDisplayNameComponent();
void setDisplayNameComponent(@Nullable net.md_5.bungee.api.chat.BaseComponent[] component);
@Nullable List<net.md_5.bungee.api.chat.BaseComponent[]> getLoreComponents();
void setLoreComponents(@Nullable List<net.md_5.bungee.api.chat.BaseComponent[]> lore);
```

Each lore line is one `BaseComponent[]`. Passing `null` to `setLoreComponents` removes the lore.

## How to use

```java
ItemMeta meta = item.getItemMeta();
meta.setDisplayNameComponent(new ComponentBuilder("Ember Blade")
    .color(net.md_5.bungee.api.ChatColor.of("#ff6a00"))
    .italic(false)
    .create());
meta.setLoreComponents(Collections.singletonList(
    new BaseComponent[] { new TranslatableComponent("enchantment.minecraft.fire_aspect") }));
item.setItemMeta(meta);
```

## Migration

In 1.16.5 these BungeeCord methods were deprecated in favour of the Adventure-based
`ItemMeta#displayName(Component)` and `ItemMeta#lore(List<Component>)`.
