---
title: "Decorate chat messages before they are signed with AsyncChatDecorateEvent"
summary: "Minecraft 1.19.1 signs chat messages; Paper added AsyncChatDecorateEvent and AsyncChatCommandDecorateEvent to change the message component at the point where the server decorates it, and deprecated Bukkit's AsyncPlayerChatPreviewEvent."
version: "1.19.1"
build: 100
date: 2022-08-01
type: added
breaking: false
areas: [events, text, players]
classes:
  - io.papermc.paper.event.player.AsyncChatDecorateEvent
  - io.papermc.paper.event.player.AsyncChatCommandDecorateEvent
  - io.papermc.paper.chat.ChatRenderer
  - org.bukkit.event.player.AsyncPlayerChatPreviewEvent
prs: [8198]
commits: ["dd3e4e7bd6"]
---

## What changed
Minecraft 1.19.1 introduced signed chat. The client signs what it sends, and other clients show
whether the message they receive was modified by the server. 1.19.1 also had "chat preview": the
client could ask the server to decorate a message before signing it. Paper's first signed-message
support adds an event for that decoration step.

## Now
`io.papermc.paper.event.player.AsyncChatDecorateEvent` (experimental, cancellable,
extends `ServerEvent`):
- `Player player()`: may be `null` for decorations requested without a player context
- `Component originalMessage()`: the input
- `Component result()` / `void result(Component)`: the decorated component
- `boolean isPreview()`: `true` when the client requested a preview (to be signed), `false` when the
  message arrived without a signed preview. In the second case the decorated message shows up as
  modified for clients.
- Cancelling it means your changes to `result` are ignored and the original component is used.

`AsyncChatCommandDecorateEvent` extends it for messages sent through commands.

Bukkit's new `AsyncPlayerChatPreviewEvent` is marked `@Deprecated`; Paper users should use the
decorate events instead. If both are used, `result()` already contains the change made by the
legacy preview event.

`ChatRenderer` gained a nested `ChatRenderer.Default` interface that the default renderer returned
by `ChatRenderer.defaultRenderer()` implements.

## How to use
```java
@EventHandler
public void onDecorate(AsyncChatDecorateEvent event) {
    // Turn :heart: into a red heart in every chat message.
    event.result(event.result().replaceText(builder -> builder
            .matchLiteral(":heart:")
            .replacement(Component.text("❤", NamedTextColor.RED))));
}
```

## Migration
Chat preview was removed from Minecraft in 1.19.3. `isPreview()` was then deprecated and always
returns `false`, and the constructors lost the `isPreview` parameter; see
[Signed messages in chat events](/laminate/changes/1.19.3/signed-message-in-chat-events/).
Decorate the message in `AsyncChatDecorateEvent` and use `AsyncChatEvent` for viewers and rendering.
