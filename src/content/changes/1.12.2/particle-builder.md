---
title: "ParticleBuilder and receiver-aware spawnParticle make sending particles simpler"
summary: "A fluent ParticleBuilder (Particle#builder()) and new World#spawnParticle overloads let plugins choose exactly which players see a particle, set a source player for visibility checks, and force long-range display."
version: "1.12.2"
build: 1409
date: 2018-05-01
type: added
breaking: false
areas: [particles, world, players]
classes:
  - com.destroystokyo.paper.ParticleBuilder
  - org.bukkit.Particle
  - org.bukkit.World
prs: [1322]
commits: ["00f24317ff", "11cb276a4a", "fd4a65c566", "d4dffd1d71", "72c26039eb", "bd1d0bf426"]
---

## What changed
`00f24317ff` added `com.destroystokyo.paper.ParticleBuilder`, created with `new ParticleBuilder(particle)`
or `Particle#builder()`, and a `World#spawnParticle` overload that takes a receiver list and a source
player. The source is used "for visibility concerns" (the javadoc points at vanish plugins).
`spawn()` is documented as safe to call asynchronously.

Follow-ups on 1.12.2:

- `11cb276a4a`: `receivers(int radius)`, `receivers(int radius, boolean byDistance)` (sphere),
  `receivers(int xzRadius, int yRadius)`, `receivers(int xzRadius, int yRadius, boolean byDistance)`
  (cylinder), `receivers(int x, int y, int z)` and `receivers(Collection<Player>)`. Set the location
  first; the radius methods need it.
- `fd4a65c566`, `d4dffd1d71`, `72c26039eb`: `hasReceivers()` reports whether anyone would get the
  particle, and passing an empty receiver list no longer means "everyone".
- `bd1d0bf426` (PR #1322): `force(boolean)` and a `World#spawnParticle(..., T data, boolean force)`
  overload. Forced particles show at long range regardless of the client's particle setting. The
  builder forces by default; the existing overloads pass `true`.

## Before
`World#spawnParticle` had a dozen positional overloads and always sent to every player in range;
`Player#spawnParticle` sent to one player. Sending to a chosen group meant looping over players.

## Now
```java
// org.bukkit.Particle
public ParticleBuilder builder();

// com.destroystokyo.paper.ParticleBuilder (selection)
public ParticleBuilder location(Location location);
public ParticleBuilder location(World world, double x, double y, double z);
public ParticleBuilder count(int count);
public ParticleBuilder offset(double offsetX, double offsetY, double offsetZ);
public ParticleBuilder extra(double extra);
public <T> ParticleBuilder data(T data);
public ParticleBuilder color(Color color);           // REDSTONE, SPELL_MOB, SPELL_MOB_AMBIENT on 1.12.2
public ParticleBuilder color(int r, int g, int b);
public ParticleBuilder receivers(int radius);
public ParticleBuilder receivers(int radius, boolean byDistance);
public ParticleBuilder receivers(@Nullable Collection<Player> receivers);
public ParticleBuilder receivers(Player... receivers);
public ParticleBuilder allPlayers();
public ParticleBuilder source(Player source);
public ParticleBuilder force(boolean force);
public boolean hasReceivers();
public ParticleBuilder spawn();

// org.bukkit.World
<T> void spawnParticle(Particle particle, List<Player> receivers, Player source,
                       double x, double y, double z, int count,
                       double offsetX, double offsetY, double offsetZ, double extra, T data, boolean force);
```

## How to use
```java
Particle.FLAME.builder()
    .location(block.getLocation().add(0.5, 1.0, 0.5))
    .count(10)
    .offset(0.2, 0.2, 0.2)
    .extra(0.01)
    .receivers(32, true) // players within 32 blocks, spherical
    .spawn();
```
