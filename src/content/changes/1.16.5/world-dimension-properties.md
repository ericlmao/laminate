---
title: "Worlds now expose their dimension properties and a biome locator"
summary: "World gained locateNearestBiome(...) and read-only dimension checks such as isUltrawarm(), isNatural(), hasSkylight(), hasBedrockCeiling(), isPiglinSafe(), doesBedWork(), doesRespawnAnchorWork(), hasRaids(), isFixedTime(), getCoordinateScale() and getInfiniburn()."
version: "1.16.5"
build: 624
date: 2021-04-23
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.World
prs: [3850]
commits: ["454a4c78ee"]
---

## What changed

Since 1.16 every dimension has a "dimension type" (from data packs) that decides whether water
evaporates, beds explode, compasses work and so on. Plugins used `World#getEnvironment()` as a
proxy, which is wrong for custom dimensions. Paper exposes the properties directly and adds the
`/locatebiome` search.

## Now

```java
// org.bukkit.World
@Nullable Location locateNearestBiome(@NotNull Location origin, @NotNull Biome biome, int radius);
@Nullable Location locateNearestBiome(@NotNull Location origin, @NotNull Biome biome, int radius, int step); // step defaults to 8
boolean isUltrawarm();            // water evaporates, sponges dry, lava spreads further
boolean isNatural();              // false: compasses spin randomly
double getCoordinateScale();      // 8.0 for the nether
boolean hasSkylight();
boolean hasBedrockCeiling();
boolean isPiglinSafe();
boolean doesBedWork();
boolean doesRespawnAnchorWork();
boolean hasRaids();
boolean isFixedTime();
@NotNull Collection<Material> getInfiniburn();  // blocks that burn forever
```

## How to use

```java
Location desert = world.locateNearestBiome(player.getLocation(), Biome.DESERT, 3000);
if (desert != null) {
    player.sendMessage("Nearest desert: " + desert.getBlockX() + ", " + desert.getBlockZ());
}

if (!world.doesBedWork()) {
    player.sendMessage("Beds explode in this world!");
}
```

`locateNearestBiome` can be slow for large radii; avoid calling it every tick.
