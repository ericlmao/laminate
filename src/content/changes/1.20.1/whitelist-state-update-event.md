---
title: "You can now react to (and cancel) players being added to or removed from the whitelist"
summary: "WhitelistStateUpdateEvent fires when a profile is added to or removed from the whitelist, with the profile and the new status, and can be cancelled."
version: "1.20.1"
build: 94
date: 2023-07-23
type: added
breaking: false
areas: [events, players]
classes:
  - io.papermc.paper.event.server.WhitelistStateUpdateEvent
prs: [9209]
commits: ["42830546f3"]
---

## What changed
Paper fires a server event whenever a player is added to or removed from the whitelist, whether by
`/whitelist add|remove` or by a plugin calling `OfflinePlayer#setWhitelisted`.

## Before
There was no event. Plugins that mirrored the whitelist (for example to a proxy or a database) had
to poll `Bukkit.getWhitelistedPlayers()` or intercept the command.

## Now
`io.papermc.paper.event.server.WhitelistStateUpdateEvent` (cancellable):
- `PlayerProfile getPlayerProfile()`: the profile being changed.
- `OfflinePlayer getPlayer()`: the same player as an `OfflinePlayer`.
- `WhitelistStatus getStatus()`: `ADDED` or `REMOVED`.

Cancelling the event leaves the whitelist unchanged.

## How to use
```java
@EventHandler
public void onWhitelist(WhitelistStateUpdateEvent event) {
    if (event.getStatus() == WhitelistStateUpdateEvent.WhitelistStatus.ADDED) {
        database.markWhitelisted(event.getPlayerProfile().getId());
    }
}
```
