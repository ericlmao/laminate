---
title: "More control over the End dragon fight: gateways and crystals"
summary: "DragonBattle can count and spawn end gateways and list the respawn and healing end crystals; Bukkit added initiateRespawn with custom crystals in the same release."
version: "1.20.1"
build: 150
date: 2023-08-22
type: added
breaking: false
areas: [world, entities]
classes:
  - org.bukkit.boss.DragonBattle
prs: [5655]
commits: ["fed9042390"]
---

## What changed
`World#getEnderDragonBattle()` returns a `DragonBattle` that could only report the dragon, the boss
bar and the respawn phase. Paper adds the gateway and crystal parts of the fight.

## Before
Custom End events had to place end gateways by hand and find the pillar and respawn crystals by
scanning entities.

## Now
- `int DragonBattle#getGatewayCount()`: gateways spawned so far, 0 to 20 (one per dragon kill).
- `boolean DragonBattle#spawnNewGateway()`: spawns the next gateway like a dragon kill would;
  false if all 20 exist.
- `void DragonBattle#spawnNewGateway(Position position)`: spawns a gateway at a position, regardless
  of how many exist.
- `List<EnderCrystal> DragonBattle#getRespawnCrystals()`: the crystals placed on the exit portal for
  a respawn (empty if no respawn is running).
- `List<EnderCrystal> DragonBattle#getHealingCrystals()`: the crystals on the obsidian pillars.
- From Bukkit: `boolean DragonBattle#initiateRespawn(Collection<EnderCrystal>)` starts a respawn with
  the given crystals.

## How to use
```java
DragonBattle battle = Bukkit.getWorld("world_the_end").getEnderDragonBattle();
if (battle != null) {
    getLogger().info(battle.getHealingCrystals().size() + " pillar crystals left");
    if (battle.getGatewayCount() < 20) {
        battle.spawnNewGateway();
    }
}
```
