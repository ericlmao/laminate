---
title: "Bukkit's command API is now marked obsolete in favour of Brigadier and BasicCommand"
summary: "Command, CommandExecutor, TabCompleter, PluginCommand, CommandMap and related methods are annotated @ApiStatus.Obsolete(since = \"26.3\"); they still work and are not deprecated."
version: "26.3"
build: 43
date: 2026-09-26
type: changed
breaking: false
areas: [commands, plugins]
classes:
  - org.bukkit.command.Command
  - org.bukkit.command.CommandExecutor
  - org.bukkit.command.TabCompleter
  - org.bukkit.command.TabExecutor
  - org.bukkit.command.PluginCommand
  - org.bukkit.command.CommandMap
  - org.bukkit.command.SimpleCommandMap
  - org.bukkit.plugin.java.JavaPlugin
  - org.bukkit.Bukkit
  - org.bukkit.Server
prs: [14281]
commits: ["d289ae1dfc"]
---

## What changed
Paper now formally steers new code away from the Bukkit command system. The types and methods
listed below carry `@ApiStatus.Obsolete(since = "26.3")` and an `@apiNote` pointing to the
Brigadier command API and to `BasicCommand` as the direct replacement. IDEs such as IntelliJ show
obsolete API with a warning style, but nothing is deprecated or scheduled for removal, and
behaviour is unchanged.

Annotated: `Command`, `CommandExecutor`, `TabCompleter`, `TabExecutor`, `PluginCommand`,
`PluginCommandYamlParser`, `PluginIdentifiableCommand`, `CommandMap`, `SimpleCommandMap`,
`FormattedCommandAlias`, `MultipleCommandAlias`, `BukkitCommand`, `Bukkit.getPluginCommand(String)`
and `Bukkit.getCommandMap()` (and the same methods on `Server`), and `JavaPlugin#getCommand(String)`,
`#onCommand(...)` and `#onTabComplete(...)`.

## Before
```java
// plugin.yml: commands: { hello: {} }
getCommand("hello").setExecutor((sender, command, label, args) -> {
    sender.sendMessage("Hello!");
    return true;
});
```

## Now
```java
// No plugin.yml entry needed
registerCommand("hello", (source, args) -> source.getSender().sendMessage("Hello!"));
```

`JavaPlugin#registerCommand(String, BasicCommand)` (and the overloads with description and
aliases) registers a `BasicCommand`; for argument parsing and suggestions, use
`LifecycleEvents.COMMANDS` with `Commands.literal(...)`.

## Migration
No change is required. When you touch command code, move it to `BasicCommand` or Brigadier.
