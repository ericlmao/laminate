---
title: "Find which sign side faces a player; string sign methods are deprecated"
summary: "Sign#getInteractableSideFor tells you which side of a sign an entity or position is in front of, SignSide's String line methods are deprecated for the Component ones, and Player#sendSignChange is deprecated for sendBlockUpdate."
version: "1.20.1"
build: 68
date: 2023-07-08
type: added
breaking: false
areas: [blocks, players, text]
classes:
  - org.bukkit.block.Sign
  - org.bukkit.block.sign.SignSide
  - org.bukkit.entity.Player
prs: [9388, 9467, 9382]
commits: ["5de0f8ac48", "805fdd83b3", "b1334b5105"]
---

## What changed
With two-sided signs, plugins often need to know which side a player is looking at. Paper adds a
helper for that, and deprecates sign methods that do not fit the two-sided, Component-based API.

## Before
You had to compute the side yourself from the sign's rotation and the player's position. Fake sign
text was sent with `Player#sendSignChange(Location, List<Component>, ...)`.

## Now
- `Side Sign#getInteractableSideFor(Entity entity)`
- `Side Sign#getInteractableSideFor(Position position)`
- `Side Sign#getInteractableSideFor(double x, double z)`

  Each returns the side that faces the given entity or coordinates, the same way vanilla decides
  which side a click edits.
- `SignSide#getLines()`, `getLine(int)` and `setLine(int, String)` are deprecated in favour of
  `lines()`, `line(int)` and `line(int, Component)` (#9467).
- All `Player#sendSignChange(...)` overloads are deprecated (#9382). The replacement is
  `Player#sendBlockUpdate(Location, TileState)` with a virtual sign state created from
  `BlockData#createBlockState()`; both methods were added by Bukkit in this release.

## How to use
```java
@EventHandler
public void onInteract(PlayerInteractEvent event) {
    if (event.getClickedBlock() != null && event.getClickedBlock().getState() instanceof Sign sign) {
        Side side = sign.getInteractableSideFor(event.getPlayer());
        Component first = sign.getSide(side).line(0);
        event.getPlayer().sendMessage(Component.text("You clicked: ").append(first));
    }
}

// Showing fake sign text to one player:
Sign fake = (Sign) Material.OAK_SIGN.createBlockData().createBlockState();
fake.getSide(Side.FRONT).line(0, Component.text("Only you see this"));
player.sendBlockUpdate(location, fake);
```

## Migration
Replace `sendSignChange(location, lines)` with a virtual `Sign` state and `sendBlockUpdate`, as
shown above. Replace `SignSide#setLine(i, String)` with `line(i, Component.text(...))`.
