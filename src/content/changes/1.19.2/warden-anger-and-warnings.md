---
title: "Read a Warden's highest anger and control a player's Warden warning level"
summary: "Warden#getHighestAnger() returns the strongest anger value, and Player gained getters and setters for the sculk shrieker warning level, its cooldown and the time since the last warning."
version: "1.19.2"
build: 127
date: 2022-08-14
type: added
breaking: false
areas: [entities, players]
classes:
  - org.bukkit.entity.Warden
  - org.bukkit.entity.Player
prs: [8470]
commits: ["9592da1f84", "a7df847aad"]
---

## What changed
Two additions around the Warden. Sculk shriekers summon a Warden after a player has triggered enough
warnings; that per-player warning state is now exposed, and Wardens report their strongest anger.

## Now
On `Warden` (build 127):
- `int getHighestAnger()`: the highest anger level this Warden has at any target (0 to 150; at 80 it
  actively pursues the target)

On `Player` (build 279, #8470):
- `int getWardenWarningLevel()`, `void setWardenWarningLevel(int)`: limited internally to valid values
- `int getWardenWarningCooldown()`, `void setWardenWarningCooldown(int)`: ticks until the next
  warning can occur; values below 0 become 0
- `int getWardenTimeSinceLastWarning()`, `void setWardenTimeSinceLastWarning(int)`
- `void increaseWardenWarningLevel()`: raises the level if not on cooldown

Raising the warning level does not spawn a Warden by itself; the player still has to activate a
shrieker.

## How to use
```java
// Reset the warning level of players who leave the deep dark arena.
@EventHandler
public void onQuitArena(ArenaLeaveEvent event) {
    event.getPlayer().setWardenWarningLevel(0);
    event.getPlayer().setWardenWarningCooldown(0);
}
```
(`ArenaLeaveEvent` stands for your own event.)
