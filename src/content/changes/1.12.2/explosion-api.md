---
title: "Explosions can now have a source entity and be created from a Location"
summary: "World#createExplosion gains Location and source-entity overloads, and Location#createExplosion creates explosions in place."
version: "1.12.2"
build: 1276
date: 2017-12-19
type: added
breaking: false
areas: [world, entities]
classes:
  - org.bukkit.World
  - org.bukkit.Location
prs: []
commits: ["93376977a3", "980d53d156"]
---

## What changed
`93376977a3` added `World#createExplosion(Location, float power, boolean setFire, boolean breakBlocks)`.
`980d53d156` ("Expand Explosions API") folded it into a larger set: every overload can take a
`source` entity, and `Location` got its own `createExplosion` methods. The javadoc describes `source` as "the source entity of
the explosion".

All methods return `false` if the explosion was cancelled.

## Before
Bukkit only had coordinate-based `createExplosion(double, double, double, float, boolean, boolean)`
without a source entity.

## Now
```java
// org.bukkit.World
boolean createExplosion(Entity source, Location loc, float power, boolean setFire, boolean breakBlocks);
default boolean createExplosion(Entity source, Location loc, float power, boolean setFire);
default boolean createExplosion(Entity source, Location loc, float power);
default boolean createExplosion(Entity source, float power, boolean setFire, boolean breakBlocks); // at the source's location
default boolean createExplosion(Entity source, float power, boolean setFire);
default boolean createExplosion(Entity source, float power);
default boolean createExplosion(Location loc, float power, boolean setFire, boolean breakBlocks);

// org.bukkit.Location
public boolean createExplosion(float power);
public boolean createExplosion(float power, boolean setFire);
public boolean createExplosion(float power, boolean setFire, boolean breakBlocks);
public boolean createExplosion(Entity source, float power);
public boolean createExplosion(Entity source, float power, boolean setFire);
public boolean createExplosion(Entity source, float power, boolean setFire, boolean breakBlocks);
```
`power` 4 is TNT.

## How to use
```java
// A grenade thrown by a player, with the player as the explosion source
Location impact = snowball.getLocation();
impact.createExplosion(thrower, 2.5f, false, false);
```
