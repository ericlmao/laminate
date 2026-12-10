---
title: "You can list the Adventure boss bars a player is viewing"
summary: "Player now implements Adventure's BossBarViewer, so Player#activeBossBars() returns the boss bars shown to that player, and BossBar#viewers() works on Paper."
version: "1.20"
build: 14
date: 2023-06-12
type: added
breaking: false
areas: [players, text]
classes:
  - org.bukkit.entity.Player
prs: [9332]
commits: ["87dfff4cfa"]
---

## What changed
Adventure boss bars (`net.kyori.adventure.bossbar.BossBar`) are shown with `Audience#showBossBar`.
Paper now tracks which players see each bar, in both directions.

## Before
There was no way to ask which Adventure boss bars a player currently sees, and `BossBar#viewers()`
had no data on Paper. Plugins had to keep their own map of shown bars.

## Now
- `Player` extends `net.kyori.adventure.bossbar.BossBarViewer`.
- `Iterable<? extends BossBar> Player#activeBossBars()`: an unmodifiable view of the bars shown to
  the player.
- `BossBar#viewers()` returns the players that currently see the bar.

## How to use
```java
BossBar bar = BossBar.bossBar(Component.text("Event"), 1f, BossBar.Color.RED, BossBar.Overlay.PROGRESS);
player.showBossBar(bar);

for (BossBar shown : player.activeBossBars()) {
    getLogger().info(player.getName() + " sees " + PlainTextComponentSerializer.plainText().serialize(shown.name()));
}
```
