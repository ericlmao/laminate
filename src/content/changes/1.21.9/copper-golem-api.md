---
title: "Copper golems have API for their oxidation, and a spawn reason when built"
summary: "The new CopperGolem entity exposes its weathering stage and the time of its next oxidation step, CreatureSpawnEvent reports BUILD_COPPERGOLEM, and copper golem statues have block data for their pose."
version: "1.21.9"
build: 38
date: 2025-09-30
type: added
breaking: false
areas: [entities, blocks]
classes:
  - org.bukkit.entity.CopperGolem
  - org.bukkit.entity.CopperGolem$Oxidizing
  - io.papermc.paper.world.WeatheringCopperState
  - org.bukkit.event.entity.CreatureSpawnEvent$SpawnReason
  - org.bukkit.block.data.type.CopperGolemStatue
  - org.bukkit.block.CopperGolemStatue
prs: [13089, 13112]
commits: ["7e706369b4", "27f926e7ec", "5b6165c48d"]
---

## What changed
Minecraft 1.21.9 added the copper golem, which sorts items between copper chests and other
containers, oxidizes over time and eventually turns into a copper golem statue block.

## Now
`org.bukkit.entity.CopperGolem extends Golem, Shearable` (`EntityType.COPPER_GOLEM`):
- `WeatheringCopperState getWeatheringState()` / `setWeatheringState(WeatheringCopperState)`.
  `io.papermc.paper.world.WeatheringCopperState` has `UNAFFECTED`, `EXPOSED`, `WEATHERED`, `OXIDIZED`.
- `CopperGolem.Oxidizing getOxidizing()` / `setOxidizing(Oxidizing)`. `Oxidizing` is a sealed
  type with three forms:
  - `Oxidizing.waxed()`: waxed, never oxidizes further.
  - `Oxidizing.unset()`: not waxed, next oxidation step not scheduled yet.
  - `Oxidizing.atTime(long time)`: next step at that absolute game time (`World#getGameTime()`);
    the returned `Oxidizing.AtTime` has `time()`.

`CreatureSpawnEvent.SpawnReason.BUILD_COPPERGOLEM` is used when a player builds a golem from a
copper block and a carved pumpkin (PR 13112).

Statue blocks: `org.bukkit.block.data.type.CopperGolemStatue` (block data, also `Directional`
and `Waterlogged`) has `getCopperGolemPose()` / `setCopperGolemPose(CopperGolemStatue.Pose)` with
poses `STANDING`, `SITTING`, `RUNNING`, `STAR`. The tile state interface
`org.bukkit.block.CopperGolemStatue` has no methods yet.

## How to use
```java
@EventHandler
public void onSpawn(CreatureSpawnEvent event) {
    if (event.getSpawnReason() == CreatureSpawnEvent.SpawnReason.BUILD_COPPERGOLEM
        && event.getEntity() instanceof CopperGolem golem) {
        // Keep player-built golems shiny forever
        golem.setWeatheringState(WeatheringCopperState.UNAFFECTED);
        golem.setOxidizing(CopperGolem.Oxidizing.waxed());
    }
}
```
