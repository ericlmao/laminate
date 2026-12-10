---
title: "ServerBuildInfo exposes the server brand, Minecraft version and build number"
summary: "ServerBuildInfo.buildInfo() returns structured build information (brand, Minecraft version id and name, build number, build time, git branch and commit) instead of parsing Bukkit.getVersion()."
version: "1.20.6"
build: 79
date: 2024-05-16
type: added
breaking: false
areas: [misc, plugins]
classes:
  - io.papermc.paper.ServerBuildInfo
prs: [10729]
commits: ["f17519338b"]
---

## What changed
Plugins that need to know which server they run on (for update checks, feature toggles or support
logs) no longer have to parse version strings.

## Before
```java
String version = Bukkit.getVersion(); // "git-Paper-79 (MC: 1.20.6)"
```
The format was not guaranteed and differed between forks.

## Now
`io.papermc.paper.ServerBuildInfo`:
- `static ServerBuildInfo buildInfo()`
- `Key brandId()`, `String brandName()`, `boolean isBrandCompatible(Key brandId)`, and the
  constant `BRAND_PAPER_ID`
- `String minecraftVersionId()`, `String minecraftVersionName()`
- `OptionalInt buildNumber()`, `Instant buildTime()`
- `Optional<String> gitBranch()`, `Optional<String> gitCommit()`
- `String asString(ServerBuildInfo.StringRepresentation)`

## How to use
```java
ServerBuildInfo info = ServerBuildInfo.buildInfo();
getLogger().info("Running on " + info.brandName() + " " + info.minecraftVersionName()
    + " build " + info.buildNumber().orElse(-1));
if (!info.isBrandCompatible(ServerBuildInfo.BRAND_PAPER_ID)) {
    getLogger().warning("This plugin is only tested on Paper");
}
```
