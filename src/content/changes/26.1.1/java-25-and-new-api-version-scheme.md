---
title: "Paper 26.1 requires Java 25 and publishes the API as <version>.build.<n>-<channel>"
summary: "With Minecraft's switch to year-based version numbers, paper-api moved from 1.21.11-R0.1-SNAPSHOT to artifacts such as 26.1.1.build.29-alpha in the releases repository, and is compiled for Java 25."
version: "26.1.1"
date: 2026-04-03
type: changed
breaking: true
areas: [plugins, misc]
classes: []
prs: []
commits: ["28f8027abb", "980122193f"]
---

## What changed
Minecraft dropped the `1.x.y` scheme after 1.21.11; the next release is 26.1 (year 2026, first
drop), with hotfixes 26.1.1 and 26.1.2. Paper followed with two changes plugin developers have to
act on.

**Artifact versions.** The commit "Implement new version schema" (`980122193f`) changed how
`paper-api` is versioned and published:

- CI builds are published as `<mcVersion>.build.<buildNumber>-<channel>`, for example
  `26.1.1.build.29-alpha` or `26.1.2.build.74-stable`. The channel (`alpha`, `beta`, `stable`) comes
  from a new `channel` Gradle property, which also sets the build channel on PaperMC's downloads.
- Local builds are versioned `<mcVersion>.local-SNAPSHOT`.
- Artifacts are published to Paper's releases repository instead of the snapshots repository. The
  public `https://repo.papermc.io/repository/maven-public/` repository serves both.
- The `1.21.11-R0.1-SNAPSHOT` style no longer exists for 26.x.

**Java 25.** The 26.1 update raised the Java toolchain and `--release` target from 21 to 25. The
API classes are compiled to class file version 69 (Java 25), so plugins must compile with JDK 25
and servers must run on Java 25.

The `api-version` value for `plugin.yml` / `paper-plugin.yml` follows the Minecraft version
(`26.1.1`, `26.1.2`).

## Before
```kotlin
dependencies {
    compileOnly("io.papermc.paper:paper-api:1.21.11-R0.1-SNAPSHOT")
}
java { toolchain.languageVersion.set(JavaLanguageVersion.of(21)) }
```

## Now
Pin a build, or use a dynamic version that picks the newest build of a Minecraft version (this is
the form Paper's README shows):

```kotlin
repositories {
    maven("https://repo.papermc.io/repository/maven-public/")
}

dependencies {
    compileOnly("io.papermc.paper:paper-api:26.1.2.build.+")
}

java {
    toolchain.languageVersion.set(JavaLanguageVersion.of(25))
}
```

Maven uses a version range: `<version>[26.1.2.build,)</version>`.

## Migration
- Update the dependency version string; `-R0.1-SNAPSHOT` versions are not published for 26.x.
- Switch your toolchain to Java 25.
- Set `api-version: '26.1.1'` (or later) in your plugin descriptor when you start using 26.1 API.
