---
title: "Several useful methods are no longer deprecated"
summary: "Material#isLegacy, World#refreshChunk, Bukkit/Server#getOfflinePlayer(String) and the NamespacedKey(String, String) constructor lost their deprecation; hide/show entity API is marked experimental instead of deprecated."
version: "1.18.2"
build: 274
date: 2022-03-31
type: changed
breaking: false
areas: [misc, players, world, registry]
classes:
  - org.bukkit.Material
  - org.bukkit.World
  - org.bukkit.Bukkit
  - org.bukkit.Server
  - org.bukkit.NamespacedKey
  - org.bukkit.entity.Player
  - org.bukkit.event.player.PlayerHideEntityEvent
  - org.bukkit.event.player.PlayerShowEntityEvent
prs: [7679, 7684, 7760, 7773]
commits: ["04c7b16bde", "873bfa6000", "caf4a6f0d6", "f6a69dedb9"]
---

## What changed
Upstream Bukkit marks some methods `@Deprecated` to discourage their use even though they work and
have no replacement. That produced compiler warnings in correct plugins. Paper removed those
deprecations:

| Method | Upstream reason | PR |
| --- | --- | --- |
| `Material#isLegacy()` | (deprecated upstream; Paper: "this is useful, don't deprecate") | #7679 |
| `World#refreshChunk(int, int)` | "not guaranteed to work suitably across all client implementations" | #7684 |
| `NamespacedKey(String namespace, String key)` | "should never be used by plugins, for internal use only" | #7760 |
| `Bukkit.getOfflinePlayer(String)` / `Server#getOfflinePlayer(String)` | "Persistent storage of users should be by UUID as names are no longer unique" | #7773 |

In #7760, `Player#hideEntity(Plugin, Entity)`, `showEntity(Plugin, Entity)`, `canSee(Entity)`,
`PlayerHideEntityEvent` and `PlayerShowEntityEvent` changed from `@Deprecated` ("draft API") to
`@ApiStatus.Experimental`: usable, but the API may still change.

## Before
```java
@SuppressWarnings("deprecation")
OfflinePlayer target = Bukkit.getOfflinePlayer(args[0]);
```

## Now
The same code compiles without warnings. The upstream advice still applies: persist players by
UUID, and note that `getOfflinePlayer(String)` may block to look up a profile when the player has
never joined.
