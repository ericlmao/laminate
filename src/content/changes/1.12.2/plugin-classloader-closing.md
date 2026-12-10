---
title: "Plugin class loaders can now be closed when a plugin is disabled"
summary: "PluginManager and PluginLoader gain disablePlugin(Plugin, boolean closeClassloader); the server closes the jar's class loader on shutdown, reload and failed enables."
version: "1.12.2"
build: 1413
date: 2018-05-02
type: changed
breaking: false
areas: [plugins]
classes:
  - org.bukkit.plugin.PluginManager
  - org.bukkit.plugin.PluginLoader
  - org.bukkit.plugin.SimplePluginManager
  - org.bukkit.plugin.java.JavaPluginLoader
prs: []
commits: ["19dea1a6f7", "f022bc006f", "586435d325", "2c1d1ac456", "ac697484cf"]
---

## What changed
`19dea1a6f7` made `JavaPluginLoader` close a plugin's `PluginClassLoader` when the plugin is disabled,
so the jar file handle is released. `f022bc006f` (cleaned up in `586435d325`) narrowed this to explicit
requests: `disablePlugin(Plugin)` keeps the old behaviour, and the new
`disablePlugin(Plugin, boolean closeClassloader)` closes the loader when `true`. The server passes
`true` from `disablePlugins()` (shutdown and reload) and when enabling a plugin throws.

`2c1d1ac456` gave `PluginLoader#disablePlugin(Plugin, boolean)` a default implementation that calls
`disablePlugin(Plugin)`, so third-party `PluginLoader` implementations keep compiling.
`ac697484cf` routes the "failed to enable" path through `PluginManager#disablePlugin(plugin, true)`, so
plugins that fail to enable are fully cleaned up.

## Before
A disabled plugin's class loader, and with it the open jar file, stayed around until the server
stopped.

## Now
```java
// org.bukkit.plugin.PluginManager
void disablePlugin(Plugin plugin, boolean closeClassloader);

// org.bukkit.plugin.PluginLoader
default void disablePlugin(Plugin plugin, boolean closeClassloader); // calls disablePlugin(plugin)

// org.bukkit.plugin.SimplePluginManager
public void disablePlugins(boolean closeClassloaders);
```

## Migration
After a class loader is closed, the plugin's classes can no longer load new classes or resources.
Code that runs after `onDisable` (shutdown hooks, threads that outlive the plugin) must not load new
classes from the plugin jar.
