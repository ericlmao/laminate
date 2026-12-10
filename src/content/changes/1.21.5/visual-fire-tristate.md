---
title: "Visual fire can now force an entity to look not burning"
summary: "Entity#setVisualFire(TriState) and getVisualFire() replace the boolean versions, adding a FALSE state that hides the flames on a burning entity."
version: "1.21.5"
build: 74
date: 2025-05-07
type: changed
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Entity
prs: [12303]
commits: ["cbcf75a57c"]
---

## What changed
`setVisualFire(boolean)` could only add flames (`true`) or fall back to the real fire state
(`false`). There was no way to make a burning entity look extinguished.

## Now
- `void setVisualFire(TriState fire)`: `TRUE` always shows fire, `FALSE` never shows fire,
  `NOT_SET` uses the entity's real state.
- `TriState getVisualFire()`.
- `setVisualFire(boolean)` and `isVisualFire()` are deprecated.

`TriState` is `net.kyori.adventure.util.TriState`.

## How to use
```java
// fire-immune boss that keeps burning (for the damage) but should not look like it
boss.setVisualFire(TriState.FALSE);
```

## Migration
`setVisualFire(true)` becomes `setVisualFire(TriState.TRUE)`; `setVisualFire(false)` becomes
`setVisualFire(TriState.NOT_SET)` (the old `false` did not hide real fire).
