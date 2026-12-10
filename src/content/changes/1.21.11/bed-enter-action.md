---
title: "Bed events now describe whether the player can sleep and set spawn separately"
summary: "PlayerBedEnterEvent and PlayerBedFailEnterEvent gained enterAction(), a BedEnterAction with separate results for sleeping and setting the spawn point plus an optional BedEnterProblem; the old result enums are obsolete and gained EXPLOSION."
version: "1.21.11"
build: 1
date: 2025-11-26
type: added
breaking: false
areas: [events, players, blocks, world]
classes:
  - io.papermc.paper.block.bed.BedEnterAction
  - io.papermc.paper.block.bed.BedEnterProblem
  - io.papermc.paper.block.bed.BedRuleResult
  - org.bukkit.event.player.PlayerBedEnterEvent
  - io.papermc.paper.event.player.PlayerBedFailEnterEvent
  - org.bukkit.World
prs: [13194]
commits: ["a2c9f58a8a"]
---

## What changed
In 1.21.11, whether a bed lets you sleep, lets you set your spawn, or explodes is controlled by
per-dimension environment attributes instead of the fixed "natural" and "bed works" dimension
flags. A single enum result can no longer describe the outcome (for example: you may set your
spawn but not sleep). Paper added an experimental `BedEnterAction` model.

## Before
```java
@EventHandler
public void onBed(PlayerBedEnterEvent event) {
    if (event.getBedEnterResult() == PlayerBedEnterEvent.BedEnterResult.NOT_POSSIBLE_NOW) { ... }
}
```

## Now
New package `io.papermc.paper.block.bed` (all `@ApiStatus.Experimental`):
- `BedEnterAction`:
  - `BedRuleResult canSleep()` and `BedRuleResult canSetSpawn()`: independent results.
  - `@Nullable BedEnterProblem problem()`: a problem that blocks both sleeping and setting spawn.
  - `@Nullable Component errorMessage()`: the action bar message vanilla would show.
- `BedRuleResult`: `ALLOWED`, `TOO_MUCH_LIGHT` (daytime without a thunderstorm), `NEVER`, and
  `boolean success()`.
- `BedEnterProblem`: `TOO_FAR_AWAY`, `OBSTRUCTED`, `NOT_SAFE` (monsters nearby),
  `EXPLOSION` (the dimension makes beds explode), `OTHER` (already sleeping, dead, ...), and
  `@Nullable Component errorMessage()`.

Events:
- `PlayerBedEnterEvent#enterAction()` and `PlayerBedFailEnterEvent#enterAction()` return the
  default outcome.
- `PlayerBedEnterEvent#isCancelled()` with `useBed() == DEFAULT` now checks
  `enterAction().canSleep() != BedRuleResult.ALLOWED`.
- `getBedEnterResult()` / `getFailReason()` and the `BedEnterResult` / `FailReason` enums are
  `@ApiStatus.Obsolete(since = "1.21.11")`. Both enums gained `EXPLOSION`, and
  `NOT_POSSIBLE_HERE` no longer means the bed explodes.
- The deprecated constructor `PlayerBedEnterEvent(Player, Block)` was removed, and both events'
  internal constructors gained a `BedEnterAction` parameter.

`World#isBedWorks()` is now `@ApiStatus.Obsolete` (a boolean cannot describe the new rules) and
`World#isNatural()` / `World#isUltraWarm()` are deprecated; their behaviour moved to environment
attributes with no API replacement yet.

## How to use
```java
@EventHandler
public void onBed(PlayerBedEnterEvent event) {
    BedEnterAction action = event.enterAction();
    if (action.problem() == null
        && !action.canSleep().success()
        && action.canSetSpawn().success()) {
        event.getPlayer().sendActionBar(Component.text("You can't sleep now, but your spawn is saved."));
    }
}
```

## Migration
Existing listeners keep compiling. Code that treats `NOT_POSSIBLE_HERE` as "the bed explodes"
should check for `EXPLOSION` instead, and new code should read `enterAction()`.
