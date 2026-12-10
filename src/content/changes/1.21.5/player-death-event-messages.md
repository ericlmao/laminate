---
title: "Death events can now hide the death message and change the death screen text"
summary: "PlayerDeathEvent gained getShowDeathMessages/setShowDeathMessages and deathScreenMessageOverride, so the chat death message and the text on the dying player's death screen can be controlled separately."
version: "1.21.5"
build: 73
date: 2025-05-07
type: added
breaking: true
areas: [events, players, text]
classes:
  - org.bukkit.event.entity.PlayerDeathEvent
prs: [12221]
commits: ["ab0253fecd"]
---

## What changed
Vanilla uses one death message both for chat and for the "You died!" screen, and hides it from
chat when the `showDeathMessages` game rule is off. Plugins could only replace that single message.

## Now
- `boolean getShowDeathMessages()` / `void setShowDeathMessages(boolean)`: whether the death
  message is broadcast. Defaults to the `GameRule.SHOW_DEATH_MESSAGES` value.
- `void deathScreenMessageOverride(@Nullable Component)` / `@Nullable Component deathScreenMessageOverride()`:
  text shown on the dying player's death screen only. `null` (default) means "same as `deathMessage()`".
  Longer than 256 characters is truncated.

## How to use
```java
@EventHandler
public void onDeath(PlayerDeathEvent event) {
    // no chat spam in the arena world, but tell the player what happened
    if (event.getPlayer().getWorld().getName().equals("arena")) {
        event.setShowDeathMessages(false);
        event.deathScreenMessageOverride(Component.text("Eliminated. Respawning in the lobby."));
    }
}
```

## Migration
The public constructors gained a `boolean showDeathMessages` parameter (the old ones were
removed). Only code that constructs `PlayerDeathEvent` itself is affected.
