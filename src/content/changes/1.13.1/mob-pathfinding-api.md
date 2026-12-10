---
title: "Mobs can now be told where to walk with the Pathfinder API"
summary: "Mob#getPathfinder() returns a Pathfinder that can compute paths, move a mob to a location or entity at a chosen speed, inspect the current path and stop pathfinding."
version: "1.13.1"
build: 238
date: 2018-09-09
type: added
breaking: false
areas: [entities]
classes:
  - com.destroystokyo.paper.entity.Pathfinder
  - com.destroystokyo.paper.entity.Pathfinder.PathResult
  - org.bukkit.entity.Mob
prs: []
commits: ["16efbae731", "05edb779e0", "55afdc44c9", "b3a9fc3bf9"]
---

## What changed
`16efbae731` added `com.destroystokyo.paper.entity.Pathfinder`, available from `Mob#getPathfinder()`.
A day later `b3a9fc3bf9` renamed the methods to their final names (all within build 238):

| First name | Final name |
| --- | --- |
| `hasDestination()` | `hasPath()` |
| `getCurrentDestination()` | `getCurrentPath()` |
| `calculateDestination(...)` | `findPath(...)` |
| `setDestination(...)` | `moveTo(...)` |
| `PathResult#getLocation()` | `PathResult#getFinalPoint()` |
| `PathResult#getNextPointLocation()` | `PathResult#getNextPoint()` |

`05edb779e0` made `PathResult#getNextPointIndex()` return a plain `int`. The `55afdc44c9` commit notes that
`EntityPathfindEvent` can be cancelled to stop the mob's own AI from overriding a path a plugin set.

## Before
Making a mob walk somewhere required calling the mob's NMS navigation directly, which changed with
every Minecraft version.

## Now
```java
// org.bukkit.entity.Mob
Pathfinder getPathfinder();

// com.destroystokyo.paper.entity.Pathfinder
Mob getEntity();
void stopPathfinding();
boolean hasPath();
@Nullable PathResult getCurrentPath();
@Nullable PathResult findPath(Location loc);
@Nullable PathResult findPath(LivingEntity target);
default boolean moveTo(Location loc);
default boolean moveTo(Location loc, double speed);       // speed 1 = normal
default boolean moveTo(LivingEntity target);
default boolean moveTo(LivingEntity target, double speed);
default boolean moveTo(PathResult path);
boolean moveTo(PathResult path, double speed);

// Pathfinder.PathResult
List<Location> getPoints();
int getNextPointIndex();
@Nullable Location getNextPoint();
@Nullable Location getFinalPoint();   // closest point the path can reach
```

## How to use
```java
public void sendGuard(Mob guard, Location post) {
    Pathfinder pathfinder = guard.getPathfinder();
    Pathfinder.PathResult path = pathfinder.findPath(post);
    if (path != null && path.getFinalPoint() != null
            && path.getFinalPoint().distanceSquared(post) < 4) {
        pathfinder.moveTo(path, 1.2);
    }
}
```
