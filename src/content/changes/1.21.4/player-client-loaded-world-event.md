---
title: "Know when a player has finished loading the world with PlayerClientLoadedWorldEvent"
summary: "PlayerClientLoadedWorldEvent fires when the client reports that it closed the loading-terrain screen after joining or respawning, or after a 60-tick timeout; isTimeout() tells the two apart."
version: "1.21.4"
build: 126
date: 2025-01-25
type: added
breaking: false
areas: [events, players]
classes:
  - io.papermc.paper.event.player.PlayerClientLoadedWorldEvent
prs: [11940]
commits: ["fb5b173c6a"]
---

## What changed
Since Minecraft 1.21.4 the client tells the server when it has finished loading the world after
joining or respawning (the "player loaded" packet); until then the server treats the player as not
loaded. Paper exposes that moment as an event.

## Before
`PlayerJoinEvent` and `PlayerRespawnEvent` fire before the client has rendered anything. Plugins
that showed titles, opened menus or started cutscenes on join used arbitrary delays.

## Now
`io.papermc.paper.event.player.PlayerClientLoadedWorldEvent extends PlayerEvent` (not cancellable):
- `boolean isTimeout()`: `true` if the event fired because the client had not reported in for 60
  ticks after joining or respawning.

## How to use
```java
@EventHandler
public void onLoaded(PlayerClientLoadedWorldEvent event) {
    event.getPlayer().showTitle(Title.title(
        Component.text("Welcome"), Component.text("to the server")));
}
```
