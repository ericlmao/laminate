---
title: "The deprecated chat composer, formatter and recipients API is gone"
summary: "ChatComposer, ChatFormatter, AbstractChatEvent#recipients() and the old AsyncChatEvent/ChatEvent constructors were removed; use ChatRenderer and viewers() instead."
version: "1.17"
build: 4
date: 2021-06-18
type: removed
breaking: true
areas: [events, text, players]
classes:
  - io.papermc.paper.event.player.AbstractChatEvent
  - io.papermc.paper.event.player.AsyncChatEvent
  - io.papermc.paper.event.player.ChatEvent
  - io.papermc.paper.chat.ChatComposer
  - io.papermc.paper.chat.ChatFormatter
  - io.papermc.paper.chat.ChatRenderer
prs: []
commits: ["3c5bfaddbe"]
---

## What changed
The Adventure chat event API from 1.16.5 kept a set of transitional types that were marked
"deprecated for removal with 1.17". They were removed in the first 1.17 build:

- `io.papermc.paper.chat.ChatComposer` and `io.papermc.paper.chat.ChatFormatter` (both interfaces).
- `AbstractChatEvent#composer()`, `composer(ChatComposer)`, `formatter()`, `formatter(ChatFormatter)`.
- `AbstractChatEvent#recipients()` (the `Set<Player>` of recipients).
- Every `AsyncChatEvent` and `ChatEvent` constructor except the one taking a `ChatRenderer`, a
  message and an original message.

Plugins that still call any of these fail to load on 1.17 with `NoSuchMethodError` or
`NoClassDefFoundError`.

## Before
```java
@EventHandler
public void onChat(AsyncChatEvent event) {
    event.composer((source, displayName, message) ->
        Component.text().append(displayName).append(Component.text(" > ")).append(message).build());
    event.recipients().removeIf(p -> p.hasPermission("chat.muted"));
}
```

## Now
The event exposes only the renderer-based API:

```java
public final Set<Audience> viewers();
public final ChatRenderer renderer();
public final void renderer(ChatRenderer renderer);
public final Component message();
public final void message(Component message);
public final Component originalMessage();
```

`ChatRenderer#render(Player source, Component sourceDisplayName, Component message, Audience viewer)`
is called once per viewer. `ChatRenderer.viewerUnaware(...)` wraps a renderer that returns the same
component for everybody.

## How to use
```java
@EventHandler
public void onChat(AsyncChatEvent event) {
    event.renderer(ChatRenderer.viewerUnaware((source, displayName, message) ->
        Component.text().append(displayName).append(Component.text(" > ")).append(message).build()));
    event.viewers().removeIf(viewer -> viewer instanceof Player p && p.hasPermission("chat.muted"));
}
```

## Migration
- `composer(...)` / `formatter(...)` → `renderer(ChatRenderer.viewerUnaware(...))`.
- `recipients()` → `viewers()`. The set contains `Audience` objects (players and the console), so
  check `instanceof Player` before using player methods.
- Construct events with `AsyncChatEvent(boolean async, Player player, Set<Audience> viewers,
  ChatRenderer renderer, Component message, Component originalMessage)`.
