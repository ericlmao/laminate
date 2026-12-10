---
title: "Worlds now have a NamespacedKey and can be looked up and created by key"
summary: "World implements Keyed: World#getKey(), Bukkit.getWorld(NamespacedKey) and new WorldCreator constructors and factories that take a key, matching the dimension keys Minecraft uses since 1.16."
version: "1.16.5"
build: 540
date: 2021-03-09
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.World
  - org.bukkit.WorldCreator
  - org.bukkit.Server
  - org.bukkit.Bukkit
commits: ["e4d8a6279c", "eb11845f87", "bca97a8f73"]
---

## What changed

Since 1.16 Minecraft identifies dimensions by a resource key such as `minecraft:overworld` or
`minecraft:the_nether`. Paper exposes this key on `World` and lets plugins create and find worlds
by key.

## Now

```java
// org.bukkit.World (now extends Keyed)
@NotNull NamespacedKey getKey();

// org.bukkit.Server / org.bukkit.Bukkit
@Nullable World getWorld(@NotNull NamespacedKey worldKey);

// org.bukkit.WorldCreator
public WorldCreator(@NotNull String levelName, @NotNull NamespacedKey worldKey);
public WorldCreator(@NotNull NamespacedKey worldKey);          // level name = key.getKey()
@NotNull public NamespacedKey key();
public static WorldCreator ofNameAndKey(@NotNull String levelName, @NotNull NamespacedKey worldKey);
public static WorldCreator ofKey(@NotNull NamespacedKey worldKey);
```

`new WorldCreator(String name)` now derives the key as `minecraft:<name>`, lower-cased
(eb11845f87) and with spaces replaced by `_` (bca97a8f73), so world names that are not valid
keys no longer fail.

## How to use

```java
NamespacedKey key = new NamespacedKey(plugin, "arena");
World arena = Bukkit.getWorld(key);
if (arena == null) {
    arena = WorldCreator.ofKey(key).environment(World.Environment.NORMAL).createWorld();
}
```
