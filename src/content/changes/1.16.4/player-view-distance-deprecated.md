---
title: "Player#getViewDistance and setViewDistance are deprecated because they always throw"
summary: "Paper's per-player view distance methods were never implemented; they are now marked @Deprecated and point to the World view distance methods."
version: "1.16.4"
build: 347
date: 2020-12-27
type: deprecated
breaking: false
areas: [players, world]
classes:
  - org.bukkit.entity.Player
  - org.bukkit.World
prs: [4945]
commits: ["e40ea889dc"]
---

## What changed

`Player#getViewDistance()` and `Player#setViewDistance(int)` existed in Paper's API as
placeholders, but the server implementation throws at runtime. They are now `@Deprecated` with a
note saying so.

## Now

```java
// org.bukkit.entity.Player
@Deprecated int getViewDistance();             // throws at runtime
@Deprecated void setViewDistance(int viewDistance); // throws at runtime
```

## Migration

Use the per-world methods, which work:

```java
World world = player.getWorld();
int distance = world.getViewDistance();
world.setViewDistance(8);
world.setNoTickViewDistance(12);
```

To read what the client requested, use `Player#getClientViewDistance()` or
`player.getClientOption(ClientOption.VIEW_DISTANCE)`.
