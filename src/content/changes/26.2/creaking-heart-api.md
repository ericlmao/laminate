---
title: "Creaking hearts can now be linked to a creaking, spawn one, and spread resin"
summary: "The CreakingHeart block state gained getCreaking/setCreaking, spawnCreaking() and spreadResin()."
version: "26.2"
build: 74
date: 2026-07-26
type: added
breaking: false
areas: [blocks, entities]
classes:
  - org.bukkit.block.CreakingHeart
prs: [12095]
commits: ["1220b0c3a9"]
---

## What changed
A creaking heart (pale garden) protects one creaking and grows resin when its creaking is hurt.
Until now the block state had no API for either.

## Now
On `org.bukkit.block.CreakingHeart`:

- `@Nullable Creaking getCreaking()`: the creaking protecting this heart.
- `void setCreaking(@Nullable Creaking creaking)`: link or unlink a creaking. Throws
  `IllegalArgumentException` if the creaking is in another world, and `IllegalStateException` if
  the block state is not placed.
- `@Nullable Creaking spawnCreaking()`: try to spawn a protector; `null` if it failed.
- `@Nullable Location spreadResin()`: try to place resin on an adjacent block; returns where, or
  `null`. Fires the usual block-change events.

## How to use
```java
if (block.getState() instanceof CreakingHeart heart && heart.getCreaking() == null) {
    Creaking guard = heart.spawnCreaking();
    if (guard != null) {
        guard.customName(Component.text("Grove Keeper"));
    }
}
```
