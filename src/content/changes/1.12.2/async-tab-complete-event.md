---
title: "Tab completions can now be computed off the main thread"
summary: "AsyncTabCompleteEvent fires asynchronously before the normal tab completion; if a plugin supplies completions, the synchronous command completion is skipped."
version: "1.12.2"
build: 1265
date: 2017-11-27
type: added
breaking: false
areas: [commands, events]
classes:
  - com.destroystokyo.paper.event.server.AsyncTabCompleteEvent
  - org.bukkit.event.server.TabCompleteEvent
prs: []
commits: ["147081d0ff", "7fb767fe41", "54f9e9fb1a"]
---

## What changed
`com.destroystokyo.paper.event.server.AsyncTabCompleteEvent` is an asynchronous event fired for every
tab-complete request (commands and chat). If a listener fills its completion list (or marks it
handled), the server does not call `Command#tabComplete` or suggest player names on the main thread.
The synchronous `TabCompleteEvent` still fires, with the async results.

`TabCompleteEvent` gained `isCommand()` and `getLocation()` at the same time.

Follow-up fixes: `7fb767fe41` stopped the event from keeping immutable lists, and `54f9e9fb1a` made
`setCompletions(List)` always copy the list on both `AsyncTabCompleteEvent` and `TabCompleteEvent`. To
change completions after setting them, call `getCompletions()` and edit that list.

## Before
All tab completion ran on the main thread. Completions that need a database or web lookup either
blocked the tick or were not possible.

## Now
```java
public CommandSender getSender();
public List<String> getCompletions();
public void setCompletions(List<String> completions); // copied
public String getBuffer();          // the full text typed so far
public boolean isCommand();         // false for chat completion
@Nullable public Location getLocation(); // looked-at block, if any
public boolean isHandled();         // true if completions is not empty
public void setHandled(boolean handled);
public void setCancelled(boolean cancelled);
```

## How to use
```java
@EventHandler
public void onAsyncTab(AsyncTabCompleteEvent event) {
    if (!event.isCommand() || !event.getBuffer().startsWith("/warp ")) {
        return;
    }
    String prefix = event.getBuffer().substring("/warp ".length()).toLowerCase(Locale.ROOT);
    List<String> matches = warpStore.namesStartingWith(prefix); // thread-safe lookup
    event.setCompletions(matches);
    event.setHandled(true);
}
```
Do not touch worlds or entities from this listener; it runs off the main thread.
