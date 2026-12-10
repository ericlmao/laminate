---
title: "Localized item names and getI18NDisplayName are deprecated"
summary: "ItemMeta's localized name methods no longer do anything on the client and are deprecated, as are ItemStack#getI18NDisplayName and ItemFactory#getI18NDisplayName; use translatable components instead."
version: "1.18.1"
build: 106
date: 2021-12-28
type: deprecated
breaking: false
areas: [items, text]
classes:
  - org.bukkit.inventory.meta.ItemMeta
  - org.bukkit.inventory.ItemStack
  - org.bukkit.inventory.ItemFactory
prs: [7212, 7358]
commits: ["6cb62bf003", "99cf01f993"]
---

## What changed
- `ItemMeta#hasLocalizedName()`, `getLocalizedName()` and `setLocalizedName(String)` are deprecated
  (#7212). The javadoc says the localized name is "no longer used by the client".
- `ItemStack#getI18NDisplayName()` and `ItemFactory#getI18NDisplayName(ItemStack)` are deprecated
  (#7358). The same change fixed their server implementation.

## Before
```java
meta.setLocalizedName("item.mymod.ruby");  // no visible effect on modern clients
String name = item.getI18NDisplayName();    // English name resolved on the server
```

## Now
Use components. To show a name the client translates into its own language, use a
`TranslatableComponent`:

```java
meta.displayName(Component.translatable("item.minecraft.diamond_sword"));
Component clientSideName = Component.translatable(item.translationKey());
```

## Migration
- `setLocalizedName(key)` → `displayName(Component.translatable(key))`.
- `getLocalizedName()` → read `displayName()` and check for a `TranslatableComponent`.
- `getI18NDisplayName()` → `Component.translatable(item)` (`ItemStack` is `Translatable`), or
  `item.displayName()` for the hover-able name including a custom name.
