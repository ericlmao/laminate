---
title: "AsyncTabCompleteEvent no longer runs on the network thread"
summary: "Player tab completions now fire AsyncTabCompleteEvent on a dedicated pool of four 'Async Tab Complete Thread' threads instead of the Netty IO thread, so slow listeners no longer stall a connection."
version: "1.19.1"
build: 101
date: 2022-08-01
type: changed
breaking: false
areas: [events, commands]
classes:
  - com.destroystokyo.paper.event.server.AsyncTabCompleteEvent
prs: [8218]
commits: ["ceef4b9c09"]
---

## What changed
`AsyncTabCompleteEvent` was always documented as the place to do slow work such as database lookups
for completions. Until this build it was called directly on the Netty IO thread that handles the
player's connection, so slow listeners delayed every packet for players on that thread.

## Now
For players, the server submits the event to a fixed pool of four daemon threads named
`Async Tab Complete Thread - #n`. The event is still asynchronous, so the threading rules for listeners do not change: do not touch
worlds or entities from it.

The commit also merged Paper's "component suggestion tooltips" patch into the main
`AsyncTabCompleteEvent` patch. The event's API (`completions()`, `Completion` with tooltips, the
string-based `getCompletions()`) is unchanged.

## How to use
```java
@EventHandler
public void onTabComplete(AsyncTabCompleteEvent event) {
    if (!event.isCommand() || !event.getBuffer().startsWith("/warp ")) return;
    // Safe to block briefly here: this is not the network thread.
    for (String warp : warpRepository.findNames()) {
        event.completions().add(AsyncTabCompleteEvent.Completion.completion(warp));
    }
    event.setHandled(true);
}
```
