---
title: "UnknownCommandEvent now gives you the full command source"
summary: "UnknownCommandEvent#getCommandSource returns the Brigadier CommandSourceStack, so you can see the location and executor of an unknown command, not only the sender."
version: "1.21.9"
build: 53
date: 2025-10-05
type: added
breaking: false
areas: [commands, events]
classes:
  - org.bukkit.event.command.UnknownCommandEvent
  - io.papermc.paper.command.brigadier.CommandSourceStack
prs: [13083]
commits: ["4dcd8377a2"]
---

## What changed
`UnknownCommandEvent` used to store only a `CommandSender`. It now stores the
`CommandSourceStack` the command was run with, which includes the executor and location (for
example when the command came from `/execute as ... run`).

## Now
- `CommandSourceStack getCommandSource()`: new.
- `CommandSender getSender()`: unchanged for callers; now returns `getCommandSource().getSender()`.
- The internal constructor changed from `(CommandSender, String, Component)` to
  `(CommandSourceStack, String, Component)`. Only code that constructs the event itself is affected.

## How to use
```java
@EventHandler
public void onUnknown(UnknownCommandEvent event) {
    Entity executor = event.getCommandSource().getExecutor();
    if (executor instanceof Player player) {
        event.message(Component.text("Unknown command. Try /help, " + player.getName()));
    }
}
```
