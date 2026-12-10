---
title: "You can now stop a dying player from dropping experience"
summary: "PlayerDeathEvent#shouldDropExperience() and setShouldDropExperience(boolean) control whether experience orbs are dropped, separately from the amount."
version: "1.15.1"
build: 28
date: 2019-12-24
type: added
breaking: false
areas: [events, players]
classes:
  - org.bukkit.event.entity.PlayerDeathEvent
commits: ["c32f8e132c"]
---

## What changed

`PlayerDeathEvent` gets a flag that decides whether experience is dropped at all when the player
dies.

## Before

You could only change the amount with `setDroppedExp(int)`. Setting it to `0` is the usual
workaround.

## Now

```java
public boolean shouldDropExperience();
public void setShouldDropExperience(boolean doExpDrop);

// new constructor with the flag as last argument
public PlayerDeathEvent(Player player, List<ItemStack> drops, int droppedExp, int newExp,
                        int newTotalExp, int newLevel, @Nullable String deathMessage, boolean doExpDrop);
```

The existing constructors default the flag to `player.getGameMode() != GameMode.SPECTATOR`.

## How to use

```java
@EventHandler
public void onDeath(PlayerDeathEvent event) {
    if (event.getEntity().getWorld().getName().equals("arena")) {
        event.setShouldDropExperience(false); // keep the arena clean
        event.setKeepLevel(true);
    }
}
```
