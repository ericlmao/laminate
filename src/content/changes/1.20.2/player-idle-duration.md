---
title: "You can read and reset how long a player has been idle"
summary: "Player#getIdleDuration returns the time since the player's last action, and resetIdleDuration restarts the idle timer used for the idle-timeout kick."
version: "1.20.2"
build: 257
date: 2023-10-28
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.entity.Player
prs: [9833]
commits: ["5bdfb29ba1"]
---

## What changed
The server tracks when each player last sent an action packet and kicks them when this exceeds
`Bukkit.getIdleTimeout()`. Paper exposes that timer.

## Before
AFK plugins tracked movement and chat themselves, and could not stop the vanilla idle kick for a
player other than by changing the global timeout.

## Now
- `Duration Player#getIdleDuration()`: time since the player last sent a qualifying action packet.
- `void Player#resetIdleDuration()`: resets the timer.

Once the idle duration passes `Bukkit.getIdleTimeout()` (if set), the player is kicked with
`PlayerKickEvent.Cause.IDLING`.

## How to use
```java
Bukkit.getScheduler().runTaskTimer(plugin, () -> {
    for (Player player : Bukkit.getOnlinePlayers()) {
        if (player.getIdleDuration().compareTo(Duration.ofMinutes(5)) > 0) {
            player.sendActionBar(Component.text("You are AFK"));
        }
        if (player.hasPermission("afk.bypass")) {
            player.resetIdleDuration();
        }
    }
}, 20L, 20L);
```
