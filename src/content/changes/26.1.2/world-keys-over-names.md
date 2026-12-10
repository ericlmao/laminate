---
title: "World keys are now the preferred world identity; world names are obsolete"
summary: "WorldInfo is now Keyed, ChunkSnapshot gains getWorldKey(), Location serializes a world_key, WorldCreator(name, key) is deprecated, and the name-based getters (getWorld(String), WorldInfo#getName, WorldCreator#name) are marked obsolete."
version: "26.1.2"
build: 6
date: 2026-04-15
type: changed
breaking: true
areas: [world, persistence]
classes:
  - org.bukkit.generator.WorldInfo
  - org.bukkit.ChunkSnapshot
  - org.bukkit.Location
  - org.bukkit.WorldCreator
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [13760, 13824]
commits: ["78eb3aaf13", "651d8481b7", "ef4e85d6db"]
---

## What changed
With the 26.1 world storage layout (worlds live under `dimensions/<namespace>/<key>`), the
namespaced key is the stable identity of a world, and the old "Bukkit world name" is a legacy
label. Paper 26.1.2 starts moving the API in that direction.

## Before
- Worlds were usually looked up and stored by name: `Bukkit.getWorld("world_nether")`.
- `Location#serialize()` wrote `world: <name>`.
- `new WorldCreator(name, key)` and `WorldCreator.ofNameAndKey(name, key)` accepted both; in 26.1.1
  a key that did not match the name threw `UnsupportedOperationException`.

## Now
- `WorldInfo` (and therefore `World`) now extends `Keyed`, so `getKey()` is available on the
  `WorldInfo` passed to chunk generators and biome providers. `WorldInfo#getName()` is
  `@ApiStatus.Obsolete`.
- `ChunkSnapshot#getWorldKey()` returns the world's `Key`; `ChunkSnapshot#getWorldName()` is obsolete.
- `Server#getWorld(String)` / `Bukkit.getWorld(String)` are obsolete; use `getWorld(NamespacedKey)`
  or `getWorld(Key)`.
- `Location#serialize()` writes `world_key: "<namespace>:<key>"` instead of `world: <name>`.
  `Location.deserialize` accepts either field, and still throws `IllegalArgumentException("unknown world")`
  if the referenced world is not loaded.
- `WorldCreator`:
  - `new WorldCreator(String name)` is obsolete but remains the way to load an unconverted pre-26.1
    world by its folder name.
  - `new WorldCreator(NamespacedKey)` / `WorldCreator.ofKey(NamespacedKey)` are preferred for new
    and already migrated worlds. For keys outside the `minecraft` namespace the legacy name becomes
    `<namespace>_<key>`; for `minecraft:<name>` it is `<name>`, so legacy worlds can be loaded by
    `NamespacedKey.minecraft(name)`.
  - `new WorldCreator(String, NamespacedKey)` is deprecated; passing both a name and a key now throws
    `IllegalArgumentException`, and one of them may be `null`.
  - `WorldCreator.ofNameAndKey(String, NamespacedKey)` is deprecated and throws
    `IllegalArgumentException` if the key is not the default key for that name.
  - `WorldCreator#name()` is obsolete; prefer `key()`.

## How to use
```java
// Create or load a plugin world by key
World arena = new WorldCreator(new NamespacedKey(plugin, "arena")).createWorld();

// Store and resolve worlds by key in your own config
config.set("spawn-world", arena.getKey().asString());
World resolved = Bukkit.getWorld(NamespacedKey.fromString(config.getString("spawn-world")));

// Async chunk processing can now identify the world without a name
ChunkSnapshot snapshot = chunk.getChunkSnapshot();
Key worldKey = snapshot.getWorldKey();
```

## Migration
- `Location` objects saved to YAML on 26.1.2 contain `world_key` and cannot be read by older Paper
  versions. Locations saved by older versions (with `world`) still load.
- Replace `new WorldCreator(name, key)` / `ofNameAndKey` with `WorldCreator.ofKey(key)` for new
  worlds, or `new WorldCreator(name)` for unconverted pre-26.1 worlds.
- Replace stored world names with world keys where you persist world references.
