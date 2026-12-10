---
title: "Custom world generators can now start from vanilla terrain"
summary: "ChunkGenerator#createVanillaChunkData(World, int, int) and Server#createVanillaChunkData return a ChunkData already filled by the world's vanilla generator, which a plugin generator can then modify."
version: "1.16.1"
build: 64
date: 2020-07-05
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.generator.ChunkGenerator
  - org.bukkit.Server
  - org.bukkit.Bukkit
commits: ["40ace3f7b7"]
---

## What changed

A Bukkit `ChunkGenerator` replaces terrain generation entirely: `generateChunkData` must build
every block itself. Paper lets a generator ask the vanilla generator for the chunk first and only
change what it needs.

## Before

To tweak vanilla terrain you either generated everything yourself or used a `BlockPopulator` to
edit the chunk after it was generated, which is slower and runs later in generation.

## Now

```java
// org.bukkit.generator.ChunkGenerator
@NotNull public ChunkData createVanillaChunkData(@NotNull World world, int x, int z);

// org.bukkit.Server / org.bukkit.Bukkit
@NotNull ChunkGenerator.ChunkData createVanillaChunkData(@NotNull World world, int x, int z);
```

## How to use

```java
public final class NoOresGenerator extends ChunkGenerator {
    @Override
    public @NotNull ChunkData generateChunkData(@NotNull World world, @NotNull Random random,
                                                int chunkX, int chunkZ, @NotNull BiomeGrid biome) {
        ChunkData data = createVanillaChunkData(world, chunkX, chunkZ);
        for (int x = 0; x < 16; x++) {
            for (int z = 0; z < 16; z++) {
                for (int y = 0; y < 64; y++) {
                    if (MaterialTags.ORES.isTagged(data.getType(x, y, z))) {
                        data.setBlock(x, y, z, Material.STONE);
                    }
                }
            }
        }
        return data;
    }
}
```
