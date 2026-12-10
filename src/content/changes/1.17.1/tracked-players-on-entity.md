---
title: "getTrackedPlayers() now works on every entity"
summary: "Entity#getTrackedPlayers() returns the players within an entity's tracking range; it moved up from Player, so it is available for mobs, items and other entities."
version: "1.17.1"
build: 375
date: 2021-11-08
type: changed
breaking: false
areas: [entities, players, network]
classes:
  - org.bukkit.entity.Entity
  - org.bukkit.entity.Player
prs: [6569]
commits: ["87121cef29"]
---

## What changed
Paper's `Player#getTrackedPlayers()` was moved to `org.bukkit.entity.Entity`. It returns the players
within the entity's tracking range, that is, the players whose clients currently know about the
entity and receive its updates.

## Before
Only players had the method. For any other entity, plugins had to check distances against the
entity tracking range from `spigot.yml` themselves.

## Now
```java
// Entity
@NotNull Set<Player> getTrackedPlayers();
```
`Player` inherits it, so existing calls on players still compile.

## How to use
```java
// Send a packet-based effect only to players that can see this armor stand
for (Player viewer : armorStand.getTrackedPlayers()) {
    viewer.spawnParticle(Particle.VILLAGER_HAPPY, armorStand.getLocation(), 5);
}
```

## Migration
Plugins compiled against 1.17 that call `Player#getTrackedPlayers()` keep working: the method now
resolves through the `Entity` superinterface.
