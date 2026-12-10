---
title: "You can now cancel or change a shield being disabled by an axe hit"
summary: "PlayerShieldDisableEvent fires when an attack disables a player's shield, exposes the attacker and the cooldown, and can be cancelled."
version: "1.20.4"
build: 358
date: 2023-12-29
type: added
breaking: false
areas: [events, players, items]
classes:
  - io.papermc.paper.event.player.PlayerShieldDisableEvent
prs: [9177]
commits: ["b2ffb1b02d"]
---

## What changed
When an attack that can disable shields (most commonly an axe hit) lands on a blocking player, the
shield goes on cooldown. Paper fires an event before that happens.

## Before
Only the later `PlayerItemCooldownEvent` was available, which does not say what caused the cooldown
and fires for every item cooldown.

## Now
`io.papermc.paper.event.player.PlayerShieldDisableEvent` (cancellable):
- `Entity getDamager()`: the entity whose attack disabled the shield.
- `int getCooldown()` / `setCooldown(int)`: the cooldown in ticks (must be 0 or more).

If the event is not cancelled, a `PlayerItemCooldownEvent` follows and can still change the
cooldown. If it is cancelled, the shield stays up and no cooldown event fires.

## How to use
```java
@EventHandler
public void onShieldDisable(PlayerShieldDisableEvent event) {
    if (event.getPlayer().hasPermission("kit.tank")) {
        event.setCooldown(event.getCooldown() / 2);
    }
}
```
