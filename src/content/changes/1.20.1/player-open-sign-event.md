---
title: "You can now cancel players opening the sign editor"
summary: "PlayerOpenSignEvent fires before the sign editing screen opens, tells you the sign, the side and why it opened, and can be cancelled."
version: "1.20.1"
build: 51
date: 2023-06-26
type: added
breaking: false
areas: [events, blocks, players]
classes:
  - io.papermc.paper.event.player.PlayerOpenSignEvent
  - org.bukkit.event.player.PlayerSignOpenEvent
prs: [9300, 9441]
commits: ["3f6c4b07ac", "a40e48f3fd"]
---

## What changed
Players open the sign editor when they place a sign or, since 1.20, when they click an unwaxed sign.
Paper adds an event for that moment, so plugins can block editing of protected signs or log edits.
The cause was added a month later in #9441.

## Before
There was no event before the editor opened. Plugins could only react afterwards with
`SignChangeEvent`, or cancel the whole `PlayerInteractEvent`.

## Now
`io.papermc.paper.event.player.PlayerOpenSignEvent` (cancellable, extends `PlayerEvent`):
- `Sign getSign()`: the sign being edited.
- `Side getSide()`: the side that will be edited.
- `PlayerOpenSignEvent.Cause getCause()`: `PLACE` (the sign was just placed), `INTERACT` (the player
  clicked the sign), `PLUGIN` (a plugin called `HumanEntity#openSign(Sign, Side)`), `UNKNOWN`.

Cancelling the event stops the editing screen from opening.

Bukkit later added its own `org.bukkit.event.player.PlayerSignOpenEvent` with the same purpose.
In Paper that class is `@Deprecated(forRemoval = true)`; use `PlayerOpenSignEvent`.

## How to use
```java
@EventHandler
public void onOpenSign(PlayerOpenSignEvent event) {
    if (event.getCause() == PlayerOpenSignEvent.Cause.INTERACT
            && !event.getPlayer().hasPermission("shop.edit")
            && isShopSign(event.getSign())) {
        event.setCancelled(true);
    }
}
```
