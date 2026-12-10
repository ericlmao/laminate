---
title: "PaperServerListPingEvent gives full control over the server list response"
summary: "A new ServerListPingEvent subclass lets plugins set the player count, hover list (as profiles), version text, protocol number and icon, hide player info, or drop the ping entirely."
version: "1.12.2"
build: 1368
date: 2018-03-23
type: added
breaking: false
areas: [network, events, players]
classes:
  - com.destroystokyo.paper.event.server.PaperServerListPingEvent
  - com.destroystokyo.paper.network.StatusClient
  - org.bukkit.event.server.ServerListPingEvent
  - org.bukkit.util.CachedServerIcon
prs: [980, 1065, 1057]
commits: ["e15167251b", "5b6c59009b", "16869992a8", "da11ba232e"]
---

## What changed
`com.destroystokyo.paper.event.server.PaperServerListPingEvent` extends Bukkit's
`ServerListPingEvent` and "allows full control of the response sent to the client". Existing
`ServerListPingEvent` listeners keep working; listen to the Paper subclass to get the extra controls.

- Player count: `setNumPlayers(int)` (the max count stays on `setMaxPlayers(int)`).
- Hover list: `getPlayerSample()` is a mutable `List<PlayerProfile>`.
- `setHidePlayers(true)` leaves the player count, max and sample out of the response; the vanilla
  client shows `???`.
- Version text and protocol number: `setVersion(String)`, `setProtocolVersion(int)`.
- Icon: `getServerIcon()` / `setServerIcon(CachedServerIcon)`.
- Cancelling closes the connection immediately without sending a response.
- `getClient()` returns a `StatusClient` (address, protocol version, virtual host).

`16869992a8` (PR #1057) also fires the event for legacy (pre-1.7) pings; `StatusClient#isLegacy()` tells
you which kind it is.

The 1.12 `ServerListPingEvent#setSampleText(List<String>)` / `getSampleText()` methods were deprecated
(`da11ba232e`) and are implemented on top of `getPlayerSample()`; `5b6c59009b` (PR #1065) makes the
returned list mutable again for backward compatibility.

## Before
Bukkit's `ServerListPingEvent` only exposed the MOTD, max players and icon. Fake player counts,
custom hover text or version strings required ProtocolLib or Netty handlers.

## Now
```java
public StatusClient getClient();
public void setNumPlayers(int numPlayers);
public boolean shouldHidePlayers();
public void setHidePlayers(boolean hidePlayers);
public List<PlayerProfile> getPlayerSample();
public String getVersion();
public void setVersion(@Nonnull String version);
public int getProtocolVersion();
public void setProtocolVersion(int protocolVersion);
@Nullable public CachedServerIcon getServerIcon();
public void setServerIcon(@Nullable CachedServerIcon icon);
public void setCancelled(boolean cancel);
```

## How to use
```java
@EventHandler
public void onPing(PaperServerListPingEvent event) {
    event.setVersion("MyNetwork 1.12.2");
    List<PlayerProfile> sample = event.getPlayerSample();
    sample.clear();
    sample.add(Bukkit.createProfile(UUID.randomUUID(), "§aplay.example.org"));
    sample.add(Bukkit.createProfile(UUID.randomUUID(), "§7" + Bukkit.getOnlinePlayers().size() + " online"));
}
```

## Migration
Replace `setSampleText(List<String>)` with edits to `getPlayerSample()` on `PaperServerListPingEvent`.
