---
title: "Control a Creaking: activate it on a player, deactivate it, find its heart"
summary: "Creaking gained activate(Player), deactivate(), isActive() and getHome(), which returns the location of its creaking heart if it has one."
version: "1.21.4"
build: 182
date: 2025-02-25
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Creaking
prs: [12094]
commits: ["fc56c728c0"]
---

## What changed
The `Creaking` entity (from the pale garden) had no API of its own. It now exposes the state that
drives its behaviour.

## Now
On `org.bukkit.entity.Creaking`:
- `@Nullable Location getHome()`: where its `CreakingHeart` is, if it has one.
- `void activate(Player player)`: makes it target and follow the player.
- `void deactivate()`: clears its attack target and marks it inactive.
- `boolean isActive()`

The `@ApiStatus.Experimental` annotation was also removed from `Creaking`, `CreakingHeart` and the
other 1.21.4 content types in #12028.

## How to use
```java
@EventHandler
public void onJoinArena(PlayerChangedWorldEvent event) {
    Player player = event.getPlayer();
    for (Creaking creaking : player.getWorld().getEntitiesByClass(Creaking.class)) {
        if (creaking.getHome() == null) {
            creaking.activate(player);
        }
    }
}
```
