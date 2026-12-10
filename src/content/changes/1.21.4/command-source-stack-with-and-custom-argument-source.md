---
title: "CommandSourceStack#withLocation/withExecutor for forks and redirects, and source-aware custom arguments"
summary: "CommandSourceStack can be copied with a different location or executor (for Brigadier fork/redirect modifiers), and CustomArgumentType gained parse(StringReader, S source) and Converted#convert(N, S source) so argument parsing can depend on who runs the command."
version: "1.21.4"
build: 20
date: 2024-12-18
type: added
breaking: false
areas: [commands]
classes:
  - io.papermc.paper.command.brigadier.CommandSourceStack
  - io.papermc.paper.command.brigadier.argument.CustomArgumentType
  - io.papermc.paper.command.brigadier.argument.CustomArgumentType$Converted
prs: [11868, 12191]
commits: ["c2f24e1567", "49f715fdda"]
---

## What changed
Two gaps in the Brigadier command API were closed:

- **Changing the source.** Vanilla-style commands like `/execute as <entity> run ...` work by
  forking or redirecting with a modified source. Paper's `CommandSourceStack` had no way to create
  a modified copy (#11868, build 95).
- **Using the source while parsing.** Brigadier 1.3.10 added `ArgumentType#parse(StringReader, S source)`.
  Paper exposed it on `CustomArgumentType` when the API moved in-tree (commit `49f715fdda`, shipped
  in build 20), and the server started calling it for custom arguments in #12191 (build 184).

## Now
On `CommandSourceStack`:
- `CommandSourceStack withLocation(Location location)`
- `CommandSourceStack withExecutor(Entity executor)`

On `CustomArgumentType<T, N>`:
- `default <S> T parse(StringReader reader, S source)`; by default calls `parse(reader)`.

On `CustomArgumentType.Converted<T, N>`:
- `default <S> T convert(N nativeType, S source)`; by default calls `convert(nativeType)`.
- `parse(StringReader, S)` is implemented for you (`@ApiStatus.NonExtendable`): it parses the
  native type with the source and calls `convert(value, source)`.

The source is typed as a generic `S`; check `instanceof CommandSourceStack` before using it.

## How to use
```java
// /myexec at <player> ... : continue parsing at root, with the source moved to the player
LiteralCommandNode<CommandSourceStack> root = Commands.literal("myexec").build();
root.addChild(Commands.literal("at")
    .then(Commands.argument("target", ArgumentTypes.player())
        .fork(root, ctx -> List.of(ctx.getSource().withLocation(
            ctx.getArgument("target", PlayerSelectorArgumentResolver.class)
                .resolve(ctx.getSource()).getFirst().getLocation()))))
    .build());

// A custom argument that only accepts homes owned by the sender
final class HomeArgument implements CustomArgumentType.Converted<Home, String> {
    @Override
    public Home convert(String name) throws CommandSyntaxException {
        throw new UnsupportedOperationException("needs a source");
    }

    @Override
    public <S> Home convert(String name, S source) throws CommandSyntaxException {
        if (source instanceof CommandSourceStack stack && stack.getSender() instanceof Player player) {
            return homes.find(player.getUniqueId(), name);
        }
        throw new SimpleCommandExceptionType(new LiteralMessage("Players only")).create();
    }

    @Override
    public ArgumentType<String> getNativeType() {
        return StringArgumentType.word();
    }
}
```
