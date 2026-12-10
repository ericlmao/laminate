---
title: "ConfiguredStructure is deprecated; StructuresLocateEvent uses Bukkit's Structure"
summary: "Paper's io.papermc.paper.world.structure.ConfiguredStructure and Registry.CONFIGURED_STRUCTURE are deprecated for removal, and StructuresLocateEvent now works with org.bukkit.generator.structure.Structure and Position."
version: "1.19.3"
build: 431
date: 2023-02-28
type: deprecated
breaking: false
areas: [world, events, registry]
classes:
  - io.papermc.paper.world.structure.ConfiguredStructure
  - io.papermc.paper.event.world.StructuresLocateEvent
  - org.bukkit.Registry
prs: [8642]
commits: ["e57441254d"]
---

## What changed
Paper had its own `ConfiguredStructure` type before Bukkit gained registry-backed structures in 1.19
([Structure API](/laminate/changes/1.19/structure-api-overhaul/)). Paper now moves its structure
locate event onto the Bukkit types and deprecates its own.

## Before
```java
event.getConfiguredStructures();                // List<ConfiguredStructure>
event.setResult(new StructuresLocateEvent.Result(location, configuredStructure));
```

## Now
`StructuresLocateEvent`:
- `List<Structure> getStructures()` (unmodifiable view) and `void setStructures(List<Structure>)`
- `getConfiguredStructures()` / `setConfiguredStructures(...)` still work (they convert) but are
  deprecated for removal
- `getRadius()` and `setRadius(int)` are documented as chunks

`StructuresLocateEvent.Result` is now `record Result(Position pos, Structure structure)`. The old
`Result(Location, ConfiguredStructure)` constructor and `position()` / `configuredStructure()`
accessors are deprecated for removal.

`ConfiguredStructure` (deprecated for removal) has `toModern()` and `fromModern(Structure)` to
convert. `Registry.CONFIGURED_STRUCTURE` is deprecated for removal; use `Registry.STRUCTURE`.

## How to use
```java
@EventHandler
public void onLocate(StructuresLocateEvent event) {
    // Treasure maps and /locate never point to ancient cities in this world.
    List<Structure> allowed = new ArrayList<>(event.getStructures());
    allowed.remove(Structure.ANCIENT_CITY);
    event.setStructures(allowed);
}
```

## Migration
Replace `ConfiguredStructure` with `org.bukkit.generator.structure.Structure`, `getConfiguredStructures`
with `getStructures`, and `Result#position()` with `Result#pos()` (a `Position`; call
`toLocation(world)` if you need a `Location`).
