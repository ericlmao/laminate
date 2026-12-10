---
title: "EFFECT, INSTANT_EFFECT, DRAGON_BREATH and FLASH particles now require data"
summary: "Four particles gained a data type in 1.21.9: EFFECT and INSTANT_EFFECT take the new Particle.Spell (color and power), DRAGON_BREATH takes a Float and FLASH takes a Color; spawning them without data now throws."
version: "1.21.9"
build: 1
date: 2025-09-17
type: changed
breaking: true
areas: [particles]
classes:
  - org.bukkit.Particle
  - org.bukkit.Particle$Spell
prs: []
commits: ["7e706369b4", "a3c89a8f95"]
---

## What changed
Minecraft 1.21.9 made several particles configurable. Paper's `Particle` enum now reports a data
type for them:

| Particle | Data type before | Data type now |
| --- | --- | --- |
| `EFFECT` | none (`Void`) | `Particle.Spell` |
| `INSTANT_EFFECT` | none | `Particle.Spell` |
| `DRAGON_BREATH` | none | `Float` (power of the breath) |
| `FLASH` | none | `Color` |

New class `Particle.Spell` with constructor `Spell(Color color, float power)` and getters
`getColor()` and `getPower()`. A new particle `COPPER_FIRE_FLAME` (no data) was also added.

## Before
```java
player.spawnParticle(Particle.EFFECT, location, 10);
```

## Now
The server checks `Particle#getDataType()` and throws `IllegalArgumentException`
("missing required data") when a particle that needs data is spawned with `null`. The call
above now fails. Pass the data:

## How to use
```java
player.spawnParticle(Particle.EFFECT, location, 10,
    new Particle.Spell(Color.fromRGB(0x55FF55), 1.0f));
world.spawnParticle(Particle.DRAGON_BREATH, location, 20, 0.5f);
world.spawnParticle(Particle.FLASH, location, 1, Color.WHITE);
```

`ParticleBuilder#color(Color, float)` accepts `Particle.Spell` particles from 1.21.10
(PR 13128).

## Migration
Search your code for `Particle.EFFECT`, `INSTANT_EFFECT`, `DRAGON_BREATH` and `FLASH` and add a
data argument. `SCULK_CHARGE`'s `Float` is now documented as the angle in radians.
