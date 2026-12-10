---
title: "Plugins can now see and edit the Brigadier command tree sent to players"
summary: "A new paper-mojangapi artifact adds Brigadier events: CommandRegisteredEvent, AsyncPlayerSendCommandsEvent and AsyncPlayerSendSuggestionsEvent, so plugins can shape client-side command syntax and suggestions."
version: "1.15.2"
build: 222
date: 2020-04-27
type: added
breaking: false
areas: [commands, events]
classes:
  - com.destroystokyo.paper.brigadier.BukkitBrigadierCommand
  - com.destroystokyo.paper.brigadier.BukkitBrigadierCommandSource
  - com.destroystokyo.paper.event.brigadier.CommandRegisteredEvent
  - com.destroystokyo.paper.event.brigadier.AsyncPlayerSendCommandsEvent
  - com.destroystokyo.paper.event.brigadier.AsyncPlayerSendSuggestionsEvent
  - org.bukkit.event.player.PlayerEvent
commits: ["fdf41b742d", "0dd1907568", "932e97f345"]
---

## What changed

Since 1.13 the client receives the server's command tree as Mojang's Brigadier nodes. Bukkit
commands appear in that tree as a literal with one greedy string argument, so the client shows no
argument syntax. Paper adds a separate API module, `com.destroystokyo.paper:paper-mojangapi`, that
depends on Brigadier and exposes the tree through events. All classes are marked
`@Deprecated` with the note "Draft API - Subject to change".

## Before

There was no API. Libraries such as Commodore used reflection on the NMS command dispatcher.

## Now

Add `paper-mojangapi` (same version as `paper-api`) as a `provided` dependency. Then:

- `CommandRegisteredEvent<S extends BukkitBrigadierCommandSource>` (cancellable, sync) fires when
  the Bukkit command map is synchronised to Brigadier, once per command. It exposes
  `getCommandLabel()`, `getCommand()` (the Bukkit `Command`), `getBrigadierCommand()`, `getRoot()`,
  `getDefaultArgs()`, `getLiteral()` and `setLiteral(LiteralCommandNode<S>)`. Replace the literal to
  send real argument nodes; cancel to hide the command from all players.
- `AsyncPlayerSendCommandsEvent<S>` fires whenever a command tree is built for a player (login,
  world change, permission rebuild). `getCommandNode()` returns the mutable root. It may fire
  twice, once async and once sync; act only when
  `event.isAsynchronous() || !event.hasFiredAsync()`.
- `AsyncPlayerSendSuggestionsEvent` (cancellable) fires after tab completions are computed and
  before they are sent. `getBuffer()`, `getSuggestions()`, `setSuggestions(Suggestions)` let you
  replace the Brigadier `Suggestions`, including tooltips. It was added as
  `AsyncSendPlayerSuggestionsEvent` (0dd1907568) and renamed one build later (932e97f345).
- `BukkitBrigadierCommandSource` gives `getBukkitSender()`, `getBukkitEntity()`,
  `getBukkitWorld()` and `getBukkitLocation()`.

To allow these events to extend `PlayerEvent` with an async flag, the constructor
`PlayerEvent(Player who, boolean async)` is now `public` (it was package-private).

## How to use

```java
@EventHandler
public void onSendCommands(AsyncPlayerSendCommandsEvent<?> event) {
    if (!(event.isAsynchronous() || !event.hasFiredAsync())) {
        return; // already handled in the async pass
    }
    if (!event.getPlayer().hasPermission("myplugin.admin")) {
        event.getCommandNode().getChildren().removeIf(node -> node.getName().startsWith("myplugin:"));
    }
}
```
