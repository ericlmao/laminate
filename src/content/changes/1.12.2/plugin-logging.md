---
title: "Plugins can log through SLF4J, and plugin loggers are more robust"
summary: "Plugin#getSLF4JLogger() returns an SLF4J logger for the plugin, and Paper's plugin logger honours the plugin prefix, ignores attempts to change its parent, and survives reloads."
version: "1.12.2"
build: 1216
date: 2017-09-23
type: added
breaking: false
areas: [plugins]
classes:
  - org.bukkit.plugin.Plugin
  - org.bukkit.plugin.java.JavaPlugin
  - com.destroystokyo.paper.utils.PaperPluginLogger
prs: [1035]
commits: ["ce34fd1ade", "5a3fb946d8", "bbfc0c8ee3", "3d3ee1d9b4", "242d671fa9", "1180d8f383", "ce30be9781"]
---

## What changed
- `Plugin#getSLF4JLogger()` (`ce34fd1ade`) is a default method returning
  `org.slf4j.LoggerFactory.getLogger(getLogger().getName())`. `slf4j-api` 1.7.25 is on the API
  classpath.
- `com.destroystokyo.paper.utils.PaperPluginLogger` (`5a3fb946d8`) replaces Bukkit's `PluginLogger`
  for `JavaPlugin`. It is registered early, by the class loader, and logs "Ignoring attempt to change
  parent of plugin logger" instead of letting a plugin re-parent it (the original reason: plugins
  such as Essentials changed it).
- `bbfc0c8ee3`: the logger name uses the plugin's `prefix` from `plugin.yml` if set, so the server's
  Log4j configuration can match it.
- `3d3ee1d9b4` and `242d671fa9`: the logger is created through
  `PaperPluginLogger.getLogger(PluginDescriptionFile)`, which reuses an already registered logger of the
  same name, so logger instances keep working across `/reload`. `JavaPlugin` only creates its own
  logger if the class loader has not already set one.
- `1180d8f383`, `ce30be9781` touched these patches during upstream updates and license headers only.

## Before
Plugins that used SLF4J-based libraries had to shade and configure a binding themselves. Plugins
calling `getLogger().setParent(...)` could break log output for others.

## Now
```java
// org.bukkit.plugin.Plugin
default org.slf4j.Logger getSLF4JLogger();
```

## How to use
```java
public final class MyPlugin extends JavaPlugin {
    @Override
    public void onEnable() {
        org.slf4j.Logger log = getSLF4JLogger();
        log.info("Loaded {} homes in {} ms", homes.size(), elapsed);
    }
}
```

## Migration
`JavaPlugin`'s logger is no longer an `org.bukkit.plugin.PluginLogger`. Code that casts
`getLogger()` to `PluginLogger` must use `java.util.logging.Logger` instead.
