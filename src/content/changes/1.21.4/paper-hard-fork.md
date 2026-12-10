---
title: "Paper is now a hard fork: the API is developed in-tree and no longer follows Spigot"
summary: "From 1.21.4 build 20 Paper stopped applying patches on top of Spigot's Bukkit/CraftBukkit, moved the full API source into paper-api/, and made Gradle reject builds that put spigot-api or bukkit next to paper-api."
version: "1.21.4"
build: 20
date: 2024-12-11
type: changed
breaking: true
areas: [plugins, misc]
classes: []
commits: ["e479485578", "a18b1b7ef1"]
---

## What changed
Until December 2024, Paper was a set of patch files applied on top of Spigot's Bukkit, CraftBukkit
and Spigot repositories (pulled in as Git submodules). During 1.21.4 Paper became a hard fork. The
commit `e479485578` ("That's a really hard fork!") deleted the patch directories and the
`.gitmodules` file that pointed at `hub.spigotmc.org`, and the Bukkit/CraftBukkit/Paper histories
were merged into one repository. Builds 1 to 15 were still built from the old patch-based repository
(now `PaperMC/Paper-archive`); build 20 (2024-12-22) was the first built from the new one.

For plugin developers this means:

- **The API is developed in-tree.** All API sources, including the `org.bukkit` packages, now live as
  plain Java files under `paper-api/src/main/java`. Paper edits Bukkit classes directly instead of
  patching them, and the rest of 1.21.4 already shows the effect: dozens of cleanups to existing
  Bukkit API (new defaults, `forRemoval` deprecations, nullability annotations, removed
  `// Paper` markers).
- **Spigot API changes are no longer pulled in automatically.** The last upstream merge was
  "Updated Upstream (Bukkit/CraftBukkit/Spigot)" (#11702) on 2024-12-03, plus a CraftBukkit-only
  update on 2024-12-04. API that Spigot adds after that only appears in Paper if Paper adds it
  itself. Code written against the Spigot API of 1.21.4 and earlier keeps working, because the
  `org.bukkit` and `org.spigotmc` classes are still part of `paper-api`.
- **New repository layout.** `paper-api/` (the API), `paper-server/` (server sources plus patches
  against Minecraft only), `paper-api-generator/` (generates the `*Keys` classes; their output moved
  to `paper-api/src/generated/java` in #11977) and `test-plugin/`. History for 1.8 to 1.21.3 lives in
  the `PaperMC/Paper-archive` repository.
- **The Maven coordinates did not change.** Keep depending on
  `io.papermc.paper:paper-api:1.21.4-R0.1-SNAPSHOT` from `https://repo.papermc.io/repository/maven-public/`.
- **Gradle now refuses mixed API jars.** Commit `a18b1b7ef1` ("Add capabilities for old API
  coordinates") makes `paper-api` declare the Gradle capabilities of
  `com.destroystokyo.paper:paper-api`, `org.spigotmc:spigot-api` and `org.bukkit:bukkit` (it
  already declared the old `paper-mojangapi` coordinates). If one of those ends up on the same
  classpath as `paper-api`, usually as a transitive dependency of some library, Gradle stops with a
  capability conflict instead of silently compiling against two copies of the Bukkit API.

## Before
Spigot API additions reached Paper with each "Updated Upstream" commit. A project could end up with
`paper-api` and a transitive `spigot-api` on its compile classpath, and Gradle would build it
anyway with whichever duplicate class won.

## Now
Paper owns its API outright. With Gradle, a duplicate Bukkit API on the classpath is a resolution
error that names the conflicting capability, for example `org.spigotmc:spigot-api`.

## How to use
If Gradle reports a capability conflict, exclude the old API from the dependency that brings it in:

```kotlin
dependencies {
    compileOnly("io.papermc.paper:paper-api:1.21.4-R0.1-SNAPSHOT")
    compileOnly("com.example:some-library:1.0.0") {
        exclude(group = "org.spigotmc", module = "spigot-api")
        exclude(group = "org.bukkit", module = "bukkit")
    }
}
```

## Migration
- Maven builds are not affected by the capability check (it uses Gradle module metadata).
- If you used API that Spigot added after December 2024, it does not exist on Paper unless Paper
  added an equivalent. Check the Paper javadocs before relying on new Spigot-only methods.
- Links to Paper source files from before 1.21.4 point to `PaperMC/Paper-archive`.
