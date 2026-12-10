---
title: "You can now tell when a chunk is sent to or removed from a player's client"
summary: "PlayerChunkLoadEvent and PlayerChunkUnloadEvent fire when a player receives a chunk or is told to unload it, which is the right moment to send client-side fake entities or blocks for that chunk."
version: "1.16.4"
build: 328
date: 2020-12-16
type: added
breaking: false
areas: [events, world, network]
classes:
  - io.papermc.paper.event.packet.PlayerChunkLoadEvent
  - io.papermc.paper.event.packet.PlayerChunkUnloadEvent
commits: ["e7b9a478e9"]
---

## What changed

`ChunkLoadEvent` fires when the server loads a chunk, not when a given player starts seeing it.
Plugins that show per-player fake content (holograms, NPCs, fake blocks via packets) need the
latter. These events live in the new `io.papermc.paper.event.packet` package.

## Before

Plugins hooked the chunk data packet with ProtocolLib or tracked player movement and computed
which chunks had entered view distance.

## Now

```java
// io.papermc.paper.event.packet.PlayerChunkLoadEvent extends ChunkEvent
public PlayerChunkLoadEvent(@NotNull Chunk chunk, @NotNull Player player);
@NotNull Player getPlayer();

// io.papermc.paper.event.packet.PlayerChunkUnloadEvent extends ChunkEvent
public PlayerChunkUnloadEvent(@NotNull Chunk chunk, @NotNull Player player);
@NotNull Player getPlayer();
```

`getChunk()` comes from `ChunkEvent`. The javadoc limits these events to packet and client-side
work: they are not meant for changing server-side state.

## How to use

```java
@EventHandler
public void onChunkSent(PlayerChunkLoadEvent event) {
    for (Hologram hologram : holograms.in(event.getChunk())) {
        hologram.showTo(event.getPlayer()); // sends spawn packets
    }
}

@EventHandler
public void onChunkUnsent(PlayerChunkUnloadEvent event) {
    holograms.in(event.getChunk()).forEach(h -> h.forget(event.getPlayer()));
}
```
