---
title: "Structures are now registry-backed: Structure, StructureType and StructureSearchResult"
summary: "Upstream replaced the fixed org.bukkit.StructureType list with registry-backed Structure and StructureType classes; World#locateNearestStructure gained overloads that return a StructureSearchResult."
version: "1.19"
build: 48
date: 2022-07-04
type: added
breaking: false
areas: [world, registry]
classes:
  - org.bukkit.generator.structure.Structure
  - org.bukkit.generator.structure.StructureType
  - org.bukkit.util.StructureSearchResult
  - org.bukkit.World
  - org.bukkit.StructureType
prs: [8092]
commits: ["385f313a8b"]
---

## What changed
This came from upstream Bukkit (SPIGOT-7011, SPIGOT-7065, "Overhaul of structures") through Paper's
upstream merge. Minecraft has many more structures than the old `org.bukkit.StructureType`
constants, and datapacks can add their own. The new API reads them from the server registry.

## Before
`org.bukkit.StructureType` was a hard-coded list (`VILLAGE`, `MINESHAFT`, ...).
`World#locateNearestStructure(Location, org.bukkit.StructureType, int, boolean)` returned only a
`Location`.

## Now
- `org.bukkit.generator.structure.Structure`: one concrete structure (for example
  `Structure.ANCIENT_CITY`, `Structure.VILLAGE_PLAINS`), `Keyed`, looked up through
  `Registry.STRUCTURE`.
- `org.bukkit.generator.structure.StructureType`: the kind of generator behind a structure,
  `Registry.STRUCTURE_TYPE`.
- `org.bukkit.util.StructureSearchResult` with `Structure getStructure()` and
  `Location getLocation()`.
- New `World` methods:
  - `StructureSearchResult locateNearestStructure(Location origin, Structure structure, int radius, boolean findUnexplored)`
  - `StructureSearchResult locateNearestStructure(Location origin, StructureType structureType, int radius, boolean findUnexplored)`
- `org.bukkit.StructureType` and the old `locateNearestStructure` overload are deprecated.

## How to use
```java
StructureSearchResult result = world.locateNearestStructure(
        player.getLocation(), Structure.ANCIENT_CITY, 100, false);
if (result != null) {
    Location loc = result.getLocation();
    player.sendMessage("Ancient city near " + loc.getBlockX() + ", " + loc.getBlockZ());
}
```

## Migration
Replace `org.bukkit.StructureType` with a `Structure` (a specific structure) or the new
`org.bukkit.generator.structure.StructureType` (a group of structures). Paper's own
`ConfiguredStructure` API was moved onto these types in 1.19.3, see
[ConfiguredStructure replaced by Structure](/laminate/changes/1.19.3/configured-structure-replaced/).
