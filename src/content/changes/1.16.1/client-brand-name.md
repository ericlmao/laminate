---
title: "You can now read the client brand a player connected with"
summary: "Player#getClientBrandName() returns the brand the client sent on the minecraft:brand channel, such as \"vanilla\" or \"forge\", or null if none was sent."
version: "1.16.1"
build: 138
date: 2020-08-23
type: added
breaking: false
areas: [players, network]
classes:
  - org.bukkit.entity.Player
commits: ["627f4b8561"]
---

## What changed

Clients announce a brand on the `minecraft:brand` plugin channel after joining. Paper now stores
it on the player.

## Before

Plugins registered an incoming listener for `minecraft:brand` and decoded the string from the
packet bytes themselves.

## Now

```java
// org.bukkit.entity.Player
@Nullable String getClientBrandName();
```

`null` until the client has sent its brand (or if it never does). The vanilla client reports
`vanilla`; modded clients report names such as `forge` or `fabric`. The value is supplied by the
client and can be faked.

## How to use

```java
@EventHandler
public void onJoin(PlayerJoinEvent event) {
    Player player = event.getPlayer();
    Bukkit.getScheduler().runTaskLater(plugin, () -> {
        String brand = player.getClientBrandName();
        plugin.getLogger().info(player.getName() + " joined with " + (brand == null ? "unknown" : brand));
    }, 20L); // the brand packet arrives shortly after join
}
```
