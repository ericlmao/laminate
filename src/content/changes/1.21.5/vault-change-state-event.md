---
title: "You can now listen to and cancel vault state changes"
summary: "VaultChangeStateEvent fires when a trial chamber vault block changes state (inactive, active, unlocking, ejecting) and includes the player that caused it when known."
version: "1.21.5"
build: 37
date: 2025-04-26
type: added
breaking: false
areas: [blocks, events]
classes:
  - io.papermc.paper.event.block.VaultChangeStateEvent
prs: [12069]
commits: ["f86b435228"]
---

## What changed
There was no event for vault blocks switching between their states, so plugins could not react
to a player activating a vault or block it from unlocking.

## Now
`io.papermc.paper.event.block.VaultChangeStateEvent extends BlockEvent implements Cancellable`:
- `@Nullable Player getPlayer()`: the player associated with the change, if known.
- `Vault.State getCurrentState()` and `Vault.State getNewState()` (`org.bukkit.block.data.type.Vault.State`).

## How to use
```java
@EventHandler
public void onVault(VaultChangeStateEvent event) {
    if (event.getNewState() == Vault.State.UNLOCKING && event.getPlayer() != null
        && !event.getPlayer().hasPermission("dungeons.loot")) {
        event.setCancelled(true);
    }
}
```
