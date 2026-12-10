---
title: "StructuresLocateEvent replaces StructureLocateEvent and works with configured structures"
summary: "Structure searches (/locate, eyes of ender, explorer maps, dolphins, cartographer trades, World#locateNearestStructure) fire StructuresLocateEvent with a mutable list of ConfiguredStructures; the old StructureLocateEvent is deprecated for removal."
version: "1.18.2"
build: 217
date: 2022-03-04
type: added
breaking: false
areas: [events, world, registry]
classes:
  - io.papermc.paper.event.world.StructuresLocateEvent
  - io.papermc.paper.event.world.StructureLocateEvent
  - io.papermc.paper.world.structure.ConfiguredStructure
  - io.papermc.paper.registry.Reference
  - org.bukkit.Registry
prs: [7524]
commits: ["15b6b3db2c"]
---

## What changed
Minecraft 1.18.2 searches for a *set* of configured structures (for example all village variants)
rather than one `StructureType`. Paper's `StructureLocateEvent`, which took a single `StructureType`,
no longer fit and is now `@Deprecated(forRemoval = true)` and no longer called. Its replacement
(#7524) is `io.papermc.paper.event.world.StructuresLocateEvent`, called **before** a structure search
when:

- the `/locate` command is used,
- an eye of ender is used,
- an explorer or treasure map is activated,
- a dolphin swims to a treasure location,
- a villager trades a map,
- `World#locateNearestStructure(...)` is called.

The same commit added `io.papermc.paper.world.structure.ConfiguredStructure` (constants such as
`ConfiguredStructure.VILLAGE_PLAINS`, `STRONGHOLD`, `BURIED_TREASURE`, each a
`Reference<ConfiguredStructure>`), `Registry.CONFIGURED_STRUCTURE`, and
`io.papermc.paper.registry.Reference<T>` (a lazy registry lookup with `value()` and `valueOrNull()`).

This commit shipped in the first 1.18.2 build. It is missing from Laminate's commit data for 1.18.2
because the Fill API lists only one commit for that build.

## Now
```java
public class StructuresLocateEvent extends WorldEvent implements Cancellable {
    public Location getOrigin();
    @Nullable public Result getResult();
    public void setResult(@Nullable Result result);       // skip the search and use this result
    public List<ConfiguredStructure> getConfiguredStructures();   // mutable
    public void setConfiguredStructures(List<ConfiguredStructure> structures);
    public int getRadius();                                // may not always be obeyed
    public void setRadius(int radius);
    public boolean shouldFindUnexplored();
    public void setFindUnexplored(boolean findUnexplored);

    public record Result(Location position, ConfiguredStructure configuredStructure) {}
}
```

## How to use
```java
@EventHandler
public void onLocate(StructuresLocateEvent event) {
    // Only point players to plains villages nobody has explored yet
    if (event.getConfiguredStructures().contains(ConfiguredStructure.VILLAGE_PLAINS.value())) {
        event.setFindUnexplored(true);
    }
}
```

## Migration
Move `StructureLocateEvent` listeners to `StructuresLocateEvent`; the old event no longer fires.
