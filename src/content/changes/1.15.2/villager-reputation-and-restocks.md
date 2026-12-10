---
title: "You can now read and change villager reputation and daily restocks"
summary: "Villager gains getReputation/setReputation (per player UUID, per ReputationType), clearReputations, and getRestocksToday/setRestocksToday."
version: "1.15.2"
build: 224
date: 2020-04-27
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Villager
  - com.destroystokyo.paper.entity.villager.Reputation
  - com.destroystokyo.paper.entity.villager.ReputationType
prs: [3231]
commits: ["c03260a280", "1ccff6fabb", "29a96bc1c5"]
---

## What changed

Villagers remember "gossip" about players, which changes trade prices, and restock their trades a
limited number of times per day. Both are now readable and writable.

## Before

Reputation lived in the villager's NBT (`Gossips`) and could only be changed through NMS. The
restock counter was not exposed.

## Now

```java
// org.bukkit.entity.Villager
@Nullable Reputation getReputation(@NotNull UUID uniqueId);
@NotNull Map<UUID, Reputation> getReputations();
void setReputation(@NotNull UUID uniqueId, @NotNull Reputation reputation);
void setReputations(@NotNull Map<UUID, Reputation> reputations);
void clearReputations();            // 29a96bc1c5
int getRestocksToday();             // c03260a280
void setRestocksToday(int restocksToday);
```

`com.destroystokyo.paper.entity.villager.Reputation` stores one value per
`ReputationType`: `MAJOR_NEGATIVE` (killing a villager), `MINOR_NEGATIVE` (damaging one),
`MINOR_POSITIVE` (curing a zombie villager), `MAJOR_POSITIVE` (curing, not shared with other
villagers) and `TRADING`. Use `getReputation(ReputationType)` and
`setReputation(ReputationType, int)`, or build one from a `Map<ReputationType, Integer>`.

## How to use

```java
// Give a player a "hero" discount with this villager
Reputation rep = villager.getReputation(player.getUniqueId());
if (rep == null) {
    rep = new Reputation();
}
rep.setReputation(ReputationType.MAJOR_POSITIVE, 20);
villager.setReputation(player.getUniqueId(), rep);
```
