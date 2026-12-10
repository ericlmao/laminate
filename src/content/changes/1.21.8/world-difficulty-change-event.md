---
title: "WorldDifficultyChangeEvent tells you when a world's difficulty changes"
summary: "A new event fires when a world's difficulty is changed by a command or the API, with the new difficulty and the command source if there was one."
version: "1.21.8"
build: 16
date: 2025-07-26
type: added
breaking: false
areas: [world, events]
classes:
  - io.papermc.paper.event.world.WorldDifficultyChangeEvent
prs: [12471]
commits: ["a57636189a"]
---

## What changed
There was no event for difficulty changes, so plugins that depend on difficulty (mob scaling,
peaceful-only features) had to poll `World#getDifficulty()`.

## Now
`io.papermc.paper.event.world.WorldDifficultyChangeEvent extends WorldEvent` (not cancellable):
- `Difficulty getDifficulty()`: the new difficulty. On hardcore worlds this is always `HARD`.
- `@Nullable CommandSourceStack getCommandSource()`: the source of the `/difficulty` command, or
  `null` when the change came from the API.

## How to use
```java
@EventHandler
public void onDifficulty(WorldDifficultyChangeEvent event) {
    if (event.getDifficulty() == Difficulty.PEACEFUL) {
        bossManager.despawnAll(event.getWorld());
    }
}
```
