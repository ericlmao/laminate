---
title: "You can now send a player fake health, food and saturation values"
summary: "Player#sendHealthUpdate(double, int, float) shows the client health and hunger values that differ from the server's, and sendHealthUpdate() resends the real ones."
version: "1.18"
build: 35
date: 2021-12-04
type: added
breaking: false
areas: [players, network]
classes:
  - org.bukkit.entity.Player
prs: [6904]
commits: ["63a97a64a3"]
---

## What changed
Two methods send the health packet to a player on demand:

```java
void sendHealthUpdate(double health, int foodLevel, float saturationLevel);
void sendHealthUpdate(); // uses the player's current health, food level and saturation
```

## Before
The client only received health updates when the server's values changed. Showing different values
required sending the packet through NMS or ProtocolLib.

## Now
- The three-argument overload displays arbitrary values. They are visual only and are replaced the
  next time the player takes damage or anything else triggers a real health update. Sending a health
  of 0 shows the death screen with the respawn button disabled.
- The no-argument overload resends the real values; the javadoc suggests calling it after
  `setHealth(double)` to play the heart gain/loss animation.

## How to use
```java
// Hide the real health of players in a "hardcore mystery" mode
player.sendHealthUpdate(20.0, 20, 5.0f);

// Show the heart animation after healing
player.setHealth(Math.min(player.getHealth() + 4, 20));
player.sendHealthUpdate();
```
