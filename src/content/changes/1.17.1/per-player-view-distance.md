---
title: "Per-player view distance works again, with no-tick and send distances"
summary: "The Tuinity merge implemented Player#getViewDistance/setViewDistance (previously throwing) and added per-player and per-world no-tick and send view distances."
version: "1.17.1"
build: 232
date: 2021-08-31
type: added
breaking: false
areas: [players, world, network]
classes:
  - org.bukkit.entity.Player
  - org.bukkit.World
prs: [6413]
commits: ["7d10cdea03"]
---

## What changed
Paper 1.17.1 build 232 merged the Tuinity fork, including its chunk loading system. With it:

- `Player#getViewDistance()` and `Player#setViewDistance(int)` work again. In 1.17 they were
  deprecated with the note "This is unimplemented and *will* throw an exception at runtime"; the
  deprecation was removed.
- `Player` gained `getNoTickViewDistance()` / `setNoTickViewDistance(int)` and
  `getSendViewDistance()` / `setSendViewDistance(int)`.
- `World` gained `getSendViewDistance()` / `setSendViewDistance(int)` next to the existing
  `getNoTickViewDistance()` / `setNoTickViewDistance(int)`.

The javadoc defines the distances as follows:

- **view distance**: chunks around the player that are loaded and ticking;
- **no-tick view distance**: chunks that are loaded but whose chunks and entities do not tick;
- **send view distance**: the distance in which chunks are sent to the player.

Setters accept values in `[2, 32]` or `-1`.

## Before
Changing one player's view distance was not possible; calling the player methods threw at runtime.

## Now
```java
// Player
int getViewDistance();          void setViewDistance(int viewDistance);
int getNoTickViewDistance();    void setNoTickViewDistance(int viewDistance);
int getSendViewDistance();      void setSendViewDistance(int viewDistance);
// World
int getSendViewDistance();      void setSendViewDistance(int viewDistance);
```

## How to use
```java
@EventHandler
public void onJoin(PlayerJoinEvent event) {
    Player player = event.getPlayer();
    if (!player.hasPermission("server.vip")) {
        player.setNoTickViewDistance(6); // non-VIPs load fewer chunks
    }
}
```

## Migration
The no-tick methods were deprecated in [1.18.1](/laminate/changes/1.18.1/simulation-distance-api/)
when Paper switched to Mojang's separate simulation distance.
