---
title: "Chunk generators can place decorations across chunk borders with ProtoWorld"
summary: "ChunkGenerator#generateDecorations(ProtoWorld) runs during the vanilla decoration stage and gives safe block, block-update and entity access to the 3x3 chunks around the one being generated."
version: "1.17"
build: 7
date: 2021-06-20
type: added
breaking: false
areas: [world]
classes:
  - io.papermc.paper.world.generation.ProtoWorld
  - org.bukkit.generator.ChunkGenerator
prs: [5727, 5894]
commits: ["c4c6e26c00", "4bf6a631e7"]
---

## What changed
Paper added a "feature stage" hook to custom chunk generators. Overriding
`ChunkGenerator#generateDecorations(ProtoWorld)` lets a generator place trees, structures or entities
while the chunk is still being generated, with write access to its neighbours. The interface first
shipped as `io.papermc.paper.world.gen.ProtoWorld` (build 7) and was renamed to
`io.papermc.paper.world.generation.ProtoWorld` one build later (#5894), so only the second name is
usable.

This API was short-lived: it was deprecated for removal in 1.17.1 in favour of Bukkit's new
`LimitedRegion` populator API ([details](/laminate/changes/1.17.1/protoworld-replaced-by-limited-region/))
and removed in 1.18.

## Before
`BlockPopulator#populate(World, Random, Chunk)` ran after generation against the live `World`. Writing
into a neighbouring chunk could load or generate it, which caused cascading generation and lag.

## Now
```java
// ChunkGenerator
public void generateDecorations(@NotNull ProtoWorld world); // no-op by default

// io.papermc.paper.world.generation.ProtoWorld
void setBlockData(int x, int y, int z, BlockData data);
BlockData getBlockData(int x, int y, int z);
void scheduleBlockUpdate(int x, int y, int z);
void scheduleFluidUpdate(int x, int y, int z);
World getWorld();
int getCenterChunkX();  int getCenterBlockX();
int getCenterChunkZ();  int getCenterBlockZ();
<T extends Entity> T spawn(Vector location, Class<T> clazz, Consumer<T> function, CreatureSpawnEvent.SpawnReason reason);
Entity spawnEntity(Vector loc, EntityType type);
```
Most methods also have `Vector` overloads. The javadoc guarantees read/write access to a 3x3 grid of
chunks around the centre chunk. A `ProtoWorld` must not be stored after the call returns.

## How to use
```java
public final class PillarGenerator extends ChunkGenerator {
    @Override
    public void generateDecorations(@NotNull ProtoWorld world) {
        int x = world.getCenterBlockX() + 8;
        int z = world.getCenterBlockZ() + 8;
        for (int y = 64; y < 72; y++) {
            world.setBlockData(x, y, z, Material.STONE.createBlockData());
        }
    }
}
```

## Migration
If you target 1.17.1 or later, use `BlockPopulator#populate(WorldInfo, Random, int, int, LimitedRegion)`
instead; `ProtoWorld` does not exist in 1.18.
