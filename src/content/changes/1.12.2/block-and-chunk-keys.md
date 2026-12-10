---
title: "Blocks and chunks can now be addressed by a single long key"
summary: "Chunk#getChunkKey, Block#getBlockKey, Location#toBlockKey and the matching World lookups pack coordinates into a long, and World#isChunkGenerated checks for generated chunks."
version: "1.12.2"
build: 1538
date: 2018-08-14
type: added
breaking: false
areas: [world, blocks]
classes:
  - org.bukkit.Chunk
  - org.bukkit.World
  - org.bukkit.block.Block
  - org.bukkit.Location
prs: [1335, 1363]
commits: ["4c1a7f1265", "af57a5fed5", "66733df5f9", "6c32ee4a5c"]
---

## What changed
- **Chunk keys** (`4c1a7f1265`): `Chunk#getChunkKey()` packs the chunk X and Z into a `long`
  (`x & 0xffffffffL | (z & 0xffffffffL) << 32`); `World#getChunkAt(long chunkKey)` reverses it.
- **Block keys** (`af57a5fed5`, PR #1335): `Block#getBlockKey()` and `Location#toBlockKey()` pack block
  X, Y and Z into a `long` (27 bits X, 27 bits Z, Y above bit 54); `World#getBlockAtKey(long)` returns the
  block. `66733df5f9` added `World#getLocationAtKey(long)`.
- **Generated check** (`6c32ee4a5c`, PR #1363): `World#isChunkGenerated(int x, int z)`,
  `World#isChunkGenerated(long chunkKey)` and `Location#isGenerated()` tell whether a chunk has been
  generated.

The keys are handy as `HashMap`/`Long2ObjectMap` keys instead of allocating `Location` or custom
coordinate objects.

## Before
Plugins defined their own packing or used `String` keys like `"world,10,64,-3"`, and could only test
for generated chunks by loading them.

## Now
```java
// org.bukkit.Chunk
default long getChunkKey();

// org.bukkit.block.Block
default long getBlockKey();

// org.bukkit.Location
public long toBlockKey();
public boolean isGenerated();

// org.bukkit.World
default Chunk getChunkAt(long chunkKey);
default Block getBlockAtKey(long key);
default Location getLocationAtKey(long key);
boolean isChunkGenerated(int x, int z);
default boolean isChunkGenerated(long chunkKey);
```

## How to use
```java
private final Map<Long, UUID> blockOwners = new HashMap<>();

@EventHandler
public void onPlace(BlockPlaceEvent event) {
    blockOwners.put(event.getBlock().getBlockKey(), event.getPlayer().getUniqueId());
}

public Block blockFor(World world, long key) {
    return world.getBlockAtKey(key);
}
```
