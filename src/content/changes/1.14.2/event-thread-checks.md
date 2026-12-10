---
title: "Calling a synchronous event from another thread now throws"
summary: "SimplePluginManager#callEvent now rejects synchronous events fired off the main thread, and GS4QueryEvent and PlayerHandshakeEvent are now declared asynchronous to match where the server fires them."
version: "1.14.2"
build: 60
date: 2019-06-03
type: changed
breaking: true
areas: [events, plugins]
classes:
  - org.bukkit.plugin.SimplePluginManager
  - com.destroystokyo.paper.event.server.GS4QueryEvent
  - com.destroystokyo.paper.event.player.PlayerHandshakeEvent
prs: [2111]
commits: ["2cbfce7fa3", "523545e809", "0c14711c28"]
---

## What changed

Bukkit events declare whether they are asynchronous (`Event#isAsynchronous()`). Paper already
threw when an async event was fired from the main thread. The reverse check was missing: a
synchronous event could be called from any thread, so listeners that assumed main-thread access
could run concurrently with the server tick. `callEvent` now checks both directions.

Two Paper events that the server fires off the main thread were still declared synchronous and
would have failed the new check, so they were flagged as async:

- `GS4QueryEvent` (the UDP query protocol handler) calls `super(true)`.
- `PlayerHandshakeEvent` (fired from the network thread during the handshake) calls `super(true)`.

## Before

```java
// Fired from an async task: listeners run off the main thread, no error.
Bukkit.getScheduler().runTaskAsynchronously(plugin, () ->
    Bukkit.getPluginManager().callEvent(new MyCustomSyncEvent()));
```

## Now

The same code throws `IllegalStateException: MyCustomSyncEvent may only be triggered synchronously.`
Firing an async event on the main thread throws `... may only be triggered asynchronously.`

## How to use

Declare custom events that you fire from other threads as async, and fire sync events on the main
thread:

```java
public final class PriceLookupEvent extends Event {
    private static final HandlerList HANDLERS = new HandlerList();

    public PriceLookupEvent() {
        super(true); // this event is always fired asynchronously
    }

    @Override public @NotNull HandlerList getHandlers() { return HANDLERS; }
    public static @NotNull HandlerList getHandlerList() { return HANDLERS; }
}

// sync event from async code: hop to the main thread first
Bukkit.getScheduler().runTask(plugin, () ->
    Bukkit.getPluginManager().callEvent(new MyCustomSyncEvent()));
```

## Migration

- Plugins that fire their own synchronous events from async tasks must either switch the event to
  async (`super(true)`) or schedule the call onto the main thread.
- Listeners of `GS4QueryEvent` and `PlayerHandshakeEvent` must not touch the world or other
  main-thread-only API, since these events are now formally asynchronous.
