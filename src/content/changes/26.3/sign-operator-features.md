---
title: "Signs can now allow operator features such as command click events"
summary: "Sign#isOperatorFeaturesAllowed() and setOperatorFeaturesAllowed(boolean) control whether supported click events in sign lines run when the sign is used; the old front-side shortcut methods on Sign became default methods."
version: "26.3"
build: 238
date: 2026-11-02
type: added
breaking: false
areas: [blocks, text]
classes:
  - org.bukkit.block.Sign
prs: [14451]
commits: ["df120fd8b5"]
---

## What changed
A vanilla sign can be flagged to allow "operator features": supported click events placed on the
root component of each line run when the player uses that side of the sign. The flag could not be
read or set through the API.

## Now
- `boolean Sign#isOperatorFeaturesAllowed()`
- `void Sign#setOperatorFeaturesAllowed(boolean allowed)`

The deprecated front-side shortcuts on `Sign` (`lines()`, `line(int)`, `line(int, Component)`,
`getLines()`, `getLine(int)`, `setLine(int, String)`, `isGlowingText()`, `setGlowingText(boolean)`,
`getColor()`, `setColor(DyeColor)`) and `isEditable()`/`setEditable(boolean)` are now default
methods that delegate to `getSide(Side.FRONT)` and to `isWaxed()`/`setWaxed(boolean)`.
`getColor()` is now annotated `@Nullable`.

## How to use
```java
Sign sign = (Sign) block.getState();
sign.getSide(Side.FRONT).line(1, Component.text("[Warp]")
    .clickEvent(ClickEvent.runCommand("/warp spawn")));
sign.setOperatorFeaturesAllowed(true);
sign.setWaxed(true);
sign.update();
```
