---
title: "Position, BlockPosition and FinePosition: world-less coordinates"
summary: "New io.papermc.paper.math.Position types represent block or precise coordinates without a World; Location now implements FinePosition and Player#lookAt takes a Position."
version: "1.19.3"
build: 319
date: 2022-12-11
type: added
breaking: false
areas: [world, misc]
classes:
  - io.papermc.paper.math.Position
  - io.papermc.paper.math.BlockPosition
  - io.papermc.paper.math.FinePosition
  - org.bukkit.Location
  - org.bukkit.entity.Player
prs: [7639]
commits: ["1143b63663"]
---

## What changed
`Location` always carries a world (possibly `null`), a yaw and a pitch, and is mutable. Many APIs only
need coordinates. Paper adds immutable position types.

## Now
- `io.papermc.paper.math.Position`: `x()`, `y()`, `z()`, `blockX()`, `blockY()`, `blockZ()`,
  `isBlock()`, `isFine()`, `offset(int, int, int)`, `offset(double, double, double)`, `toCenter()`,
  `toBlock()`, `toVector()`, `toLocation(World)`. Factories: `Position.block(int, int, int)`,
  `Position.block(Location)`, `Position.fine(double, double, double)`, `Position.fine(Location)`,
  constants `Position.BLOCK_ZERO` and `Position.FINE_ZERO`.
- `BlockPosition extends Position`: integer coordinates, plus `offset(BlockFace)`,
  `offset(BlockFace, int)` and `offset(Axis, int)`.
- `FinePosition extends Position`: double coordinates.
- `org.bukkit.Location` now implements `FinePosition` (it gained `x()`, `y()`, `z()` and
  `toLocation(World)`).
- `Player#lookAt(Position, LookAnchor)` replaces `lookAt(Location, LookAnchor)`. Because `Location`
  is a `Position`, existing source code still compiles.

## How to use
```java
BlockPosition spawn = Position.block(0, 64, 0);
BlockPosition above = spawn.offset(BlockFace.UP);
Location inWorld = above.toCenter().toLocation(world);   // centre of the block

player.lookAt(Position.fine(10.5, 70, -3.5), LookAnchor.EYES);
```

## Migration
Plugins compiled against `Player#lookAt(Location, LookAnchor)` (1.19 to 1.19.2) must be recompiled;
the method descriptor changed. In 1.19.4, `BlockPosition#offset(double, double, double)` was fixed: it
used `z` for the x offset (`1d4c7806ff`).
