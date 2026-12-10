---
title: "ClientTickEndEvent fires each time a client reports the end of its tick"
summary: "The new ClientTickEndEvent is called whenever the server receives the minecraft:client_tick_end packet that 1.21.4 clients send every client tick."
version: "1.21.4"
build: 205
date: 2025-03-09
type: added
breaking: false
areas: [events, network, players]
classes:
  - io.papermc.paper.event.packet.ClientTickEndEvent
prs: [12199]
commits: ["7afae7f465"]
---

## What changed
Minecraft 1.21.4 clients send a `client_tick_end` packet at the end of every client tick. Paper
fires an event for it, which gives plugins (anti-cheat, input handling) a per-player tick signal
driven by the client.

## Now
`io.papermc.paper.event.packet.ClientTickEndEvent extends PlayerEvent`. It has no extra methods and
cannot be cancelled. It fires very often (once per client tick per player), so keep handlers cheap.
The server creates one event instance per player connection and reuses it for every call, so do
not keep references to the event object.

## How to use
```java
@EventHandler
public void onClientTick(ClientTickEndEvent event) {
    clientTicks.merge(event.getPlayer().getUniqueId(), 1, Integer::sum);
}
```
