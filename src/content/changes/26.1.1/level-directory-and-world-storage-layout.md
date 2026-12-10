---
title: "Worlds are now stored in the vanilla folder layout, and Server#getLevelDirectory points at it"
summary: "Paper 26.1 moves every world into <level-name>/dimensions/<namespace>/<key>, migrates old CraftBukkit-style world folders on startup, and adds Server#getLevelDirectory(); getWorldContainer() is now obsolete."
version: "26.1.1"
date: 2026-04-03
type: changed
breaking: true
areas: [world, config]
classes:
  - org.bukkit.Server
  - org.bukkit.WorldCreator
prs: [13736]
commits: ["a0eb01aacd"]
---

## What changed
Before 26.1, Paper kept CraftBukkit's layout: every world had its own root folder next to the main
world (`world`, `world_nether`, `world_the_end`, plus one folder per plugin-created world), each with
its own `level.dat`. Paper 26.1 switches to a modified vanilla layout:

- All dimensions live under the level directory, at `<level-name>/dimensions/<namespace>/<key>`,
  for example `world/dimensions/minecraft/overworld`.
- `paper-world.yml` for a world moves into that dimension directory.
- Instead of a duplicate `level.dat` per world, per-world overrides are stored as Paper saved data;
  a world's persistent data container and UUID also move into saved data.
- On first start, existing vanilla worlds and legacy CraftBukkit-style split world folders are
  migrated automatically.
- `--forceUpgrade` and recreating region files are disabled for this layout for now.

This matters to any plugin that builds file paths by hand (for example `new File(worldContainer, "world_nether")`)
or reads and writes files inside world folders.

## Before
`Server#getWorldContainer()` returned the folder containing all world folders, and a world's
folder was `getWorldContainer()/<world name>`.

## Now
- `Path Server#getLevelDirectory()` (new, `@ApiStatus.Experimental`): the level directory, which is
  `./world` on a fresh default server. It contains player data, the `dimensions` folder, datapacks
  and other world data.
- `File Server#getWorldContainer()` is marked `@ApiStatus.Obsolete`. It now returns the folder that
  contains the level directory (usually the working directory, or the `--universe` /
  `--world-container` argument).
- `World#getWorldFolder()` keeps returning the folder of that specific world; use it instead of
  building paths.
- In 26.1.1, `new WorldCreator(name, key)` throws `UnsupportedOperationException` if the key is not
  the default key derived from the name ("Custom world keys not yet implemented"). This was relaxed
  in 26.1.2, see [World keys are now the preferred world identity](/laminate/changes/26.1.2/world-keys-over-names/).

## How to use
```java
// Store plugin data next to the level data instead of guessing folder names
Path dataDir = Bukkit.getServer().getLevelDirectory().resolve("myplugin");
Files.createDirectories(dataDir);

// Per-world files: ask the world for its own folder
File netherFolder = Bukkit.getWorld(NamespacedKey.minecraft("the_nether")).getWorldFolder();
```

## Migration
- Replace paths built from `getWorldContainer()` plus a world name with `World#getWorldFolder()` or
  `Server#getLevelDirectory()`.
- Back up worlds before the first 26.1 start; the migration rewrites the folder structure.
