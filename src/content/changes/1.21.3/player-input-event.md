---
title: "You can now read which movement keys a player is pressing"
summary: "Minecraft 1.21.2 sends the client's movement input to the server; Player#getCurrentInput() returns it and PlayerInputEvent fires when the player sends updated input (forward, backward, left, right, jump, sneak, sprint)."
version: "1.21.3"
date: 2024-10-31
type: added
breaking: false
areas: [players, events]
classes:
  - org.bukkit.Input
  - org.bukkit.event.player.PlayerInputEvent
  - org.bukkit.entity.Player
commits: ["9047541397"]
---

## What changed
Since 1.21.2 the client sends the server which movement keys are held. Upstream Bukkit exposes
this, which makes custom vehicles and input-driven minigames possible without packet listeners.

## Before
Plugins inferred input from position changes in `PlayerMoveEvent`, or read the steer-vehicle
packet through ProtocolLib or NMS.

## Now
- `org.bukkit.Input`: `isForward()`, `isBackward()`, `isLeft()`, `isRight()`, `isJump()`,
  `isSneak()`, `isSprint()`.
- `Player#getCurrentInput()` returns the latest input received. The javadoc notes it may not
  always match the player's actual movement.
- `PlayerInputEvent#getInput()`: called when the player sends updated input to the server.

## How to use
```java
@EventHandler
public void onInput(PlayerInputEvent event) {
    Input input = event.getInput();
    if (input.isJump() && event.getPlayer().getVehicle() instanceof Minecart cart) {
        cart.setVelocity(cart.getVelocity().setY(0.6)); // jumping minecart
    }
}
```
