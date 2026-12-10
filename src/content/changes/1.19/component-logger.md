---
title: "Plugins can log Adventure components with getComponentLogger"
summary: "Plugin#getComponentLogger returns an Adventure ComponentLogger (an SLF4J logger that accepts Components), added together with the Adventure 4.11.0 update."
version: "1.19"
build: 7
date: 2022-06-12
type: added
breaking: false
areas: [plugins, text]
classes:
  - org.bukkit.plugin.Plugin
prs: [7937]
commits: ["90050ffd54"]
---

## What changed
Paper updated Adventure from 4.10.1 to 4.11.0 and added Adventure's `adventure-text-logger-slf4j`
module to the API. Every plugin now has a default method:

```java
@NotNull
default net.kyori.adventure.text.logger.slf4j.ComponentLogger getComponentLogger()
```

It returns `ComponentLogger.logger(getLogger().getName())`, so messages use the same logger name as
the plugin's normal logger.

## Before
To log a `Component` you had to serialize it yourself (for example with
`PlainTextComponentSerializer` or `LegacyComponentSerializer`) and pass a `String` to
`getLogger()` or `getSLF4JLogger()`.

## Now
`ComponentLogger` is an SLF4J `Logger` with extra overloads that take a `Component` message. The
server renders the component for the console.

## How to use
```java
@Override
public void onEnable() {
    getComponentLogger().info(Component.text("Arena loaded", NamedTextColor.GREEN));
    getComponentLogger().warn(Component.translatable("commands.help.failed"));
}
```
