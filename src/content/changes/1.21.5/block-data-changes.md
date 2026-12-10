---
title: "Block data: shared Orientation and Wall.Height types, FlowerBed and Segmentable, renamed getters"
summary: "Several block data interfaces were regenerated for 1.21.5: Crafter and Jigsaw now use org.bukkit.block.Orientation, MossyCarpet uses Wall.Height, PinkPetals became FlowerBed, and Switch, SculkSensor, CaveVinesPlant and CreakingHeart got new accessor names."
version: "1.21.5"
build: 1
date: 2025-04-12
type: changed
breaking: true
areas: [blocks]
classes:
  - org.bukkit.block.Orientation
  - org.bukkit.block.data.Segmentable
  - org.bukkit.block.data.type.FlowerBed
  - org.bukkit.block.data.type.PinkPetals
  - org.bukkit.block.data.type.LeafLitter
  - org.bukkit.block.data.type.Crafter
  - org.bukkit.block.data.type.Jigsaw
  - org.bukkit.block.data.type.MossyCarpet
  - org.bukkit.block.data.type.Switch
  - org.bukkit.block.data.type.SculkSensor
  - org.bukkit.block.data.type.CaveVinesPlant
  - org.bukkit.block.data.type.CreakingHeart
  - org.bukkit.block.data.type.TestBlock
  - org.bukkit.block.data.type.Vault
commits: ["f00727c57e"]
---

## What changed
With 1.21.5 Paper started generating block data interfaces from the vanilla block properties.
Properties that vanilla shares between blocks now use one shared type instead of a per-block
copy, and some accessors were renamed to match the property name.

## Now
Shared types (source-incompatible return type changes):
- `Crafter#getOrientation()` and `Jigsaw#getOrientation()` return the new enum
  `org.bukkit.block.Orientation` (`DOWN_EAST` ... `SOUTH_UP`); `Crafter.Orientation` and
  `Jigsaw.Orientation` are deprecated. Paper redirects old references at runtime.
- `MossyCarpet#getHeight(BlockFace)` returns `Wall.Height`; `MossyCarpet.Height` is deprecated.

New interfaces:
- `FlowerBed extends Directional` with `getFlowerAmount()`, `setFlowerAmount(int)`,
  `getMinimumFlowerAmount()`, `getMaximumFlowerAmount()`. `PinkPetals` now just extends
  `FlowerBed` and is deprecated for removal (wildflowers use the same data).
- `Segmentable` (`getSegmentAmount()`, `setSegmentAmount(int)`, min/max) and
  `LeafLitter extends Segmentable, Directional`.
- `TestBlock` with `Mode` (`START`, `LOG`, `FAIL`, `ACCEPT`), plus block state interfaces
  `org.bukkit.block.TestBlock` and `TestInstanceBlock`.
- `CreakingHeart#getCreakingHeartState()` / `setCreakingHeartState(State)` with `State`
  `UPROOTED`, `DORMANT`, `AWAKE`; `isActive()`/`setActive(boolean)` are deprecated for removal.

Renamed accessors (old names kept as deprecated defaults):
- `Switch#getAttachedFace()` / `setAttachedFace(FaceAttachable.AttachedFace)` replace `getFace()`/`setFace(Face)`.
- `SculkSensor#getSculkSensorPhase()` / `setSculkSensorPhase(Phase)` replace `getPhase()`/`setPhase(Phase)`.
- `CaveVinesPlant#hasBerries()` replaces `isBerries()`.
- `Vault#getVaultState()` / `setVaultState(State)` back the old `getTrialSpawnerState()` names.

New setters: `Jukebox#setHasRecord(boolean)`, `Lectern#setHasBook(boolean)`.

## How to use
```java
if (block.getBlockData() instanceof FlowerBed bed) { // pink petals and wildflowers
    bed.setFlowerAmount(bed.getMaximumFlowerAmount());
    block.setBlockData(bed);
}
if (block.getBlockData() instanceof Crafter crafter) {
    Orientation facing = crafter.getOrientation();
}
```

## Migration
Change variables typed `Crafter.Orientation`/`Jigsaw.Orientation` to `org.bukkit.block.Orientation`,
`MossyCarpet.Height` to `Wall.Height`, and `PinkPetals` checks to `FlowerBed` (also matches
wildflowers). Compiled plugins keep working because Paper rewrites the old enum references.
