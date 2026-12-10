---
title: "Entity serialization can include passengers, players and non-persistent entities"
summary: "UnsafeValues#serializeEntity(Entity, EntitySerializationFlag...) and deserializeEntity(byte[], World, boolean, boolean) add flags for forcing serialization, misc entities, passengers and players, and can restore passengers."
version: "1.21.4"
build: 48
date: 2024-12-26
type: added
breaking: false
areas: [entities, persistence]
classes:
  - org.bukkit.UnsafeValues
  - io.papermc.paper.entity.EntitySerializationFlag
prs: [11807]
commits: ["aac246ae29"]
---

## What changed
`Bukkit.getUnsafe().serializeEntity(entity)` (since 1.17.1) turns an entity into bytes that can be
spawned again later, for example for "capture a mob in an item" features. It refused dead,
non-persistent or special entities and dropped passengers. The new overloads let you opt in.

## Before
```java
byte[] data = Bukkit.getUnsafe().serializeEntity(entity); // fails for e.g. non-persistent entities
Entity copy = Bukkit.getUnsafe().deserializeEntity(data, world, false); // passengers lost
```

## Now
- `byte[] serializeEntity(Entity entity, EntitySerializationFlag... flags)`
- `Entity deserializeEntity(byte[] data, World world, boolean preserveUUID, boolean preservePassengers)`
- `io.papermc.paper.entity.EntitySerializationFlag`:
  - `FORCE`: serialize entities that would not normally be saved (dead, despawned, non-persistent).
  - `MISC`: serialize misc non-saveable entities such as lightning bolts and fishing bobbers.
  - `PASSENGERS`: include passengers.
  - `PLAYER`: allow serializing players. Deserializing player data always fails.
- The old `serializeEntity(Entity)` and `deserializeEntity(byte[], World[, boolean])` are now
  default methods calling the new ones with no flags and `preservePassengers = false`.

The deserialized entity is not in the world yet; spawn it with `Entity#spawnAt(Location)`.

## How to use
```java
byte[] data = Bukkit.getUnsafe().serializeEntity(horse, EntitySerializationFlag.PASSENGERS);
// ... store data in the item's PDC, later:
Entity restored = Bukkit.getUnsafe().deserializeEntity(data, target.getWorld(), false, true);
restored.spawnAt(target);
```
