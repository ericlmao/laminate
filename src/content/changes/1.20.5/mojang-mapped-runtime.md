---
title: "The server now runs with Mojang mappings and remaps Spigot-mapped plugins on load"
summary: "From 1.20.5 Paper runs Mojang-mapped at runtime without the versioned CraftBukkit package; plugins and their library-loader dependencies that use Spigot-mapped internals are remapped automatically when the server starts."
version: "1.20.5"
build: 18
date: 2024-04-28
type: changed
breaking: true
areas: [plugins, misc]
classes:
  - org.bukkit.plugin.java.LibraryLoader
prs: [10608, 10610, 10612]
commits: ["7f2d5315fd", "05308fc299", "380c4d2313"]
---

## What changed
Before 1.20.5 the Paper server jar used Spigot's obfuscated/Spigot-mapped names for Minecraft
internals, and CraftBukkit classes lived in a versioned package such as
`org.bukkit.craftbukkit.v1_20_R3`. From 1.20.5:

- The server runs with **Mojang mappings** (`net.minecraft.server.level.ServerPlayer` instead of
  `EntityPlayer`), and the CraftBukkit package is no longer relocated, so classes live in plain
  `org.bukkit.craftbukkit`.
- On startup Paper remaps plugin jars that use Spigot-mapped internals to Mojang names and caches
  the result in `plugins/.paper-remapped/`.
- Libraries downloaded through the `libraries:` section of `plugin.yml` are remapped and have their
  reflection rewritten too. For this, `LibraryLoader` gained two public static hooks used by the
  server: `LIBRARY_LOADER_FACTORY` and `REMAPPER` (PRs 10608, 10610).

A plugin declares which mappings it was compiled against with the
`paperweight-mappings-namespace` attribute in its jar manifest. Valid values are `mojang`,
`mojang+yarn` and `spigot`; since build 22 an unknown value makes loading fail instead of
silently being treated as `spigot` (PR 10612).

## Before
Plugins that used NMS compiled against Spigot-mapped (reobfuscated) jars and often built class
names from the package version:

```java
String version = Bukkit.getServer().getClass().getPackage().getName().split("\\.")[3]; // v1_20_R3
Class<?> craftPlayer = Class.forName("org.bukkit.craftbukkit." + version + ".entity.CraftPlayer");
```

## Now
Plugins that only use the Bukkit/Paper API are unaffected. Plugins that use internals can ship a
Mojang-mapped jar and skip remapping entirely by declaring the namespace in the jar manifest:

```kotlin
// build.gradle.kts
tasks.jar {
    manifest {
        attributes["paperweight-mappings-namespace"] = "mojang"
    }
}
```

Reflection must not assume a version segment in the CraftBukkit package:

```java
Class<?> craftPlayer = Class.forName("org.bukkit.craftbukkit.entity.CraftPlayer");
```

## Migration
- Stop parsing the CraftBukkit package version; it is not present at runtime on 1.20.5+.
- Reflection that looks up Minecraft members by Spigot names only works if the plugin jar is
  remapped. Prefer shipping a Mojang-mapped jar with `paperweight-mappings-namespace: mojang`.
- Check that any `paperweight-mappings-namespace` value in your manifest is spelled exactly as one
  of the three known namespaces.
