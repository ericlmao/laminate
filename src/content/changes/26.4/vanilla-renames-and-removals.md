---
title: "Minecraft 26.4 removed or renamed some fluids, particles, sounds and tags"
summary: "Fluid.FLOWING_WATER/FLOWING_LAVA, Particle.ITEM_SNOWBALL, Sound.INTENTIONALLY_EMPTY and the ignores_poison_and_regen entity tag are gone; two bubble particles now require Float data."
version: "26.4"
build: 29
date: 2026-12-06
type: removed
breaking: true
areas: [world, particles, sound, registry, entities]
classes:
  - org.bukkit.Fluid
  - org.bukkit.Particle
  - org.bukkit.Sound
  - org.bukkit.Tag
  - org.bukkit.Effect
  - io.papermc.paper.registry.keys.FluidKeys
  - io.papermc.paper.registry.keys.SoundEventKeys
  - io.papermc.paper.registry.keys.tags.EntityTypeTagKeys
commits: ["e53c6697fd", "7a49f39879"]
---

## What changed
These constants follow vanilla data, so they changed with the Minecraft 26.4 update. Code that
references a removed constant no longer compiles, and already compiled plugins can fail when
that code runs.

## Now
**Removed**

- `Fluid.FLOWING_LAVA`, `Fluid.FLOWING_WATER` and `FluidKeys.FLOWING_LAVA`, `FluidKeys.FLOWING_WATER`.
  Only `Fluid.EMPTY`, `Fluid.LAVA` and `Fluid.WATER` remain.
- `Particle.ITEM_SNOWBALL`.
- `Sound.INTENTIONALLY_EMPTY` and `SoundEventKeys.INTENTIONALLY_EMPTY`.
- `Tag.ENTITY_TYPES_IGNORES_POISON_AND_REGEN` and `EntityTypeTagKeys.IGNORES_POISON_AND_REGEN`.
  Vanilla split it into `immune_to_poison` and `immune_to_regeneration`.
- `EntityTypeTagKeys.FREEZE_IMMUNE_ENTITY_TYPES` (renamed to `IMMUNE_TO_FREEZING`).

**Deprecated for removal**

- `Tag.ENTITY_TYPES_FREEZE_IMMUNE_ENTITY_TYPES` is kept as an alias of the new
  `Tag.ENTITY_TYPES_IMMUNE_TO_FREEZING`.
- `Effect.DISPENSER_PROJECTILE_LAUNCH`, `Effect.FIREWORK_SHOOT` (see
  `Sound.ENTITY_FIREWORK_ROCKET_LAUNCH`) and `Effect.WIND_CHARGE_SHOOT` (see
  `Sound.ENTITY_WIND_CHARGE_THROW`): the level events no longer exist.

**Changed**

- `Particle.CURRENT_DOWN` now takes a `Float` data value (the radius, non-negative) and
  `Particle.BUBBLE_COLUMN_UP` a `Float` (the pop chance, 0 to 1). Spawning them without data
  now throws `IllegalArgumentException` ("missing required data").

## How to use
```java
// 26.3
world.spawnParticle(Particle.BUBBLE_COLUMN_UP, location, 10);
// 26.4
world.spawnParticle(Particle.BUBBLE_COLUMN_UP, location, 10, 0, 0, 0, 0, 0.5f);

boolean immune = Tag.ENTITY_TYPES_IMMUNE_TO_POISON.isTagged(entity.getType())
    && Tag.ENTITY_TYPES_IMMUNE_TO_REGENERATION.isTagged(entity.getType());
```

## Migration
- Replace `FLOWING_WATER`/`FLOWING_LAVA` checks with `WATER`/`LAVA`. To tell a source block from
  flowing liquid, check the block's `Levelled` data.
- Replace `ENTITY_TYPES_IGNORES_POISON_AND_REGEN` with `ENTITY_TYPES_IMMUNE_TO_POISON` and/or
  `ENTITY_TYPES_IMMUNE_TO_REGENERATION`, and `FREEZE_IMMUNE_ENTITY_TYPES` with
  `ENTITY_TYPES_IMMUNE_TO_FREEZING`.
- Pass a `Float` when spawning `CURRENT_DOWN` or `BUBBLE_COLUMN_UP`.
- For `ITEM_SNOWBALL`, `Particle.ITEM` with an `ItemStack` of `Material.SNOWBALL` as data shows
  snowball item fragments.
