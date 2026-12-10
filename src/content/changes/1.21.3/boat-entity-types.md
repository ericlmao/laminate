---
title: "Boats are now separate entity types per wood, and EntityType.BOAT is gone"
summary: "Minecraft 1.21.2 split boats into one entity type per wood; EntityType.BOAT and CHEST_BOAT were replaced by OAK_BOAT, SPRUCE_CHEST_BOAT, BAMBOO_RAFT and so on, with matching interfaces in org.bukkit.entity.boat, and Boat#getBoatType is deprecated."
version: "1.21.3"
date: 2024-10-31
type: changed
breaking: true
areas: [entities]
classes:
  - org.bukkit.entity.EntityType
  - org.bukkit.entity.Boat
  - org.bukkit.entity.boat.OakBoat
  - org.bukkit.entity.boat.OakChestBoat
commits: ["9047541397"]
---

## What changed
Each boat wood is now its own entity type in Minecraft, so the API removed the generic boat
types:

- Removed: `EntityType.BOAT`, `EntityType.CHEST_BOAT`.
- Added: `ACACIA_BOAT`, `BIRCH_BOAT`, `CHERRY_BOAT`, `DARK_OAK_BOAT`, `JUNGLE_BOAT`,
  `MANGROVE_BOAT`, `OAK_BOAT`, `PALE_OAK_BOAT`, `SPRUCE_BOAT`, `BAMBOO_RAFT` and the matching
  `*_CHEST_BOAT` / `BAMBOO_CHEST_RAFT` types.
- New interfaces in `org.bukkit.entity.boat` (`OakBoat`, `OakChestBoat`, `BambooRaft`, ...),
  all extending `Boat` (chest variants extend `ChestBoat`).
- `Boat#getBoatType()` / `setBoatType(Boat.Type)` are deprecated ("different boat types are now
  different entity types"); pick the wood by spawning the matching entity type.

## Before
```java
Boat boat = (Boat) world.spawnEntity(location, EntityType.BOAT);
boat.setBoatType(Boat.Type.SPRUCE);
```

## Now
```java
world.spawn(location, SpruceBoat.class); // org.bukkit.entity.boat.SpruceBoat
// or
world.spawnEntity(location, EntityType.SPRUCE_BOAT);

if (entity instanceof Boat) { /* any boat or raft */ }
```

## Migration
Replace `EntityType.BOAT`/`CHEST_BOAT` checks with `instanceof Boat` / `instanceof ChestBoat`
or a set of the new entity types, and choose the wood by entity type when spawning.
