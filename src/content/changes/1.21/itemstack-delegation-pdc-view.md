---
title: "ItemStack is now backed by a real server item, and its PDC can be read without ItemMeta"
summary: "new ItemStack(...) now wraps a server-side item internally, ItemStack.of(...) was added, and ItemStack#getPersistentDataContainer() returns a read-only view without cloning the ItemMeta."
version: "1.21"
build: 1
date: 2024-06-17
type: changed
breaking: false
areas: [items, persistence]
classes:
  - org.bukkit.inventory.ItemStack
  - io.papermc.paper.persistence.PersistentDataContainerView
  - io.papermc.paper.persistence.PersistentDataViewHolder
  - org.bukkit.persistence.PersistentDataContainer
prs: [10852]
commits: ["bf8552f0f0", "090775eff4"]
---

## What changed
Before 1.21, a plain `org.bukkit.inventory.ItemStack` created by a plugin was a Bukkit-only object
holding a `Material`, an amount and an `ItemMeta`. Every time it crossed into the server it was
converted, and reading data meant copying the whole meta. In Paper 1.21, `ItemStack`
delegates to a server-backed item internally (the same implementation used for items in
inventories), so plugin-created stacks behave like server ones.

Two API additions come with it:

- `ItemStack.of(Material)` and `ItemStack.of(Material, int)` create stacks; the constructors still
  work. Passing `Material.AIR` to the constructor now backs the stack with an empty
  server item, the same as `ItemStack.empty()` (build 4).
- `ItemStack#getPersistentDataContainer()` returns a `PersistentDataContainerView`, a read-only
  view of the item's persistent data. `ItemStack` implements the new `PersistentDataViewHolder`.

`PersistentDataContainer` now extends `PersistentDataContainerView`; the read methods (`has`,
`get`, `getOrDefault`, `getKeys`, `isEmpty`, `copyTo`, `serializeToBytes`, `getAdapterContext`)
moved to the view interface, so existing code compiles unchanged.

## Before
```java
// clones the full ItemMeta just to read one value
Integer level = item.getItemMeta().getPersistentDataContainer()
    .get(levelKey, PersistentDataType.INTEGER);
```

## Now
```java
Integer level = item.getPersistentDataContainer().get(levelKey, PersistentDataType.INTEGER);
```

## How to use
```java
@EventHandler
public void onInteract(PlayerInteractEvent event) {
    ItemStack item = event.getItem();
    if (item == null) return;
    if (item.getPersistentDataContainer().has(wandKey)) {
        castSpell(event.getPlayer());
    }
}
```
Writing still goes through the meta:
`item.editMeta(meta -> meta.getPersistentDataContainer().set(wandKey, PersistentDataType.BOOLEAN, true));`

## Migration
No code changes are required. Prefer `ItemStack#getPersistentDataContainer()` for reads in hot
paths such as event listeners. `ItemStack#setType(Material)` remains deprecated; use
`withType(Material)`.
