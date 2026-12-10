---
title: "Custom generators can delegate to the vanilla biome provider"
summary: "WorldInfo#vanillaBiomeProvider() returns the world's vanilla BiomeProvider, so a custom BiomeProvider can wrap or partly override vanilla biome placement."
version: "1.18.1"
build: 140
date: 2022-01-07
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.generator.WorldInfo
  - org.bukkit.generator.BiomeProvider
prs: [7295]
commits: ["d9fb602057"]
---

## What changed
`org.bukkit.generator.WorldInfo` (passed to every generator and biome provider callback) gained
`@NotNull BiomeProvider vanillaBiomeProvider()`.

## Before
A custom `BiomeProvider` replaced vanilla biome placement entirely. To keep vanilla biomes in most
places, plugins had to reimplement them or reach into NMS.

## Now
Call the vanilla provider from your own provider and override only what you need.

## How to use
```java
public final class NoOceanBiomes extends BiomeProvider {
    @Override
    public Biome getBiome(WorldInfo info, int x, int y, int z) {
        Biome vanilla = info.vanillaBiomeProvider().getBiome(info, x, y, z);
        return vanilla.name().contains("OCEAN") ? Biome.PLAINS : vanilla;
    }

    @Override
    public List<Biome> getBiomes(WorldInfo info) {
        List<Biome> biomes = new ArrayList<>(info.vanillaBiomeProvider().getBiomes(info));
        biomes.removeIf(b -> b.name().contains("OCEAN"));
        return biomes;
    }
}
```
Return it from `ChunkGenerator#getDefaultBiomeProvider(WorldInfo)`.
