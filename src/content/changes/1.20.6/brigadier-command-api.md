---
title: "Plugins can now register Brigadier commands with typed arguments"
summary: "The new Commands API registers Brigadier command trees (or simple BasicCommand handlers) through the COMMANDS lifecycle event, with vanilla argument types such as players, entities, block positions, items and registry entries that the client validates and highlights."
version: "1.20.6"
build: 65
date: 2024-05-11
type: added
breaking: false
areas: [commands, plugins]
classes:
  - io.papermc.paper.command.brigadier.Commands
  - io.papermc.paper.command.brigadier.BasicCommand
  - io.papermc.paper.command.brigadier.CommandSourceStack
  - io.papermc.paper.command.brigadier.argument.ArgumentTypes
  - io.papermc.paper.command.brigadier.argument.CustomArgumentType
  - io.papermc.paper.command.brigadier.argument.RegistryArgumentExtractor
  - io.papermc.paper.plugin.lifecycle.event.types.LifecycleEvents
  - com.destroystokyo.paper.event.brigadier.AsyncPlayerSendCommandsEvent
  - com.destroystokyo.paper.event.brigadier.CommandRegisteredEvent
prs: [8235, 10754, 10756, 10770, 10826, 10834]
commits: ["b98d20a8ac", "9bf4855524", "d408381c77", "efd91e52a6", "06e69c8991", "0513374b1f"]
---

## What changed
Paper now has a supported API for registering commands directly in Minecraft's Brigadier command
dispatcher. Commands registered this way get the same client-side features as vanilla commands:
syntax highlighting, red error text while typing, and suggestions for selectors (`@a`, `@p[...]`),
coordinates, items and so on, without any `plugin.yml` entry.

The Brigadier library (`com.mojang:brigadier`) is now part of the `paper-api` dependency, and the
classes from the old separate `paper-mojangapi` artifact (`AsyncPlayerSendCommandsEvent`,
`AsyncPlayerSendSuggestionsEvent`, `CommandRegisteredEvent`, `BukkitBrigadierCommand`, ...) moved
into `paper-api`.

## Before
Commands were registered in `plugin.yml` and implemented with `CommandExecutor`/`TabCompleter`,
receiving a raw `String[]`. Getting Brigadier behaviour meant listening to the deprecated
`CommandRegisteredEvent` from `paper-mojangapi` and rewriting nodes, or using NMS.

## Now
Register commands in a handler for `LifecycleEvents.COMMANDS`, from `onEnable` (via
`getLifecycleManager()`) or from a Paper plugin's bootstrapper. The event's `registrar()` is a
`Commands` instance:

- `Commands.literal(String)` and `Commands.argument(String, ArgumentType<T>)` build nodes;
  sources are `CommandSourceStack` (`getSender()`, `getExecutor()`, `getLocation()`).
- `register(LiteralCommandNode<CommandSourceStack>, String description, Collection<String> aliases)`
  and overloads register a tree.
- `register(String label, String description, BasicCommand)` registers a simple
  `String[]`-style command. `BasicCommand` has `execute(CommandSourceStack, String[])` and
  `suggest(CommandSourceStack, String[])`.
- `ArgumentTypes` provides vanilla argument types: `player()`, `players()`, `entity()`,
  `entities()`, `playerProfiles()`, `blockPosition()`, `blockState()`, `itemStack()`,
  `itemPredicate()`, `component()`, `style()`, `namedColor()`, `signedMessage()`, `world()`,
  `gameMode()`, `uuid()`, `time()`, `integerRange()`, `doubleRange()`, `namespacedKey()`,
  `key()` and more. Selector and position types return resolvers
  (`PlayerSelectorArgumentResolver#resolve(CommandSourceStack)`) that you resolve at execution time.
- `ArgumentTypes.resource(RegistryKey<T>)` and `resourceKey(RegistryKey<T>)` (build 122,
  PR 10770) parse an entry of any registry, for example an enchantment.
- `CustomArgumentType<T, N>` wraps a native argument type with your own parsing.

Related changes in the same release:
- `CommandRegisteredEvent` is deprecated and logs a warning telling you to listen to
  `LifecycleEvents.COMMANDS` instead (PRs 10754, 10756).
- `AsyncPlayerSendCommandsEvent` is now typed on `CommandSourceStack` (PR 10826).
- `TabCompleteEvent` fires again for Bukkit-style commands, but not for Brigadier commands
  (PR 10834).

## How to use
```java
public final class HealPlugin extends JavaPlugin {
    @Override
    public void onEnable() {
        this.getLifecycleManager().registerEventHandler(LifecycleEvents.COMMANDS, event -> {
            final Commands commands = event.registrar();

            commands.register(
                Commands.literal("heal")
                    .requires(source -> source.getSender().hasPermission("example.heal"))
                    .then(Commands.argument("targets", ArgumentTypes.players())
                        .executes(ctx -> {
                            final List<Player> targets = ctx
                                .getArgument("targets", PlayerSelectorArgumentResolver.class)
                                .resolve(ctx.getSource());
                            for (final Player target : targets) {
                                target.setHealth(target.getAttribute(Attribute.GENERIC_MAX_HEALTH).getValue());
                            }
                            ctx.getSource().getSender().sendMessage(
                                Component.text("Healed " + targets.size() + " player(s)"));
                            return Command.SINGLE_SUCCESS;
                        }))
                    .build(),
                "Heal players",
                List.of("h"));

            // Simple string-array command
            commands.register("ping", "Replies with pong",
                (source, args) -> source.getSender().sendMessage(Component.text("pong")));
        });
    }
}
```
`Command` here is `com.mojang.brigadier.Command`.

## Migration
Commands declared in `plugin.yml` keep working. If you used `CommandRegisteredEvent` or the
`paper-mojangapi` artifact, move to `LifecycleEvents.COMMANDS` and drop the extra dependency.
