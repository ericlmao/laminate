---
title: "Chat events expose the SignedMessage; chat preview is gone"
summary: "AbstractChatEvent#signedMessage() returns the Adventure SignedMessage of the chat message, and with chat preview removed from Minecraft 1.19.3 the decorate events' isPreview() is deprecated and always false."
version: "1.19.3"
build: 354
date: 2022-12-23
type: changed
breaking: false
areas: [events, text, players]
classes:
  - io.papermc.paper.event.player.AbstractChatEvent
  - io.papermc.paper.event.player.AsyncChatEvent
  - io.papermc.paper.event.player.ChatEvent
  - io.papermc.paper.event.player.AsyncChatDecorateEvent
  - io.papermc.paper.event.player.AsyncChatCommandDecorateEvent
prs: [8694, 8645, 8646]
commits: ["c59922d94e", "d8cf30dfd1", "a5ecfd6c30"]
---

## What changed
Minecraft 1.19.3 reworked signed chat and removed chat preview. Paper followed with two changes.

## Now
- `public final SignedMessage signedMessage()` on `AbstractChatEvent` (so `AsyncChatEvent` and
  `ChatEvent`): the `net.kyori.adventure.chat.SignedMessage` of the message. Changes you make in the
  event do **not** update it. The constructors of `AsyncChatEvent` and `ChatEvent` gained a
  `SignedMessage` parameter.
- `AsyncChatDecorateEvent#isPreview()` is deprecated for removal, annotated `@Contract("-> false")`
  and always returns `false`. The constructors of `AsyncChatDecorateEvent` and
  `AsyncChatCommandDecorateEvent` lost their `isPreview` parameter.
- The decorate event javadoc now says: it fires before `AsyncChatEvent`; change the message there and
  use the chat events for viewers and rendering; to keep a message shown as signed, include the
  entire original message in the final one.

## How to use
```java
@EventHandler
public void onChat(AsyncChatEvent event) {
    SignedMessage signed = event.signedMessage();
    moderationLog.record(event.getPlayer(), signed.message(), signed.timestamp());
}
```
(`moderationLog` stands for your own logging.)

## Migration
Remove uses of `isPreview()`. Code that constructs these events must use the new constructors.
