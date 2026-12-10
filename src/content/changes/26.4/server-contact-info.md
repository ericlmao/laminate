---
title: "The server's contact information can now be read and changed in server list pings"
summary: "Server#getContact() returns the contact information sent in the server list status, and ServerListPingEvent has getContact()/setContact(String) so plugins can change it per ping."
version: "26.4"
build: 29
date: 2026-12-06
type: added
breaking: true
areas: [network, events]
classes:
  - org.bukkit.Server
  - org.bukkit.event.server.ServerListPingEvent
  - com.destroystokyo.paper.event.server.PaperServerListPingEvent
commits: ["e53c6697fd", "7a49f39879"]
---

## What changed
Minecraft 26.4 added an optional contact field to the server status (the data shown in the
multiplayer server list). Paper exposes it on `Server` and on the ping events.

## Now
- `Server#getContact()`: `@Nullable String`, `null` if not set.
- `ServerListPingEvent#getContact()` and `#setContact(@Nullable String)`: read or replace the
  value sent for this ping; `null` removes it. `PaperServerListPingEvent` inherits both.

## How to use
```java
@EventHandler
public void onPing(PaperServerListPingEvent event) {
    event.setContact("support@example.net");
}
```

## Migration
Only code that constructs these events itself is affected (for example tests):

- `ServerListPingEvent(String, SocketAddress, Component, int, int)` and the protected
  `ServerListPingEvent(String, SocketAddress, Component, int)` were replaced by overloads with a
  trailing `@Nullable String contact` parameter.
- `PaperServerListPingEvent`'s constructor gained a trailing `@Nullable String contact`
  parameter after `favicon`.
