---
title: "Revoking advancements and criteria now fires events"
summary: "PlayerAdvancementCriterionRevokeEvent (cancellable) fires when a criterion is revoked, and PlayerAdvancementRevokeEvent fires when a whole advancement is revoked, mirroring the existing grant events."
version: "26.3"
build: 258
date: 2026-11-22
type: added
breaking: false
areas: [events, advancements, players]
classes:
  - io.papermc.paper.event.player.PlayerAdvancementCriterionRevokeEvent
  - io.papermc.paper.event.player.PlayerAdvancementRevokeEvent
prs: [14445]
commits: ["9ee1facbac"]
---

## What changed
`PlayerAdvancementCriterionGrantEvent` and `PlayerAdvancementDoneEvent` covered granting, but
nothing fired when progress was taken away (by `/advancement revoke` or by a plugin calling
`AdvancementProgress#revokeCriteria`). Plugins that mirror advancements into their own storage
could get out of sync.

## Now
- `io.papermc.paper.event.player.PlayerAdvancementCriterionRevokeEvent` (cancellable):
  `getAdvancement()`, `getCriterion()`, `getAdvancementProgress()`. If cancelled, the criterion
  stays granted.
- `io.papermc.paper.event.player.PlayerAdvancementRevokeEvent` (not cancellable):
  `getAdvancement()`. It fires when revoking a criterion turns a completed advancement back into
  an incomplete one.

Both are called from the server's central revoke path for player advancements, so they cover
the `/advancement revoke` command and API calls alike.

## How to use
```java
@EventHandler
public void onCriterionRevoke(PlayerAdvancementCriterionRevokeEvent event) {
    if (event.getAdvancement().getKey().getNamespace().equals("myplugin")
            && !event.getPlayer().hasPermission("myplugin.admin")) {
        event.setCancelled(true);
    }
}

@EventHandler
public void onRevoke(PlayerAdvancementRevokeEvent event) {
    stats.removeAdvancement(event.getPlayer().getUniqueId(), event.getAdvancement().getKey());
}
```
