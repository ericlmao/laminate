---
title: "Bukkit plugins can now use Paper's PluginLoader to load libraries"
summary: "Setting paper-plugin-loader in plugin.yml lets a regular Bukkit plugin add libraries through Paper's PluginLoader API (for example from a custom Maven repository) without becoming a Paper plugin."
version: "1.20.6"
build: 95
date: 2024-05-23
type: added
breaking: false
areas: [plugins]
classes:
  - io.papermc.paper.plugin.loader.PluginLoader
  - org.bukkit.plugin.PluginDescriptionFile
prs: [10758]
commits: ["5e7b65a9a9"]
---

## What changed
Paper's `PluginLoader` classpath API was previously only available to Paper plugins
(`paper-plugin.yml`). Bukkit plugins (`plugin.yml`) can now use it too, without the other
behaviour changes that come with switching to a Paper plugin.

## Before
A `plugin.yml` plugin could only download libraries from Maven Central with the `libraries:`
list, or had to shade them.

## Now
Two new `plugin.yml` keys:

- `paper-plugin-loader`: fully qualified name of a class implementing
  `io.papermc.paper.plugin.loader.PluginLoader`. Its `classloader(PluginClasspathBuilder)` method
  adds libraries to the plugin's classpath.
- `paper-skip-libraries: true`: ignore the `libraries:` list on Paper (by default both the list and
  the loader contribute libraries). This lets the same jar use `libraries:` on Spigot and the
  loader on Paper.

`PluginDescriptionFile#getPaperPluginLoader()` returns the configured class name (marked internal).

## How to use
```yaml
# plugin.yml
name: ExamplePlugin
main: com.example.ExamplePlugin
version: 1.0
api-version: '1.20.6'
paper-plugin-loader: com.example.ExampleLoader
paper-skip-libraries: true
libraries:
  - com.github.ben-manes.caffeine:caffeine:3.1.8
```

```java
public final class ExampleLoader implements PluginLoader {
    @Override
    public void classloader(PluginClasspathBuilder classpathBuilder) {
        MavenLibraryResolver resolver = new MavenLibraryResolver();
        resolver.addRepository(new RemoteRepository.Builder(
            "central", "default", "https://repo.maven.apache.org/maven2/").build());
        resolver.addDependency(new Dependency(
            new DefaultArtifact("com.github.ben-manes.caffeine:caffeine:3.1.8"), null));
        classpathBuilder.addLibrary(resolver);
    }
}
```
