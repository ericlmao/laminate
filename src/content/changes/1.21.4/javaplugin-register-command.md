---
title: "JavaPlugin#registerCommand registers a BasicCommand in one line; getCommand fails fast in Paper plugins"
summary: "JavaPlugin gained registerCommand(label, [description], [aliases], BasicCommand) for use in onEnable, and calling getCommand during onEnable of a Paper plugin now throws an UnsupportedOperationException explaining that paper-plugin.yml has no commands section."
version: "1.21.4"
build: 96
date: 2025-01-11
type: added
breaking: true
areas: [commands, plugins]
classes:
  - org.bukkit.plugin.java.JavaPlugin
  - io.papermc.paper.command.brigadier.BasicCommand
prs: [12142, 11914]
commits: ["b386a8f527", "ed75b0e54b"]
---

## What changed
Registering a `BasicCommand` (Paper's simple, non-Brigadier command interface) needed a lifecycle
event handler. `JavaPlugin` now wraps that in `registerCommand` (#12142, build 170).

Separately, Paper plugins (`paper-plugin.yml`) cannot declare commands in YAML, so
`getCommand("name")` always returned `null` for them, which usually surfaced as a
`NullPointerException` in `onEnable`. It now throws an `UnsupportedOperationException` with an
explanation (#11914, build 96).

## Before
```java
@Override
public void onEnable() {
    getLifecycleManager().registerEventHandler(LifecycleEvents.COMMANDS, event ->
        event.registrar().register("heal", "Heals you", List.of("h"), new HealCommand()));
}
```

## Now
On `JavaPlugin` (experimental, only valid inside `onEnable()`):
- `registerCommand(String label, BasicCommand basicCommand)`
- `registerCommand(String label, @Nullable String description, BasicCommand basicCommand)`
- `registerCommand(String label, Collection<String> aliases, BasicCommand basicCommand)`
- `registerCommand(String label, @Nullable String description, Collection<String> aliases, BasicCommand basicCommand)`

They register a handler for `LifecycleEvents.COMMANDS`. Aliases do not override existing commands
(except namespaced ones), aliases are copies rather than Brigadier redirects, and the main label
overrides existing commands.

`getCommand(String)` throws `UnsupportedOperationException` when called while a Paper plugin is
being enabled. Bukkit plugins (`plugin.yml`) are unaffected.

## How to use
```java
public final class MyPlugin extends JavaPlugin {
    @Override
    public void onEnable() {
        registerCommand("heal", "Heals you", List.of("h"), (source, args) -> {
            if (source.getExecutor() instanceof Player player) {
                player.setHealth(player.getAttribute(Attribute.MAX_HEALTH).getValue());
            }
        });
    }
}
```

## Migration
Paper plugins that still call `getCommand(...)` in `onEnable` must switch to `registerCommand` or
the `LifecycleEvents.COMMANDS` event.
