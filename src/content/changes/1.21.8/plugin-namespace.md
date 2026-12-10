---
title: "Plugins and plugin metadata now expose their key namespace"
summary: "Plugin and PluginMeta implement Adventure's Namespaced, so plugin.namespace() returns the lowercase namespace used by new NamespacedKey(plugin, ...)."
version: "1.21.8"
build: 10
date: 2025-07-21
type: added
breaking: false
areas: [plugins]
classes:
  - org.bukkit.plugin.Plugin
  - org.bukkit.plugin.PluginBase
  - io.papermc.paper.plugin.configuration.PluginMeta
  - org.bukkit.NamespacedKey
prs: [12867]
commits: ["c8a8c0ef89"]
---

## What changed
`new NamespacedKey(plugin, "value")` used the lowercased plugin name as namespace, but that rule
was not available anywhere else, so code that built Adventure `Key`s for a plugin repeated it.

## Now
- `org.bukkit.plugin.Plugin` and `PluginMeta` extend `net.kyori.adventure.key.Namespaced`.
- `PluginMeta#namespace()` defaults to `getName().toLowerCase(Locale.ROOT)`; `PluginBase#namespace()`
  returns the plugin meta's namespace.
- `NamespacedKey(Plugin, String)` uses `plugin.namespace()`.

## How to use
```java
Key key = Key.key(plugin.namespace(), "spawn_menu");
// same namespace as new NamespacedKey(plugin, "spawn_menu")
```
