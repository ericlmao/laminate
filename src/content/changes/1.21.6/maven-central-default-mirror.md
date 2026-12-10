---
title: "Plugin library loading no longer uses Maven Central directly"
summary: "MavenLibraryResolver.MAVEN_CENTRAL_DEFAULT_MIRROR points to a Google-hosted Maven Central mirror (overridable with PAPER_DEFAULT_CENTRAL_REPOSITORY), the legacy plugin.yml libraries loader uses it, and adding repo1.maven.org as a repository logs a warning."
version: "1.21.6"
build: 10
date: 2025-06-18
type: changed
breaking: false
areas: [plugins]
classes:
  - io.papermc.paper.plugin.loader.library.impl.MavenLibraryResolver
  - org.bukkit.plugin.java.LibraryLoader
prs: [12689]
commits: ["5613ed6dfb", "62b7f86dae"]
---

## What changed
Paper servers downloading plugin libraries straight from Maven Central caused rate limiting, and
Maven Central's terms forbid use as a CDN. Library downloads now go through a mirror by default.

## Before
```java
resolver.addRepository(new RemoteRepository.Builder("central", "default", "https://repo1.maven.org/maven2/").build());
```

## Now
- `public static final String MavenLibraryResolver.MAVEN_CENTRAL_DEFAULT_MIRROR`: the value of
  the `PAPER_DEFAULT_CENTRAL_REPOSITORY` environment variable, else the
  `org.bukkit.plugin.java.LibraryLoader.centralURL` system property, else
  `https://maven-central.storage-download.googleapis.com/maven2`.
- The legacy `LibraryLoader` (for `libraries:` in `plugin.yml`) uses the same mirror.
- `MavenLibraryResolver#addRepository` logs a warning with a stack trace when the URL starts with
  `repo1.maven.org/maven2` or `repo.maven.apache.org/maven2` (http or https).

## How to use
```java
public final class MyLoader implements PluginLoader {
    @Override
    public void classloader(PluginClasspathBuilder classpathBuilder) {
        MavenLibraryResolver resolver = new MavenLibraryResolver();
        resolver.addRepository(new RemoteRepository.Builder("central", "default",
            MavenLibraryResolver.MAVEN_CENTRAL_DEFAULT_MIRROR).build());
        resolver.addDependency(new Dependency(new DefaultArtifact("com.github.ben-manes.caffeine:caffeine:3.2.0"), null));
        classpathBuilder.addLibrary(resolver);
    }
}
```

## Migration
Replace hard-coded Maven Central URLs in your `PluginLoader` with `MAVEN_CENTRAL_DEFAULT_MIRROR`.
The 1.21.4 line received the same constant in a later backport; it is not in 1.21.5.
