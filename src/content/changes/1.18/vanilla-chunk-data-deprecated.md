---
title: "Server#createVanillaChunkData is deprecated in favour of the multi-stage generator API"
summary: "Paper's Bukkit/Server#createVanillaChunkData(World, int, int) was ported to 1.18 and marked deprecated for removal; let vanilla generate the stages and modify the chunk in a later stage instead."
version: "1.18"
build: 40
date: 2021-12-05
type: deprecated
breaking: false
areas: [world]
classes:
  - org.bukkit.Server
  - org.bukkit.Bukkit
  - org.bukkit.generator.ChunkGenerator
prs: [7031]
commits: ["ccabae4fb6"]
---

## What changed
Paper has long offered `createVanillaChunkData(World world, int x, int z)`, which returns a
`ChunkGenerator.ChunkData` filled by the vanilla generator so a custom generator could start from
vanilla terrain. The patch was updated for 1.18 and `Server#createVanillaChunkData` and
`Bukkit.createVanillaChunkData` are now `@Deprecated(forRemoval = true)`. The instance helper
`ChunkGenerator#createVanillaChunkData(World, int, int)` remains without a deprecation.

## Before
```java
@Override
public ChunkData generateChunkData(World world, Random random, int x, int z, BiomeGrid biome) {
    ChunkData data = createVanillaChunkData(world, x, z);
    data.setBlock(0, 100, 0, Material.GOLD_BLOCK);
    return data;
}
```

## Now
The deprecation note recommends the 1.17.1 multi-stage API: return `true` from all
`shouldGenerate...()` methods so vanilla fills the chunk, then change it in a later stage such as
`generateSurface` or `generateBedrock`.

## How to use
```java
public final class GoldTopGenerator extends ChunkGenerator {
    @Override public boolean shouldGenerateNoise() { return true; }
    @Override public boolean shouldGenerateSurface() { return true; }
    @Override public boolean shouldGenerateCaves() { return true; }
    @Override public boolean shouldGenerateDecorations() { return true; }
    @Override public boolean shouldGenerateMobs() { return true; }
    @Override public boolean shouldGenerateStructures() { return true; }

    @Override
    public void generateBedrock(WorldInfo info, Random random, int chunkX, int chunkZ, ChunkData data) {
        data.setBlock(0, 100, 0, Material.GOLD_BLOCK);
    }
}
```

## Migration
Move logic that edited the vanilla `ChunkData` into one of the `generate*` stage methods.
