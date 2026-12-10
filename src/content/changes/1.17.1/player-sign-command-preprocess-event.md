---
title: "Commands run from clicked signs now have their own event"
summary: "PlayerSignCommandPreprocessEvent is a PlayerCommandPreprocessEvent subclass fired when a player clicks a sign that runs a command, and exposes the Sign."
version: "1.17.1"
build: 100
date: 2021-07-11
type: added
breaking: false
areas: [events, commands, blocks]
classes:
  - io.papermc.paper.event.player.PlayerSignCommandPreprocessEvent
  - org.bukkit.event.player.PlayerCommandPreprocessEvent
prs: [6139]
commits: ["70ea1b2e2b"]
---

## What changed
Signs can carry `run_command` click events. When a player clicks such a sign, Paper now fires
`io.papermc.paper.event.player.PlayerSignCommandPreprocessEvent`. Its javadoc points out why this
matters: the command runs with elevated permissions, so a player can trigger commands from a sign
that they could not type themselves.

## Before
Sign commands were indistinguishable from typed commands, so a plugin could not tell whether
`/give` came from the chat box or from a map maker's sign.

## Now
```java
public class PlayerSignCommandPreprocessEvent extends PlayerCommandPreprocessEvent {
    public PlayerSignCommandPreprocessEvent(Player player, String message, Set<Player> recipients, Sign sign);
    public Sign getSign();
}
```
It inherits `getMessage()`, `setMessage(String)`, `setCancelled(boolean)` and the rest of
`PlayerCommandPreprocessEvent`. A listener for `PlayerCommandPreprocessEvent` also receives it.

## How to use
```java
@EventHandler
public void onSignCommand(PlayerSignCommandPreprocessEvent event) {
    if (!event.getSign().getWorld().getName().equals("adventure")) {
        event.setCancelled(true); // only allow command signs in the adventure world
    }
}
```
