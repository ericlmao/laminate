---
title: "You can now change a world's view distance and no-tick view distance at runtime"
summary: "World#setViewDistance(int), World#getNoTickViewDistance() and World#setNoTickViewDistance(int) control how far chunks are sent and how far they are ticked, per world."
version: "1.15.2"
build: 247
date: 2020-05-06
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.World
commits: ["878c66f116"]
---

## What changed

Paper's "no-tick view distance" lets the server send chunks to players further than it ticks
them: chunks inside the no-tick distance are loaded and visible, but they and their entities are
not ticked. This commit implements it and exposes both distances per world.

## Before

The view distance came from `server.properties` / `spigot.yml` and could only be read
(`World#getViewDistance()`); changing it required a restart.

## Now

```java
// org.bukkit.World
void setViewDistance(int viewDistance);
int getNoTickViewDistance();
void setNoTickViewDistance(int viewDistance);
```

## How to use

```java
// Lower ticking distance during an event with many players, but keep the visual range
World world = Bukkit.getWorld("world");
world.setViewDistance(6);
world.setNoTickViewDistance(12);
```

## Migration

Per-player view distance methods on `Player` exist only as unimplemented placeholders in this era
and were formally deprecated in 1.16.4; use the `World` methods.
