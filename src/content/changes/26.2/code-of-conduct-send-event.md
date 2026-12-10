---
title: "You can now change or suppress the server code of conduct per player"
summary: "PlayerCodeOfConductSendEvent fires during the configuration phase when the server is about to send its code of conduct, and lets plugins replace the text or send none."
version: "26.2"
build: 84
date: 2026-07-26
type: added
breaking: false
areas: [network, events, players]
classes:
  - io.papermc.paper.event.connection.configuration.PlayerCodeOfConductSendEvent
prs: [13512]
commits: ["26e81c4509"]
---

## What changed
Minecraft lets a server show a code of conduct to joining players during the configuration
phase. Paper now fires an event before it is sent.

## Now
`io.papermc.paper.event.connection.configuration.PlayerCodeOfConductSendEvent` (not cancellable):

- `PlayerCommonConnection getConnection()`: the connection that will receive it.
- `@Nullable String getCodeOfConduct()`: the text to send, or `null` if none will be sent.
- `void setCodeOfConduct(@Nullable String codeOfConduct)`: replace it, or `null` to send none.

The event fires while the player is still in the configuration phase, so there is no `Player`
object yet.

## How to use
```java
@EventHandler
public void onCodeOfConduct(PlayerCodeOfConductSendEvent event) {
    // Text from the plugin config; a missing entry (null) means no code of conduct is shown
    event.setCodeOfConduct(plugin.getConfig().getString("code-of-conduct"));
}
```
