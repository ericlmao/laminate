---
title: "PointedDripstone block data is replaced by Speleothem"
summary: "Minecraft 26.2 adds sulfur spikes, which use the same shape properties as pointed dripstone; the shared BlockData type is now Speleothem, and PointedDripstone (with its Thickness enum moved) is deprecated for removal."
version: "26.2"
date: 2026-06-12
type: deprecated
breaking: true
areas: [blocks]
classes:
  - org.bukkit.block.data.type.Speleothem
  - org.bukkit.block.data.type.PointedDripstone
  - org.bukkit.block.BlockType
  - org.bukkit.Material
prs: [14001]
commits: ["0ae1b4239e"]
---

## What changed
`SULFUR_SPIKE` is a new block with the same `thickness` and `vertical_direction` properties as
`POINTED_DRIPSTONE`. Both now use the general `Speleothem` block data type.

## Before
```java
PointedDripstone data = (PointedDripstone) block.getBlockData();
PointedDripstone.Thickness thickness = data.getThickness();
```

## Now
- `org.bukkit.block.data.type.Speleothem extends Waterlogged`: `getVerticalDirection()`,
  `setVerticalDirection(BlockFace)`, `getVerticalDirections()`, `getThickness()`,
  `setThickness(Speleothem.Thickness)`, with `Speleothem.Thickness` = `TIP_MERGE`, `TIP`, `FRUSTUM`,
  `MIDDLE`, `BASE`.
- `PointedDripstone` is `@Deprecated(forRemoval = true, since = "26.2")` and is now an empty
  interface extending `Speleothem`. `PointedDripstone.Thickness` was removed.
- `Material.POINTED_DRIPSTONE` and `Material.SULFUR_SPIKE` report `Speleothem.class` as their data
  class, and `BlockType.POINTED_DRIPSTONE` is now `BlockType.Typed<Speleothem>`.

## How to use
```java
if (block.getBlockData() instanceof Speleothem spike
        && spike.getThickness() == Speleothem.Thickness.TIP
        && spike.getVerticalDirection() == BlockFace.DOWN) {
    // a hanging tip, either dripstone or a sulfur spike
}
```

## Migration
- Replace `PointedDripstone` with `Speleothem` and `PointedDripstone.Thickness` with
  `Speleothem.Thickness`. Source using `PointedDripstone.Thickness` no longer compiles, and compiled
  plugins referencing it fail with `NoClassDefFoundError`.
- `block.getBlockData()` for pointed dripstone may no longer be an instance of `PointedDripstone`;
  check against `Speleothem`.
- `BlockType.POINTED_DRIPSTONE.createBlockData()` now returns `Speleothem`.
