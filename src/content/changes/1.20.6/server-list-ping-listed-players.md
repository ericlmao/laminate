---
title: "Server list ping: getListedPlayers() replaces the PlayerProfile-based player sample"
summary: "PaperServerListPingEvent#getListedPlayers() returns a mutable list of simple name/UUID entries; getPlayerSample() and the event's Iterable support are deprecated for removal."
version: "1.20.6"
build: 140
date: 2024-06-14
type: deprecated
breaking: false
areas: [events, network]
classes:
  - com.destroystokyo.paper.event.server.PaperServerListPingEvent
  - com.destroystokyo.paper.event.server.PaperServerListPingEvent$ListedPlayerInfo
  - org.bukkit.event.server.ServerListPingEvent
prs: [10880]
commits: ["9e7f6c3f7e"]
---

## What changed
The hover list of players shown in the multiplayer menu only carries a name and a UUID. Paper's
event exposed it as `PlayerProfile` objects, which suggested that textures and properties would be
sent and also applied profile validation rules that do not apply here. The event now uses a
dedicated record.

## Before
```java
event.getPlayerSample().add(Bukkit.createProfile(UUID.randomUUID(), "Welcome!"));
```

## Now
- `List<ListedPlayerInfo> getListedPlayers()`: mutable list shown when hovering the player count.
- `record ListedPlayerInfo(String name, UUID id)`.
- `getPlayerSample()` and `PaperServerListPingEvent#iterator()` are deprecated for removal;
  `ServerListPingEvent#iterator()` is deprecated for removal as well.

## How to use
```java
@EventHandler
public void onPing(PaperServerListPingEvent event) {
    List<PaperServerListPingEvent.ListedPlayerInfo> lines = event.getListedPlayers();
    lines.clear();
    lines.add(new PaperServerListPingEvent.ListedPlayerInfo("Season 4 is live", UUID.randomUUID()));
}
```

## Migration
Replace `getPlayerSample()` with `getListedPlayers()` and create `ListedPlayerInfo` entries
instead of profiles.
