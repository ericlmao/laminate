---
title: "Mooshrooms hold a list of stew effects; the single-effect methods now throw"
summary: "MushroomCow#getStewEffects and setStewEffects work with SuspiciousEffectEntry lists, because a brown mooshroom can store several effects; the old single-effect getters and setters throw UnsupportedOperationException."
version: "1.20.2"
build: 316
date: 2023-12-03
type: changed
breaking: true
areas: [entities, potions]
classes:
  - org.bukkit.entity.MushroomCow
  - io.papermc.paper.potion.SuspiciousEffectEntry
prs: [9934]
commits: ["5cbd5352b4"]
---

## What changed
Since Minecraft 1.20.2 a brown mooshroom stores a list of suspicious stew effects. Paper's older
API assumed exactly one effect and one duration. It now uses a list of entries.

## Before
```java
cow.setStewEffect(PotionEffectType.NIGHT_VISION);
cow.setStewEffectDuration(100);
```

## Now
- `io.papermc.paper.potion.SuspiciousEffectEntry`: `effect()` and `duration()` (ticks), created with
  `SuspiciousEffectEntry.create(PotionEffectType, int duration)`.
- `List<SuspiciousEffectEntry> MushroomCow#getStewEffects()`: an immutable list.
- `void MushroomCow#setStewEffects(List<SuspiciousEffectEntry>)`.
- `getStewEffectType()`, `setStewEffect(PotionEffectType)`, `getStewEffectDuration()` and
  `setStewEffectDuration(int)` are `@Deprecated(forRemoval = true)` and **throw
  `UnsupportedOperationException`**.

## How to use
```java
MushroomCow cow = world.spawn(location, MushroomCow.class, c -> {
    c.setVariant(MushroomCow.Variant.BROWN);
    c.setStewEffects(List.of(
        SuspiciousEffectEntry.create(PotionEffectType.NIGHT_VISION, 100),
        SuspiciousEffectEntry.create(PotionEffectType.SPEED, 60)));
});
```

## Migration
Any call to the four single-effect methods now fails at runtime. Replace them with
`getStewEffects()`/`setStewEffects(List)`. In 1.20.4 Bukkit added another set of methods
(`addEffectToNextStew` and friends); see the 1.20.4 roundup.
