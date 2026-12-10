---
title: "Paper plugins: paper-plugin.yml, bootstrappers, loaders and runtime library resolution"
summary: "Paper 1.19.3 adds an experimental second plugin format: a paper-plugin.yml with a bootstrapper that runs before the server starts, a loader that builds the plugin's classpath (including Maven libraries), and isolated class loading."
version: "1.19.3"
build: 405
date: 2023-02-19
type: added
breaking: false
areas: [plugins]
classes:
  - io.papermc.paper.plugin.bootstrap.PluginBootstrap
  - io.papermc.paper.plugin.bootstrap.PluginProviderContext
  - io.papermc.paper.plugin.loader.PluginLoader
  - io.papermc.paper.plugin.loader.PluginClasspathBuilder
  - io.papermc.paper.plugin.loader.library.ClassPathLibrary
  - io.papermc.paper.plugin.loader.library.impl.MavenLibraryResolver
  - io.papermc.paper.plugin.loader.library.impl.JarLibrary
  - io.papermc.paper.plugin.configuration.PluginMeta
  - io.papermc.paper.plugin.PermissionManager
  - io.papermc.paper.plugin.provider.classloader.ConfiguredPluginClassLoader
  - org.bukkit.plugin.Plugin
  - org.bukkit.plugin.PluginManager
  - org.bukkit.plugin.PluginLoader
  - org.bukkit.plugin.java.JavaPlugin
  - org.bukkit.plugin.java.JavaPluginLoader
prs: [8108, 8866, 8873, 8888, 8921, 8902, 7934, 8938, 8619]
commits: ["841da90501", "0e4f2cc527", "8427c88987", "bb63a6156d", "16fc1a175e", "b670798876", "5cc78f2b6f", "4d7269e07c", "b2043f1c3a"]
---

## What changed
Paper rewrote how plugins are discovered and loaded, and added an optional new plugin format. A jar
that contains a `paper-plugin.yml` is a **Paper plugin**; a jar with only `plugin.yml` is loaded as
before. If a jar has both, `paper-plugin.yml` wins. At runtime both kinds are still `JavaPlugin`s.
Paper plugins are marked experimental in this release.

What Paper plugins can do that `plugin.yml` plugins cannot:
- a **bootstrapper** class that runs before the server (and its worlds) is created
- a **loader** class that builds the plugin's classpath in code, for example by resolving Maven
  libraries, instead of the static `libraries:` list
- isolated class loading: a Paper plugin only sees classes of plugins it depends on

They cannot target Minecraft versions before 1.19 and do not load on Spigot.

## Now
`paper-plugin.yml` (keys are lower-case with dashes; `name`, `version`, `main` and `api-version`
are required):

```yaml
name: Arena
version: 1.0.0
main: com.example.arena.ArenaPlugin
api-version: "1.19"
bootstrapper: com.example.arena.ArenaBootstrap
loader: com.example.arena.ArenaLoader
dependencies:
  - name: Vault
    required: false
```

Other keys: `load-before`, `load-after`, `provides`, `has-open-classloader`, `description`,
`authors`, `contributors`, `website`, `prefix`, `load`, and permissions.

New API:
- `io.papermc.paper.plugin.bootstrap.PluginBootstrap`: `void bootstrap(PluginProviderContext context)`
  and `default JavaPlugin createPlugin(PluginProviderContext context)` (override it to construct
  the main class yourself).
- `PluginProviderContext`: `PluginMeta getConfiguration()`, `Path getDataDirectory()`,
  `ComponentLogger getLogger()`.
- `io.papermc.paper.plugin.loader.PluginLoader`: `void classloader(PluginClasspathBuilder builder)`.
  `PluginClasspathBuilder#addLibrary(ClassPathLibrary)` with two implementations:
  `MavenLibraryResolver` (`addDependency(Dependency)`, `addRepository(RemoteRepository)`, Maven
  Resolver types, which the API now exposes) and `JarLibrary(Path)`.
- `io.papermc.paper.plugin.configuration.PluginMeta`: a read-only view of either file format
  (`getName()`, `getVersion()`, `getMainClass()`, `getPluginDependencies()`,
  `getLoadBeforePlugins()`, `getAPIVersion()`, ...). `Plugin#getPluginMeta()` and
  `JavaPlugin#getPluginMeta()` return it.
- `PluginManager#isTransitiveDependency(PluginMeta, PluginMeta)` and
  `PluginManager#overridePermissionManager(Plugin, PermissionManager)`.
- `ConfiguredPluginClassLoader` is the common interface of plugin class loaders;
  `JavaPlugin.getPlugin(Class)` and `getProvidingPlugin(Class)` now accept any of them (`bb63a6156d`).

## How to use
```java
public class ArenaLoader implements PluginLoader {
    @Override
    public void classloader(PluginClasspathBuilder classpathBuilder) {
        MavenLibraryResolver resolver = new MavenLibraryResolver();
        resolver.addRepository(new RemoteRepository.Builder(
                "central", "default", "https://repo1.maven.org/maven2/").build());
        resolver.addDependency(new Dependency(new DefaultArtifact("com.zaxxer:HikariCP:5.0.1"), null));
        classpathBuilder.addLibrary(resolver);
    }
}

public class ArenaBootstrap implements PluginBootstrap {
    @Override
    public void bootstrap(PluginProviderContext context) {
        context.getLogger().info("Bootstrapping {} before the server starts",
                context.getConfiguration().getName());
    }
}
```

## Migration
- `Plugin#getDescription()` and `JavaPlugin#getDescription()` are deprecated in favour of
  `getPluginMeta()`. `Plugin#getPluginLoader()` is deprecated for removal.
- `org.bukkit.plugin.PluginLoader`, `JavaPluginLoader`, `SimplePluginManager` and
  `PluginManager#registerInterface` are deprecated for removal: "The PluginLoader system will not
  function in the near future" (#8619, made before the first 1.19.3 build).
- `PluginManager#disablePlugin(Plugin, boolean)` was removed.
- Follow-up fixes inside 1.19.3: `16fc1a175e` changed `PluginProviderContext#getLogger()` from
  `java.util.logging.Logger` to `ComponentLogger` and removed `getSLF4JLogger()`; `8427c88987`
  redefined how cyclic dependencies are detected and reported; `b670798876` closes plugin jar files
  when their class loader closes; `4d7269e07c` added `ConfiguredPluginClassLoader#getGroup()` and
  fixed library lookup; `5cc78f2b6f` uses the plugin's configured log prefix when logging library
  loading; `0e4f2cc527` removed the internal `DummyBukkitPluginLoader`.
