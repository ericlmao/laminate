---
title: "Show players the credits (win screen) and control whether they have seen it"
summary: "Player#showWinScreen() plays the end poem and credits, and hasSeenWinScreen()/setHasSeenWinScreen(boolean) read and change the flag that decides whether leaving the End shows it."
version: "1.19.3"
build: 383
date: 2023-01-22
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.entity.Player
prs: [8802, 8805]
commits: ["b082d8970b", "7e7e6b4bab"]
---

## What changed
The win screen (end poem followed by the credits) is normally shown once, the first time a player
leaves the End after killing the dragon. Paper exposes it.

## Now
- `void showWinScreen()`: shows the win screen. Resource packs can change its content. It does not
  change `hasSeenWinScreen()` and does not make the player invulnerable while it is shown.
- `boolean hasSeenWinScreen()` (build 395, #8805)
- `void setHasSeenWinScreen(boolean)` (build 395): when `false`, the player sees the win screen the
  next time they leave the End.

## How to use
```java
@EventHandler
public void onQuestComplete(QuestCompleteEvent event) {   // your own event
    Player player = event.getPlayer();
    player.showWinScreen();
    player.setHasSeenWinScreen(true); // don't show it again at the End exit portal
}
```
