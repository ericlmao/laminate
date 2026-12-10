---
title: "Plugins can log Adventure components with getComponentLogger()"
summary: "Plugin#getComponentLogger() returns Adventure's SLF4J ComponentLogger for the plugin, so formatted components can be logged directly; Adventure was updated to 4.11.0."
version: "1.18.2"
build: 383
date: 2022-06-13
type: added
breaking: false
areas: [plugins, text]
classes:
  - org.bukkit.plugin.Plugin
prs: []
commits: ["38c13b27c9"]
---

## What changed
Adventure 4.11.0 added `net.kyori.adventure.text.logger.slf4j.ComponentLogger`, an SLF4J logger
whose methods also accept `Component` messages and arguments. Paper updated to 4.11.0, added
`adventure-text-logger-slf4j` to the API and a new default method:

```java
default @NotNull ComponentLogger getComponentLogger();
// = ComponentLogger.logger(getLogger().getName())
```

## Before
Logging a component meant serializing it to a string first, which lost colours or left `§` codes in
the console.

## How to use
```java
@Override
public void onEnable() {
    getComponentLogger().info(Component.text("Arena system ready", NamedTextColor.GREEN));
    getComponentLogger().warn(Component.text("Missing config key: ").append(Component.text("spawn", NamedTextColor.RED)));
}
```
