---
title: "Commands can now be marked unrestricted, and BasicCommand may throw syntax exceptions"
summary: "Commands.unrestricted(Predicate) lets a command run from click events without the client's confirmation warning, and BasicCommand#execute now declares throws CommandSyntaxException."
version: "26.3"
build: 145
date: 2026-10-03
type: added
breaking: false
areas: [commands]
classes:
  - io.papermc.paper.command.brigadier.Commands
  - io.papermc.paper.command.brigadier.BasicCommand
prs: [14358, 14339]
commits: ["65ba985571", "6bc56abc92"]
---

## What changed
Vanilla treats some commands as "restricted": when they are run from an unattended context such
as a chat click event, the client shows a warning first. `Commands.restricted(Predicate)` already
let plugins force that behaviour on a command; there was no way to do the opposite.

Separately, `BasicCommand#execute` could not throw Brigadier's checked `CommandSyntaxException`,
so a `BasicCommand` could not reuse argument parsers or report errors the way Brigadier commands do.

## Now
- `Commands.unrestricted(Predicate<CommandSourceStack>)` wraps a requirement predicate so the
  command counts as unrestricted. The javadoc notes that vanilla restricts sensitive commands
  (like `op`) to stop players from being tricked into running them; only unrestrict commands
  that are safe to run from a click.
- `void execute(CommandSourceStack source, String[] args) throws CommandSyntaxException` on
  `BasicCommand`.

## How to use
```java
// /spawn can be triggered from a clickable chat message without the confirmation screen
commands.register(Commands.literal("spawn")
    .requires(Commands.unrestricted(source -> source.getSender().hasPermission("myplugin.spawn")))
    .executes(ctx -> {
        if (ctx.getSource().getExecutor() instanceof Player player) {
            player.teleportAsync(player.getWorld().getSpawnLocation());
        }
        return Command.SINGLE_SUCCESS;
    })
    .build());

// BasicCommand can now fail with a proper syntax error
public final class PayCommand implements BasicCommand {
    private static final SimpleCommandExceptionType NOT_A_NUMBER =
        new SimpleCommandExceptionType(MessageComponentSerializer.message()
            .serialize(Component.text("Amount must be a number")));

    @Override
    public void execute(CommandSourceStack source, String[] args) throws CommandSyntaxException {
        if (args.length < 1 || !args[0].matches("\\d+")) {
            throw NOT_A_NUMBER.create();
        }
        // ...
    }
}
```
