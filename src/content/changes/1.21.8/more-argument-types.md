---
title: "More vanilla command argument types: angle, axes, column positions and block-in-world predicates"
summary: "ArgumentTypes gained angle(), axes(), columnBlockPosition(), columnFinePosition() and blockInWorldPredicate(), mirroring the vanilla argument types used by commands like /tp, /fill and /execute if block."
version: "1.21.8"
build: 48
date: 2025-08-23
type: added
breaking: false
areas: [commands]
classes:
  - io.papermc.paper.command.brigadier.argument.ArgumentTypes
  - io.papermc.paper.command.brigadier.argument.AxisSet
  - io.papermc.paper.command.brigadier.argument.position.ColumnBlockPosition
  - io.papermc.paper.command.brigadier.argument.position.ColumnFinePosition
  - io.papermc.paper.command.brigadier.argument.predicate.BlockInWorldPredicate
  - io.papermc.paper.command.brigadier.argument.resolvers.AngleResolver
  - io.papermc.paper.command.brigadier.argument.resolvers.ColumnBlockPositionResolver
  - io.papermc.paper.command.brigadier.argument.resolvers.ColumnFinePositionResolver
prs: [12665]
commits: ["42b653b197"]
---

## What changed
Paper's Brigadier API exposes vanilla argument types through `ArgumentTypes`. Several types that
vanilla commands use were missing, so plugins had to parse those inputs as strings.

## Now
| Method | Argument type | Parsed value |
| --- | --- | --- |
| `ArgumentTypes.angle()` | `AngleResolver` | `float resolve(CommandSourceStack)`; supports relative `~` angles |
| `ArgumentTypes.axes()` | `AxisSet` | a `Set<Axis>` such as `xz` |
| `ArgumentTypes.columnBlockPosition()` | `ColumnBlockPositionResolver` | `ColumnBlockPosition` (`blockX()`, `blockZ()`, `toPosition(int y)`) |
| `ArgumentTypes.columnFinePosition()` / `columnFinePosition(boolean centerIntegers)` | `ColumnFinePositionResolver` | `ColumnFinePosition` (`x()`, `z()`, `toPosition(double y)`) |
| `ArgumentTypes.blockInWorldPredicate()` | `BlockInWorldPredicate` | `testBlock(Block)` / `testBlock(Block, boolean loadChunks)` returning `Result.TRUE`, `FALSE` or `UNLOADED_CHUNK` |

## How to use
```java
Commands.literal("topat")
    .then(Commands.argument("column", ArgumentTypes.columnBlockPosition())
        .executes(ctx -> {
            ColumnBlockPosition column = ctx.getArgument("column", ColumnBlockPositionResolver.class)
                .resolve(ctx.getSource());
            if (ctx.getSource().getExecutor() instanceof Player player) {
                World world = player.getWorld();
                int y = world.getHighestBlockYAt(column.blockX(), column.blockZ()) + 1;
                player.teleport(column.toPosition(y).toLocation(world));
            }
            return Command.SINGLE_SUCCESS;
        }))
    .build();
```
