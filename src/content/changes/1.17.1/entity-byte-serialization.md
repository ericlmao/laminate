---
title: "Entities can be serialized to bytes and spawned again later"
summary: "UnsafeValues#serializeEntity and deserializeEntity turn an entity into raw NBT bytes and back, and Entity#spawnAt spawns a deserialized entity into the world."
version: "1.17.1"
build: 378
date: 2021-11-11
type: added
breaking: false
areas: [entities, persistence]
classes:
  - org.bukkit.UnsafeValues
  - org.bukkit.entity.Entity
prs: [6826]
commits: ["cc2ecbc407"]
---

## What changed
Paper already had raw byte serialization for item stacks. #6826 adds the same for entities, plus a
way to put the deserialized entity into a world:

```java
// UnsafeValues
byte[] serializeEntity(Entity entity);
default Entity deserializeEntity(byte[] data, World world);            // new UUID
Entity deserializeEntity(byte[] data, World world, boolean preserveUUID);

// Entity
default boolean spawnAt(@NotNull Location location);                    // SpawnReason.DEFAULT
boolean spawnAt(@NotNull Location location, @NotNull CreatureSpawnEvent.SpawnReason reason);
```

Use `spawnAt` to place a deserialized entity in the world. Its javadoc says it fires the same events
as a normal spawn, and returns `false` without spawning if the entity is already spawned or was
despawned before.

## Before
Storing a mob (with its equipment, name, attributes and data) meant copying individual properties or
using NMS to write NBT.

## Now
A mob can be stored as bytes in a database, a `PersistentDataContainer` or a file and restored later.

## How to use
```java
// Capture
byte[] data = Bukkit.getUnsafe().serializeEntity(pet);
pet.remove();
storage.put(owner.getUniqueId(), data);

// Restore at the owner's location, keeping the original UUID
Entity restored = Bukkit.getUnsafe().deserializeEntity(storage.get(owner.getUniqueId()), owner.getWorld(), true);
restored.spawnAt(owner.getLocation(), CreatureSpawnEvent.SpawnReason.CUSTOM);
```
Keep `preserveUUID` false if the original entity might still exist, to avoid duplicate UUIDs.
