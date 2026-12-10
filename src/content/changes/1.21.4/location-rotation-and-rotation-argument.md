---
title: "Rotation helpers on Location, a Rotation type and a rotation command argument"
summary: "Location gained setRotation, addRotation and subtractRotation (with float or Rotation parameters), io.papermc.paper.math.Rotation was added, and ArgumentTypes.rotation() parses vanilla rotation arguments in Brigadier commands."
version: "1.21.4"
build: 75
date: 2025-01-04
type: added
breaking: false
areas: [world, commands]
classes:
  - org.bukkit.Location
  - io.papermc.paper.math.Rotation
  - io.papermc.paper.command.brigadier.argument.ArgumentTypes
  - io.papermc.paper.command.brigadier.argument.resolvers.RotationResolver
prs: [11908, 12090]
commits: ["f367f107cf", "46f4fdaae3"]
---

## What changed
Changing a location's yaw and pitch took two setter calls and could not be chained. `Location` now
has chainable rotation methods (#11908, build 75). A small `Rotation` value type and a matching
command argument followed (#12090, build 150).

## Before
```java
Location loc = player.getLocation();
loc.setYaw(loc.getYaw() + 90);
loc.setPitch(0);
```

## Now
On `Location` (all mutate and return `this`; they are not world-aware):
- `setRotation(float yaw, float pitch)`, `setRotation(Rotation)`
- `addRotation(float yaw, float pitch)`, `addRotation(Rotation)`
- `subtractRotation(float yaw, float pitch)`, `subtractRotation(Rotation)`

New types:
- `io.papermc.paper.math.Rotation`: `static Rotation rotation(float yaw, float pitch)`, `yaw()`,
  `pitch()` (degrees).
- `ArgumentTypes.rotation()` returns `ArgumentType<RotationResolver>`; `RotationResolver` resolves to
  a `Rotation` using the command source (so relative `~ ~` values work).

## How to use
```java
Commands.literal("face")
    .then(Commands.argument("rotation", ArgumentTypes.rotation())
        .executes(ctx -> {
            Rotation rotation = ctx.getArgument("rotation", RotationResolver.class)
                .resolve(ctx.getSource());
            if (ctx.getSource().getExecutor() instanceof Player player) {
                player.teleport(player.getLocation().setRotation(rotation));
            }
            return Command.SINGLE_SUCCESS;
        }))
    .build();
```
