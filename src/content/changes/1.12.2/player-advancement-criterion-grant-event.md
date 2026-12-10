---
title: "You can now cancel advancement criteria being granted"
summary: "PlayerAdvancementCriterionGrantEvent fires when a player earns a single criterion of an advancement and can be cancelled."
version: "1.12.2"
build: 1311
date: 2018-01-21
type: added
breaking: false
areas: [advancements, players, events]
classes:
  - com.destroystokyo.paper.event.player.PlayerAdvancementCriterionGrantEvent
prs: [978]
commits: ["4d7c516cb4"]
---

## What changed
`com.destroystokyo.paper.event.player.PlayerAdvancementCriterionGrantEvent` is called when a player is
granted a criterion in an advancement. Cancelling it stops the criterion from being awarded.

## Before
Bukkit's `PlayerAdvancementDoneEvent` only fires once the whole advancement is complete and cannot be
cancelled.

## Now
```java
public Advancement getAdvancement();
public String getCriterion();
public boolean isCancelled();
public void setCancelled(boolean cancel);
```

## How to use
```java
@EventHandler
public void onCriterion(PlayerAdvancementCriterionGrantEvent event) {
    if (event.getPlayer().getWorld().getName().equals("minigame")) {
        event.setCancelled(true); // no advancement progress in the minigame world
    }
}
```
