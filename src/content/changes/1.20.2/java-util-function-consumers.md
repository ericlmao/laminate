---
title: "Spawn, drop and launch callbacks take java.util.function.Consumer"
summary: "World#spawn, dropItem, generateTree and ProjectileSource#launchProjectile now take java.util.function.Consumer instead of org.bukkit.util.Consumer, which is deprecated."
version: "1.20.2"
build: 236
date: 2023-10-14
type: changed
breaking: false
areas: [world, entities]
classes:
  - org.bukkit.RegionAccessor
  - org.bukkit.World
  - org.bukkit.projectiles.ProjectileSource
  - org.bukkit.util.Consumer
prs: [9836, 9939]
commits: ["e4d184f39d", "b37bbcfd98"]
---

## What changed
Bukkit replaced its own `org.bukkit.util.Consumer` with the JDK's `java.util.function.Consumer` in
all spawn and drop methods. Paper did the same for its own `launchProjectile` overload with a
consumer (#9836). Later in the same release (#9939), Paper widened these parameters, and its own
`Consumer`/`Predicate` parameters elsewhere (`World#getNearbyLivingEntities`/`getNearbyPlayers`,
`Location#getNearby...`, async chunk callbacks, ray trace filters), to `? super T`, so a
`Predicate<Entity>` can be passed where a `Predicate<Player>` was required.

## Before
```java
world.spawn(location, Zombie.class, (org.bukkit.util.Consumer<Zombie>) zombie -> zombie.setBaby());
```

## Now
- `RegionAccessor#spawn(Location, Class<T>, java.util.function.Consumer<? super T>)` and the
  overloads with `SpawnReason` and `boolean randomizeData`.
- `RegionAccessor#spawnEntity(Location, EntityType, SpawnReason, Consumer)`,
  `generateTree(Location, Random, TreeType, Consumer)`.
- `World#dropItem(Location, ItemStack, Consumer<? super Item>)` and `dropItemNaturally(...)`.
- `ProjectileSource#launchProjectile(Class<? extends T>, Vector, java.util.function.Consumer<? super T>)`.
- `org.bukkit.util.Consumer` is deprecated; it now extends `java.util.function.Consumer`.

## How to use
```java
Arrow arrow = player.launchProjectile(Arrow.class, null, a -> a.setCritical(true));
Zombie zombie = world.spawn(location, Zombie.class, z -> z.setBaby());
```

## Migration
Lambdas compile unchanged. Code that declared variables or fields of type
`org.bukkit.util.Consumer` should switch to `java.util.function.Consumer`. Plugins compiled against
older versions keep working, because Bukkit's consumer still extends the JDK one.
