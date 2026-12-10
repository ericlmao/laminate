---
title: "Typed nearby-entity searches on World and Location"
summary: "World and Location gain getNearbyPlayers, getNearbyLivingEntities and getNearbyEntitiesByType, with box radii and optional predicates."
version: "1.12.2"
build: 1408
date: 2018-04-30
type: added
breaking: false
areas: [world, entities]
classes:
  - org.bukkit.World
  - org.bukkit.Location
prs: [1160]
commits: ["dbc775c09c", "4f20c7ab67"]
---

## What changed
`dbc775c09c` added default methods on `World` that wrap `getNearbyEntities` and filter by type:
`getNearbyPlayers`, `getNearbyLivingEntities` and the generic `getNearbyEntitiesByType`. Each comes
with one radius, an X/Z plus Y radius, or separate X, Y and Z radii, each optionally with a
`java.util.function.Predicate`. The search area is a bounding box, not a sphere.

`4f20c7ab67` (PR #1160) added the same family to `Location`, using the location's world and position,
plus `Location#getNearbyEntities(double x, double y, double z)`. The `Location` variants throw
`IllegalArgumentException` when the location has no world.

## Before
```java
List<Player> players = new ArrayList<>();
for (Entity e : loc.getWorld().getNearbyEntities(loc, 10, 10, 10)) {
    if (e instanceof Player && ((Player) e).getGameMode() == GameMode.SURVIVAL) {
        players.add((Player) e);
    }
}
```

## Now
```java
// org.bukkit.World (each also exists without the Predicate)
default Collection<Player> getNearbyPlayers(Location loc, double radius, Predicate<Player> predicate);
default Collection<Player> getNearbyPlayers(Location loc, double xzRadius, double yRadius, Predicate<Player> predicate);
default Collection<Player> getNearbyPlayers(Location loc, double xRadius, double yRadius, double zRadius, Predicate<Player> predicate);
default Collection<LivingEntity> getNearbyLivingEntities(Location loc, double radius, Predicate<LivingEntity> predicate);
default <T extends Entity> Collection<T> getNearbyEntitiesByType(Class<? extends T> clazz, Location loc, double radius, Predicate<T> predicate);

// org.bukkit.Location (same overload set, without the Location argument)
public Collection<Entity> getNearbyEntities(double x, double y, double z);
public Collection<Player> getNearbyPlayers(double radius);
public <T extends Entity> Collection<T> getNearbyEntitiesByType(Class<? extends T> clazz, double radius);
```

## How to use
```java
Collection<Player> survivors = loc.getNearbyPlayers(10, p -> p.getGameMode() == GameMode.SURVIVAL);
Collection<Zombie> zombies = loc.getNearbyEntitiesByType(Zombie.class, 16, 4);
```
