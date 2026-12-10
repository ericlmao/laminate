---
title: "The /version update check can now be replaced through UnsafeValues"
summary: "Update checking for /version moved out of the API into a VersionFetcher interface that the server implementation (or a fork) supplies via UnsafeValues#getVersionFetcher()."
version: "1.14.1"
build: 49
date: 2019-05-27
type: changed
breaking: true
areas: [commands, misc]
classes:
  - com.destroystokyo.paper.util.VersionFetcher
  - org.bukkit.UnsafeValues
  - org.bukkit.command.defaults.VersionCommand
commits: ["70ce6ce831"]
---

## What changed

The logic that checks whether the server is up to date used to live inside the API's
`VersionCommand`: it parsed the version string, queried the Paper CI and the GitHub compare API,
and also tracked the previous server version through `com.destroystokyo.paper.VersionHistoryManager`.
All of that moved to the server implementation. The API now only defines how `/version` asks for
the message.

## Before

`VersionCommand` contained hard-coded Jenkins and GitHub lookups. Forks had to patch the API to
change them. `com.destroystokyo.paper.VersionHistoryManager` was part of the API.

## Now

```java
package com.destroystokyo.paper.util;

public interface VersionFetcher {
    long getCacheTime();                                   // ms; negative = never cache
    @NotNull String getVersionMessage(@NotNull String serverVersion); // may contain \n
}
```

`UnsafeValues` gained `default VersionFetcher getVersionFetcher()`, which returns a dummy fetcher
that logs a warning. The Paper server overrides it. `/version` calls the fetcher on a separate
thread, caches the result for `getCacheTime()` milliseconds and sends each line of the message
(split on `\n`) separately.

## Migration

- `com.destroystokyo.paper.VersionHistoryManager` is no longer in the API. Plugins that read the
  previous server version through it must stop doing so.
- Regular plugins do not need to do anything; this mainly matters for server forks.
