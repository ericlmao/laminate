---
title: "Paper's \"close class loader on disable\" methods are deprecated"
summary: "PluginManager#disablePlugin(Plugin, boolean), PluginLoader#disablePlugin(Plugin, boolean) and SimplePluginManager#disablePlugins(boolean) are deprecated for removal because upstream now always closes the plugin class loader."
version: "1.17.1"
build: 312
date: 2021-10-07
type: deprecated
breaking: false
areas: [plugins]
classes:
  - org.bukkit.plugin.PluginManager
  - org.bukkit.plugin.PluginLoader
  - org.bukkit.plugin.SimplePluginManager
  - org.bukkit.plugin.java.JavaPluginLoader
prs: [6737]
commits: ["8e661c6b6e"]
---

## What changed
Paper used to add a `boolean closeClassloader` parameter to plugin disabling so that plugin
managers (PlugMan and similar) could close the `PluginClassLoader` and release the jar. Bukkit now
closes the class loader on every disable, so the extra overloads are obsolete:

- `PluginManager#disablePlugin(Plugin, boolean)` is now a `default` method that calls
  `disablePlugin(Plugin)`, marked `@Deprecated(forRemoval = true)`.
- `PluginLoader#disablePlugin(Plugin, boolean)` is deprecated for removal.
- `SimplePluginManager#disablePlugins(boolean)` now calls `disablePlugins()` and is deprecated for
  removal. The `JavaPluginLoader` and `SimplePluginManager` overrides of `disablePlugin(Plugin,
  boolean)` were removed (the interface default is used).
- Errors while closing a class loader are now logged with the exception.

## Before
```java
Bukkit.getPluginManager().disablePlugin(plugin, true); // close the class loader too
```

## Now
```java
Bukkit.getPluginManager().disablePlugin(plugin); // always closes the class loader
```

## Migration
Call the one-argument `disablePlugin(Plugin)`.
