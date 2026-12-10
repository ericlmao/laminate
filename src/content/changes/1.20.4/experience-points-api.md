---
title: "Correct total-experience getters and setters for players"
summary: "Player#calculateTotalExperiencePoints, setExperienceLevelAndProgress and getExperiencePointsNeededForNextLevel work on the real level and progress bar, unlike getTotalExperience/setTotalExperience."
version: "1.20.4"
build: 354
date: 2023-12-27
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.entity.Player
prs: [9688]
commits: ["c081104395"]
---

## What changed
`Player#getTotalExperience()` returns a separate counter that is not recalculated from the level and
bar (for example after `setLevel`), and `setTotalExperience(int)` does not change the level or bar. Plugins that sell items for XP
needed their own level formulas. Paper adds methods that work on what the player actually sees.

## Before
```java
// Common workaround: re-implement Minecraft's level formula
int points = levelToPoints(player.getLevel()) + Math.round(player.getExp() * xpForLevel(player.getLevel()));
```

## Now
- `int Player#calculateTotalExperiencePoints()`: total points needed to reach the current level and
  bar progress, always up to date.
- `void Player#setExperienceLevelAndProgress(int totalExperience)`: sets level and bar so that the
  player has exactly this many points; a later `calculateTotalExperiencePoints()` returns the same
  value.
- `int Player#getExperiencePointsNeededForNextLevel()`: points needed for the next level from zero
  progress; multiply by `getExp()` for the points within the current level.

## How to use
```java
int cost = 500;
int points = player.calculateTotalExperiencePoints();
if (points >= cost) {
    player.setExperienceLevelAndProgress(points - cost);
    player.getInventory().addItem(reward);
}
```
