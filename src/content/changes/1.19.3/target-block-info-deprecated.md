---
title: "TargetBlockInfo and TargetEntityInfo are deprecated in favour of ray tracing"
summary: "Paper's TargetBlockInfo, TargetEntityInfo and FluidMode, and the LivingEntity methods that return them, are deprecated for removal; use Bukkit's ray trace methods, FluidCollisionMode and the new rayTraceEntities(int)."
version: "1.19.3"
build: 336
date: 2022-12-15
type: deprecated
breaking: false
areas: [entities, blocks]
classes:
  - com.destroystokyo.paper.block.TargetBlockInfo
  - com.destroystokyo.paper.entity.TargetEntityInfo
  - org.bukkit.entity.LivingEntity
prs: [7381]
commits: ["0262de0ddb"]
---

## What changed
Paper added target block/entity helpers before Bukkit had ray tracing. Bukkit's `RayTraceResult` and
`FluidCollisionMode` cover the same need, so Paper's types are being retired.

## Now
Deprecated for removal:
- `TargetBlockInfo`, `TargetBlockInfo.FluidMode` (each constant has a `bukkit` field with the
  matching `FluidCollisionMode`), `TargetEntityInfo`
- `LivingEntity#getTargetBlock(int)` and `getTargetBlock(int, FluidMode)`
- `LivingEntity#getTargetBlockFace(int, FluidMode)`
- `LivingEntity#getTargetBlockInfo(int)` and `getTargetBlockInfo(int, FluidMode)`
- `LivingEntity#getTargetEntityInfo(int)` and `getTargetEntityInfo(int, boolean)`

Added:
- `BlockFace getTargetBlockFace(int maxDistance, FluidCollisionMode fluidMode)`
- `RayTraceResult rayTraceEntities(int maxDistance)` and
  `RayTraceResult rayTraceEntities(int maxDistance, boolean ignoreBlocks)`

## Migration
| Deprecated | Replacement |
| --- | --- |
| `getTargetBlock(n)` | `getTargetBlockExact(n)` |
| `getTargetBlock(n, FluidMode.X)` | `getTargetBlockExact(n, FluidCollisionMode.X)` |
| `getTargetBlockFace(n, FluidMode.X)` | `getTargetBlockFace(n, FluidCollisionMode.X)` |
| `getTargetBlockInfo(n)` | `rayTraceBlocks(n)` |
| `getTargetBlockInfo(n, FluidMode.X)` | `rayTraceBlocks(n, FluidCollisionMode.X)` |
| `getTargetEntityInfo(n)` | `rayTraceEntities(n)` |
| `getTargetEntityInfo(n, ignoreBlocks)` | `rayTraceEntities(n, ignoreBlocks)` |

```java
RayTraceResult hit = player.rayTraceBlocks(5, FluidCollisionMode.NEVER);
if (hit != null && hit.getHitBlock() != null) {
    BlockFace face = hit.getHitBlockFace();
    player.sendMessage("Looking at " + hit.getHitBlock().getType() + " from " + face);
}
```
