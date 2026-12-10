---
title: "You can now look up points of interest such as villager workstations, beds and portals"
summary: "A new PoiType registry and World#locateNearestPoi / locateAllPoiInRange let plugins find job sites, beehives, lodestones, nether portals and other points of interest, optionally filtered by occupancy."
version: "26.1.2"
build: 41
date: 2026-04-25
type: added
breaking: false
areas: [world, registry, entities]
classes:
  - io.papermc.paper.entity.poi.PoiType
  - io.papermc.paper.entity.poi.PoiTypes
  - io.papermc.paper.entity.poi.PoiSearchResult
  - org.bukkit.World
  - org.bukkit.Registry
  - io.papermc.paper.registry.RegistryKey
prs: [12117]
commits: ["182b2f8a2a"]
---

## What changed
Minecraft tracks "points of interest" (POIs): villager job sites, beds (`HOME`), bells
(`MEETING`), beehives and bee nests, lightning rods, lodestones and nether portals. Villagers, bees
and portal linking search this index instead of scanning blocks. Paper now exposes it.

## Before
Finding the nearest workstation or portal meant scanning blocks around a location, or using NMS to
query the POI manager.

## Now
- `io.papermc.paper.entity.poi.PoiType` (`Keyed`): `boolean is(BlockData data)` checks whether a
  block state belongs to this POI type; `boolean hasOccupants()` tells whether the type tracks
  occupants (job sites do, marker types such as `NETHER_PORTAL` do not).
- `PoiType.Occupancy`: `HAS_SPACE`, `IS_OCCUPIED`, `ANY`.
- `PoiTypes`: constants for all built-in types (`ARMORER`, `BEE_NEST`, `BEEHIVE`, `BUTCHER`,
  `CARTOGRAPHER`, `CLERIC`, `FARMER`, `FISHERMAN`, `FLETCHER`, `HOME`, `LEATHERWORKER`, `LIBRARIAN`,
  `LIGHTNING_ROD`, `LODESTONE`, `MASON`, `MEETING`, `NETHER_PORTAL`, `SHEPHERD`, `TEST_INSTANCE`,
  `TOOLSMITH`, `WEAPONSMITH`).
- Registry access: `Registry.POINT_OF_INTEREST_TYPE`, `RegistryKey.POINT_OF_INTEREST_TYPE`,
  `PoiTypeKeys`, and tag keys in `PoiTypeTagKeys`.
- `PoiSearchResult`: `PoiType poiType()` and `Location location()`.
- On `World`:
  - `@Nullable Location locateNearestPoi(Location origin, PoiType poiType, int radius)`
  - `@Nullable Location locateNearestPoi(Location origin, PoiType poiType, int radius, PoiType.Occupancy occupancy)`
  - `List<PoiSearchResult> locateAllPoiInRange(Location origin, Predicate<PoiType> poiTypePredicate, int radius)`
  - `List<PoiSearchResult> locateAllPoiInRange(Location origin, Predicate<PoiType> poiTypePredicate, int radius, PoiType.Occupancy occupancy)`

  The overloads without an occupancy use `Occupancy.ANY`. Occupancy filters other than `ANY` may
  not behave as expected for POI types whose `hasOccupants()` is `false`.

## How to use
```java
// Find a free librarian lectern within 48 blocks of the player
Location lectern = player.getWorld().locateNearestPoi(
    player.getLocation(), PoiTypes.LIBRARIAN, 48, PoiType.Occupancy.HAS_SPACE);
if (lectern != null) {
    player.sendMessage(Component.text("Free lectern at " + lectern.toVector()));
}

// List all beehives and bee nests nearby
List<PoiSearchResult> hives = player.getWorld().locateAllPoiInRange(
    player.getLocation(),
    type -> type == PoiTypes.BEEHIVE || type == PoiTypes.BEE_NEST,
    32);
```
