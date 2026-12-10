---
title: "Blocks now expose destroy speed and buildable, burnable, replaceable and solid checks"
summary: "Block#getDestroySpeed(ItemStack) returns how fast an item breaks the block, and Block#isBuildable(), isBurnable(), isReplaceable() and isSolid() read the properties of the block's actual state."
version: "1.16.4"
build: 298
date: 2020-11-28
type: added
breaking: false
areas: [blocks]
classes:
  - org.bukkit.block.Block
commits: ["ab1a7c94df", "7bfb781ff3"]
---

## What changed

`Material` has `isSolid()`, `isBurnable()` and similar checks, but they describe the material in
general. Paper adds checks on the `Block`, using the block's material properties in the world,
and the per-tool destroy speed vanilla uses for mining.

## Now

```java
// org.bukkit.block.Block
float getDestroySpeed(@NotNull ItemStack itemStack); // ab1a7c94df
boolean isBuildable();   // 7bfb781ff3
boolean isBurnable();
boolean isReplaceable(); // e.g. grass, snow layers: placing a block replaces it
boolean isSolid();
```

In 1.16.5 `getDestroySpeed(ItemStack)` became a default method and an overload
`getDestroySpeed(ItemStack, boolean considerEnchants)` was added (616b1f3cd0).

## How to use

```java
// Only allow placing a marker where vanilla would allow building over the block
Block target = event.getClickedBlock().getRelative(event.getBlockFace());
if (target.isReplaceable()) {
    target.setType(Material.TORCH);
}
```
