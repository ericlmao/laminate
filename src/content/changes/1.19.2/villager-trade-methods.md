---
title: "Level up villagers and add trades the way vanilla does"
summary: "Villager#increaseLevel(int) raises the level and unlocks that level's trades, and Villager#addTrades(int) adds new trades for the current profession and level."
version: "1.19.2"
build: 283
date: 2022-11-23
type: added
breaking: false
areas: [entities, recipes]
classes:
  - org.bukkit.entity.Villager
prs: [8478]
commits: ["da230d521c"]
---

## What changed
`Villager#setVillagerLevel(int)` only changes the number; the villager does not get the trades for
its new level. Paper adds methods that use vanilla's trade generation.

## Now
- `boolean increaseLevel(int amount)`: raises the level by `amount` and unlocks new trades. Throws
  `IllegalArgumentException` if the result is not between 1 and 5 or `amount` is not positive.
  Returns whether trades were unlocked.
- `boolean addTrades(int amount)`: gives the villager up to `amount` new potential trades for its
  profession and level. Throws `IllegalArgumentException` if `amount` is not positive.

A master villager (level 5) unlocks 10 trades in total, 2 per level. A level 1 villager with no
experience can still lose its profession.

## How to use
```java
// "Promote" a villager to master instantly, with proper trades.
if (villager.getVillagerLevel() < 5) {
    villager.increaseLevel(5 - villager.getVillagerLevel());
}
```
