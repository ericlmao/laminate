---
title: "MaterialTags and Material#isEmpty make material checks one-liners"
summary: "com.destroystokyo.paper.MaterialTags offers ready-made material groups (beds, buckets, ores, glass, signs...), MaterialSetTag lets plugins build their own, and Material#isEmpty() checks for any kind of air."
version: "1.13.1"
build: 344
date: 2018-10-07
type: added
breaking: false
areas: [blocks, items]
classes:
  - com.destroystokyo.paper.MaterialTags
  - com.destroystokyo.paper.MaterialSetTag
  - org.bukkit.Material
prs: []
commits: ["6cc16bffe6", "efd4acf4c9", "06eff136c8", "676ba6206d", "69cad796ab"]
---

## What changed
After the 1.13 flattening, a "bed" or "glass pane" is a dozen `Material` constants. Paper added:

- `com.destroystokyo.paper.MaterialSetTag`, an implementation of Bukkit's `Tag<Material>` built from
  materials, predicates or other tags. Builder-style methods: `add(...)`, `not(...)`, `contains(String)`,
  `startsWith(String)`, `endsWith(String)`, `notStartsWith`, `notEndsWith`; checks:
  `isTagged(Material | ItemStack | Block | BlockState | BlockData)`. Legacy materials are excluded when
  filtering.
- `com.destroystokyo.paper.MaterialTags`, with constants such as `ARROWS`, `BEDS`, `BUCKETS`, `COALS`,
  `CONCRETES`, `CONCRETE_POWDER`, `DYES`, `FENCE_GATES`, `FENCES`, `GLASS`, `GLASS_PANES`,
  `GLAZED_TERRACOTTA`, `STAINED_TERRACOTTA`, `TERRACOTTA`, `MUSHROOMS`, `MUSIC_DISCS`, `ORES`, `PISTONS`,
  `PRESSURE_PLATES`, `PUMPKINS`, `SHULKER_BOXES`, `SKULLS`, `SPAWN_EGGS`, `STAINED_GLASS`, `TRAPDOORS`,
  `WOODEN_FENCES`, `WOODEN_TRAPDOORS`, `SIGNS`, `TORCH`, `REDSTONE_TORCH` and `COLORABLE`.
- `Material#isEmpty()`: `true` for `AIR`, `CAVE_AIR` and `VOID_AIR`.

The commit titles are swapped: `6cc16bffe6` ("MaterialTags API") adds `Material#isAir()`, and
`efd4acf4c9` ("Add Material.isAir API") adds the tags. `06eff136c8` renamed `isAir()` to `isEmpty()` in the
same build window (builds 344 to 345). `676ba6206d` and `69cad796ab` only adjust the unit tests.

## Before
```java
boolean isBed = type.name().endsWith("_BED");
boolean isAir = type == Material.AIR || type == Material.CAVE_AIR || type == Material.VOID_AIR;
```

## Now
```java
boolean isBed = MaterialTags.BEDS.isTagged(type);
boolean isAir = type.isEmpty();
```

## How to use
```java
private static final MaterialSetTag BREAKABLE = new MaterialSetTag()
    .add(MaterialTags.GLASS, MaterialTags.GLASS_PANES)
    .endsWith("_LEAVES");

@EventHandler
public void onInteract(PlayerInteractEvent event) {
    Block block = event.getClickedBlock();
    if (block != null && BREAKABLE.isTagged(block)) {
        block.breakNaturally();
    }
}
```
