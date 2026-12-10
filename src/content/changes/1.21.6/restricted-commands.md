---
title: "Commands can be marked as restricted so click events cannot run them silently"
summary: "Commands.restricted(Predicate) wraps a command requirement so the client asks for confirmation before running it from an unattended source such as a chat click event; CommandRegistrationFlag.SERVER_ONLY is deprecated for removal."
version: "1.21.6"
build: 27
date: 2025-06-22
type: added
breaking: false
areas: [commands]
classes:
  - io.papermc.paper.command.brigadier.Commands
  - io.papermc.paper.command.brigadier.CommandRegistrationFlag
prs: [12713]
commits: ["5edcf6ddf6", "a24f9b204c"]
---

## What changed
Minecraft 1.21.6 marks sensitive commands (like `/op`) as "restricted": when such a command
comes from a chat click event or similar unattended source, the client shows a warning instead
of running it directly. Paper exposes the same marker for plugin commands.

## Now
- `static Predicate<CommandSourceStack> Commands.restricted(Predicate<CommandSourceStack> predicate)`
  wraps a requirement predicate. Use it as a node's `requires(...)`.
- `CommandRegistrationFlag.SERVER_ONLY` (internal, added in 1.21.5) is deprecated for removal
  because hiding a command from the client tree now causes a client warning.

## How to use
```java
Commands.literal("wipeinventory")
    .requires(Commands.restricted(source -> source.getSender().hasPermission("admin.wipe")))
    .executes(ctx -> {
        // ...
        return Command.SINGLE_SUCCESS;
    })
    .build();
```
