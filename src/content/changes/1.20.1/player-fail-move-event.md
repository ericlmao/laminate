---
title: "You can now see and override the server's 'moved too quickly' / 'moved wrongly' checks"
summary: "PlayerFailMoveEvent fires when the server rejects a player's movement, says why, and lets you allow the move or silence the console warning."
version: "1.20.1"
build: 109
date: 2023-08-08
type: added
breaking: false
areas: [events, players]
classes:
  - io.papermc.paper.event.player.PlayerFailMoveEvent
prs: [9535]
commits: ["5274ad672b", "ef2b574c6a"]
---

## What changed
The server checks every movement packet and rubber-bands the player when the move is too fast, does
not match the server's physics, or ends inside a block. Paper now fires an event at each of those
checks.

## Before
These checks were invisible to plugins. Plugins that move players at high speed (custom elytra,
launch pads, vehicles) could only raise global limits in `spigot.yml`, and the console filled with
"moved too quickly!" warnings.

## Now
`io.papermc.paper.event.player.PlayerFailMoveEvent` (not cancellable; use `setAllowed`):
- `FailReason getFailReason()`: `MOVED_INTO_UNLOADED_CHUNK` (only when the world setting
  `prevent-moving-into-unloaded-chunks` is on), `MOVED_TOO_QUICKLY`, `MOVED_WRONGLY`,
  `CLIPPED_INTO_BLOCK`.
- `boolean isAllowed()` / `setAllowed(boolean)`: allow the movement anyway.
- `boolean getLogWarning()` / `setLogWarning(boolean)`: whether the server logs its usual warning.
- `Location getFrom()` / `getTo()`: copies of the positions (a follow-up commit made the getters
  return clones).

## How to use
```java
@EventHandler
public void onFailMove(PlayerFailMoveEvent event) {
    if (event.getFailReason() == PlayerFailMoveEvent.FailReason.MOVED_TOO_QUICKLY
            && launchPads.isLaunched(event.getPlayer())) {
        event.setAllowed(true);
        event.setLogWarning(false);
    }
}
```
