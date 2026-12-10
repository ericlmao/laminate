---
title: "Signs have a front and a back side; edit text per side"
summary: "Minecraft 1.20 made both sides of a sign writable. Side.BACK is final API, HumanEntity#openSign takes a Side, and the old whole-sign text, colour and glow methods are deprecated in favour of Sign#getSide(Side)."
version: "1.20"
date: 2023-06-09
type: changed
breaking: false
areas: [blocks, players, events]
classes:
  - org.bukkit.block.Sign
  - org.bukkit.block.sign.Side
  - org.bukkit.block.sign.SignSide
  - org.bukkit.entity.HumanEntity
  - io.papermc.paper.event.player.PlayerSignCommandPreprocessEvent
---

## What changed
Since Minecraft 1.20 every sign has two writable sides, each with its own four lines, dye colour and
glowing state. The API now treats a sign as two `SignSide` objects. This came with the Minecraft
update itself (the update commits are not part of the build data), so no Paper PR is linked here.

## Before
```java
sign.line(0, Component.text("Shop"));
sign.setColor(DyeColor.RED);
sign.setGlowingText(true);
player.openSign(sign);
```
All of these act on the front side only.

## Now
- `Side` has `FRONT` and `BACK`.
- `SignSide Sign#getSide(Side side)` returns the text holder for one side. `SignSide` has
  `lines()`, `line(int)`, `line(int, Component)`, `isGlowingText()`, `setGlowingText(boolean)` and
  the `Colorable` methods `getColor()`/`setColor(DyeColor)`.
- `Sign#line(int)`, `Sign#line(int, Component)`, `Sign#getColor()`, `Sign#setColor(DyeColor)`,
  `Sign#isGlowingText()` and `Sign#setGlowingText(boolean)` are deprecated; they only touch the
  front.
- `HumanEntity#openSign(Sign, Side)` opens the editor for a given side; `openSign(Sign)` is
  deprecated.
- Paper's `PlayerSignCommandPreprocessEvent#getSide()` tells you which side held the clicked
  command.

## How to use
```java
Sign sign = (Sign) block.getState();
SignSide back = sign.getSide(Side.BACK);
back.line(0, Component.text("Back text"));
back.setColor(DyeColor.BLUE);
sign.update();

player.openSign(sign, Side.FRONT);
```

## Migration
Replace each whole-sign call with `sign.getSide(Side.FRONT)` plus the same method on `SignSide`.
The deprecated methods keep working for the front side.
