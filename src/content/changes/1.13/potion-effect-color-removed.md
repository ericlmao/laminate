---
title: "PotionEffect#withColor is gone; use withIcon"
summary: "Paper's PotionEffect copy helpers dropped withColor(Color) and withParticles(boolean, Color) because upstream removed effect colours in 1.13, and gained withIcon(boolean)."
version: "1.13"
build: 87
date: 2018-08-04
type: removed
breaking: true
areas: [potions]
classes:
  - org.bukkit.potion.PotionEffect
prs: []
commits: ["7fe0b31e5f"]
---

## What changed
The [`PotionEffect#with...` helpers](/laminate/changes/1.12.2/smaller-api-changes/) from 1.12.2 were
adjusted to the 1.13 `PotionEffect`, which no longer has a colour but has an `icon` flag. The commit
message notes the colour value "appears that value was never even used anyways".

- Removed: `withParticles(boolean particles, Color color)`, `withColor(Color color)`.
- Added: `withIcon(boolean icon)`.
- `withType`, `withDuration`, `withAmplifier`, `withAmbient` and `withParticles(boolean)` keep the
  icon flag of the original effect.

## Before
```java
PotionEffect tinted = effect.withColor(Color.RED);
```

## Now
```java
public PotionEffect withIcon(boolean icon);
```

## Migration
Remove calls to `withColor` and the two-argument `withParticles`; potion effect colour is not a
per-effect setting in 1.13. Use `withIcon(false)` to hide the HUD icon.
