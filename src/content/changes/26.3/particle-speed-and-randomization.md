---
title: "Particles now take a separate speed per axis and a randomization type"
summary: "Minecraft 26.3 split the particle 'extra' value into X/Y/Z speeds and added offset randomization modes; ParticleBuilder#speed and Particle.RandomizationType expose them, and ParticleBuilder#extra is deprecated for removal."
version: "26.3"
build: 1
date: 2026-09-15
type: added
breaking: false
areas: [particles]
classes:
  - com.destroystokyo.paper.ParticleBuilder
  - org.bukkit.Particle
  - org.bukkit.World
  - org.bukkit.entity.Player
commits: ["2307f8f477"]
---

## What changed
The particle packet used to carry one "extra" number (usually the speed). In 26.3 it carries a
speed for each axis and a randomization mode for how offsets and speeds are scattered. The Bukkit
methods call that parameter `speed` now, and new overloads accept the full set.

## Before
```java
new ParticleBuilder(Particle.FLAME).location(loc).count(20).offset(1, 0, 1).extra(0.05).spawn();
```

## Now
- `ParticleBuilder#speed(double)` (all axes), `speed(double x, double y, double z)`,
  `speedX()`, `speedY()`, `speedZ()`.
- `ParticleBuilder#randomizationType(Particle.RandomizationType)` and `randomizationType()`.
- `Particle.RandomizationType`:
  - `DEFAULT`: each offset axis and each speed axis is multiplied by its own Gaussian random value (mean 0, standard deviation 1).
  - `ALTERNATIVE`: each offset axis is multiplied by a uniform random value in [0, 1); speed is unchanged.
  - `ALTERNATIVE_WITH_SPEED`: offsets and speeds are both multiplied by uniform random values in [0, 1).
- `World#spawnParticle(Particle, List<Player> receivers, Player source, double x, double y, double z, int count, double offsetX, double offsetY, double offsetZ, double speedX, double speedY, double speedZ, T data, boolean force, Particle.RandomizationType)`
  is the new full overload; `Player#spawnParticle` has a matching one without receivers/source.
- `ParticleBuilder#extra()` and `extra(double)` are deprecated for removal; `extra(double)` now
  calls `speed(double)`.

## How to use
```java
new ParticleBuilder(Particle.CLOUD)
    .location(player.getLocation())
    .count(30)
    .offset(0.5, 0, 0.5)
    .speed(0, 0.2, 0)                       // drift upwards only
    .randomizationType(Particle.RandomizationType.ALTERNATIVE_WITH_SPEED)
    .receivers(32)
    .spawn();
```

## Migration
Replace `extra(x)` with `speed(x)`. Existing `spawnParticle` overloads keep working; their last
`double` parameter is the speed applied to all three axes with `RandomizationType.DEFAULT`.
