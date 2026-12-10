---
title: "New sleep API: deep sleep, failed bed entry and isDeeplySleeping"
summary: "PlayerDeepSleepEvent fires when a player has slept long enough to count for skipping the night, PlayerBedFailEnterEvent fires when entering a bed fails, and HumanEntity#isDeeplySleeping() reports the state."
version: "1.16.5"
build: 465
date: 2021-02-06
type: added
breaking: false
areas: [events, players]
classes:
  - io.papermc.paper.event.player.PlayerDeepSleepEvent
  - io.papermc.paper.event.player.PlayerBedFailEnterEvent
  - org.bukkit.entity.HumanEntity
  - org.bukkit.event.player.PlayerBedLeaveEvent
prs: [5470, 5525, 4935]
commits: ["869e023048", "4047cffca8", "a6d78caae6", "13a476e15d"]
---

## What changed

A sleeping player only counts toward skipping the night after about 100 ticks in bed ("deeply
sleeping"). Plugins that implement "x% of players sleeping" need that moment, and plugins that
change bed rules need to see failures.

## Now

```java
// org.bukkit.entity.HumanEntity
boolean isDeeplySleeping();                                     // a6d78caae6

// io.papermc.paper.event.player.PlayerDeepSleepEvent (cancellable)  869e023048
// Cancelling prevents the player from counting as deeply sleeping until they re-enter the bed.

// io.papermc.paper.event.player.PlayerBedFailEnterEvent (cancellable)  4047cffca8
@NotNull FailReason getFailReason();   // NOT_POSSIBLE_HERE, NOT_POSSIBLE_NOW, TOO_FAR_AWAY,
                                       // OBSTRUCTED, OTHER_PROBLEM, NOT_SAFE
@NotNull Block getBed();
boolean getWillExplode();      void setWillExplode(boolean willExplode);
@Nullable Component getMessage(); void setMessage(@Nullable Component message);
```

Cancelling `PlayerBedFailEnterEvent` does not put the player in bed; it suppresses the message and
explosion. Bukkit's `PlayerBedEnterEvent` still decides whether the player may sleep.

`PlayerBedLeaveEvent#shouldSetSpawnLocation()` and `setSpawnLocation(boolean)` were deprecated with
the note "NOT IMPLEMENTED" in build 465 (13a476e15d), because the server ignores them. The
Adventure update in build 473 (4e958e229f) dropped that deprecation again, so the final 1.16.5 API
does not mark them deprecated; they were deprecated again in 1.20.1.

## How to use

```java
@EventHandler
public void onDeepSleep(PlayerDeepSleepEvent event) {
    long sleeping = event.getPlayer().getWorld().getPlayers().stream()
        .filter(p -> p.isDeeplySleeping() || p == event.getPlayer()).count();
    if (sleeping * 2 >= event.getPlayer().getWorld().getPlayers().size()) {
        event.getPlayer().getWorld().setTime(0);
    }
}

@EventHandler
public void onBedFail(PlayerBedFailEnterEvent event) {
    if (event.getFailReason() == PlayerBedFailEnterEvent.FailReason.NOT_POSSIBLE_HERE) {
        event.setWillExplode(false); // no exploding beds in the nether arena
    }
}
```
