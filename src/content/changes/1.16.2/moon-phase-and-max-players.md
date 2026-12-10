---
title: "You can now read the moon phase and change the player limit at runtime"
summary: "World#getMoonPhase() returns an io.papermc.paper.world.MoonPhase, and Server#setMaxPlayers(int) changes the maximum player count without a restart. Both arrived with the 1.16.2 update."
version: "1.16.2"
build: 141
date: 2020-08-25
type: added
breaking: false
areas: [world, players]
classes:
  - io.papermc.paper.world.MoonPhase
  - org.bukkit.World
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [4123]
commits: ["c97ce029e9"]
---

## What changed

Two additions were developed on the 1.16.2 branch and shipped in the 1.16.2 update commit.

## Moon phase

Before, plugins computed `(world.getFullTime() / 24000) % 8` and mapped the number themselves.

```java
// org.bukkit.World
@NotNull io.papermc.paper.world.MoonPhase getMoonPhase();

// io.papermc.paper.world.MoonPhase
FULL_MOON, WANING_GIBBOUS, LAST_QUARTER, WANING_CRESCENT,
NEW_MOON, WAXING_CRESCENT, FIRST_QUARTER, WAXING_GIBBOUS;
@NotNull public static MoonPhase getPhase(long day); // day % 8
```

## Max players

Before, `max-players` could only be changed in `server.properties` and needed a restart.

```java
// org.bukkit.Server / org.bukkit.Bukkit
void setMaxPlayers(int maxPlayers);
```

## How to use

```java
// Werewolves only on full moons
if (world.getMoonPhase() == MoonPhase.FULL_MOON && world.getTime() > 13000) {
    spawnWerewolves(world);
}

// Open extra slots during an event
Bukkit.setMaxPlayers(Bukkit.getMaxPlayers() + 20);
```
