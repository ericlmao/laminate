---
title: "PlayerKickEvent can now suppress the leave message"
summary: "PlayerKickEvent#leaveMessage(null) (and setLeaveMessage(null)) now means no leave message is broadcast, and leaveMessage() / getLeaveMessage() can return null."
version: "26.1.2"
build: 26
date: 2026-04-25
type: changed
breaking: true
areas: [events, players, text]
classes:
  - org.bukkit.event.player.PlayerKickEvent
prs: [13804]
commits: ["7b31cc2b6b"]
---

## What changed
`PlayerQuitEvent` already allowed a `null` quit message to hide it, but `PlayerKickEvent` required a
non-null leave message. The kick event now accepts `null` too.

## Before
```java
public @NotNull Component leaveMessage();
public void leaveMessage(@NotNull Component leaveMessage);
```
Hiding the broadcast required setting an empty component.

## Now
```java
public @Nullable Component leaveMessage();
public void leaveMessage(@Nullable Component leaveMessage); // null: no message is sent
@Deprecated public @Nullable String getLeaveMessage();
@Deprecated public void setLeaveMessage(@Nullable String leaveMessage);
```
The class is now `@NullMarked` (JSpecify); everything else is non-null.

## How to use
```java
@EventHandler
public void onKick(PlayerKickEvent event) {
    if (event.getCause() == PlayerKickEvent.Cause.FLYING_PLAYER) {
        event.leaveMessage(null); // kick silently
    }
}
```

## Migration
Code that reads `leaveMessage()` or `getLeaveMessage()` must handle `null` once another plugin (or
your own code) cleared it.
