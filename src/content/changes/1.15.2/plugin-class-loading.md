---
title: "Plugin class loading is now thread-safe and prefers the plugin's own classes"
summary: "A plugin's class loader now looks in its own jar before other plugins' jars, JavaPluginLoader class lookups are thread-safe, and PluginClassLoader#toString() names the plugin."
version: "1.15.2"
build: 184
date: 2020-04-15
type: changed
breaking: true
areas: [plugins]
classes:
  - org.bukkit.plugin.java.JavaPluginLoader
  - org.bukkit.plugin.java.PluginClassLoader
prs: [3144]
commits: ["78871d07dc", "24d93aafa2", "9f8ae5cb61", "9254a80a1b", "d6eda567ff"]
---

## What changed

Three changes to how Bukkit loads plugin classes:

1. **Own classes first.** When a plugin's class loader is asked for a class, it now checks its own
   jar before the global cache of classes from other plugins. Before, if two plugins shaded the
   same library without relocating it, the first plugin to load a class "won" and the second
   plugin silently used the other plugin's copy, often a different version. Start the server with
   `-DPaper.DisableClassPrioritization=true` to get the old order. (9f8ae5cb61, 9254a80a1b)
2. **Thread safety.** `JavaPluginLoader` now takes a per-class-name read/write lock while loading,
   so plugins loading classes from async threads at the same time no longer race. (78871d07dc,
   with a follow-up fix for a null cache lookup in 24d93aafa2)
3. **Readable class loaders.** `PluginClassLoader#toString()` now returns
   `PluginClassLoader{plugin=..., pluginEnabled=..., url=...}`, which makes class loading errors and
   heap dumps easier to read. (d6eda567ff)

## Migration

If your plugin relied on loading a class from another plugin's jar while also shipping a class
with the same name, it now gets its own copy. Relocate shaded libraries (Maven Shade / Gradle
Shadow `relocate`) to avoid conflicts entirely.
