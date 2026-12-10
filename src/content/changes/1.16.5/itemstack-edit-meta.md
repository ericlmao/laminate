---
title: "ItemStack#editMeta edits item meta in one call"
summary: "ItemStack#editMeta(Consumer<? super ItemMeta>) gets the meta, runs your code on it and sets it back, returning whether the stack had meta to edit."
version: "1.16.5"
build: 718
date: 2021-05-23
type: added
breaking: false
areas: [items]
classes:
  - org.bukkit.inventory.ItemStack
prs: [5714]
commits: ["4b72327a65", "47d48790d1", "34e6b2dc39"]
---

## What changed

`ItemStack#getItemMeta()` returns a copy, so every change needs `getItemMeta()`, edit, then
`setItemMeta(meta)`. Forgetting the last step is a common bug.

## Before

```java
ItemMeta meta = item.getItemMeta();
meta.setUnbreakable(true);
item.setItemMeta(meta);
```

## Now

```java
// org.bukkit.inventory.ItemStack
public boolean editMeta(@NotNull Consumer<? super ItemMeta> consumer);
```

Returns `true` if the meta was edited, `false` if the stack has no meta (for example `AIR`). It
first returned `void` (4b72327a65) and was changed to `boolean` two builds later (47d48790d1).
The consumer must only use the `ItemMeta` it receives; calling `getItemMeta()`, `lore()`,
`addItemFlags(...)` or other meta methods on the same `ItemStack` inside the consumer is
undefined (34e6b2dc39).

## How to use

```java
item.editMeta(meta -> {
    meta.setUnbreakable(true);
    meta.displayName(Component.text("Eternal Pick"));
});
```
