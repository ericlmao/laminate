---
title: "Plugins can log through Log4J, and SLF4J is on the compile classpath"
summary: "Plugin#getLog4JLogger() returns a Log4J logger named after the plugin, and slf4j-api is now an api dependency so Plugin#getSLF4JLogger() compiles without extra setup."
version: "1.17.1"
build: 148
date: 2021-08-02
type: added
breaking: false
areas: [plugins]
classes:
  - org.bukkit.plugin.Plugin
prs: [6288, 6343]
commits: ["a44f486694", "020f18aaa6"]
---

## What changed
Paper already offered `Plugin#getSLF4JLogger()`. This release adds a Log4J equivalent and fixes the
SLF4J dependency scope:

- `default org.apache.logging.log4j.Logger getLog4JLogger()` returns
  `LogManager.getLogger(getLogger().getName())`, the same name the plugin's JUL logger uses (#6288).
- `org.slf4j:slf4j-api` was promoted to an `api` dependency of `paper-api` (#6343), so the
  `org.slf4j.Logger` type returned by `getSLF4JLogger()` is visible when compiling.

## Before
slf4j-api reached `paper-api` only through another library's `implementation` dependency, which
does not expose it to consumers, so plugins calling `getSLF4JLogger()` had to add slf4j-api
themselves. Log4J users had to build a logger by name.

## Now
```java
default org.slf4j.Logger getSLF4JLogger();
default org.apache.logging.log4j.Logger getLog4JLogger();
```

## How to use
```java
@Override
public void onEnable() {
    getSLF4JLogger().info("Loaded {} arenas", arenas.size());
}
```

## Migration
`getLog4JLogger()` was deprecated again in [1.18.1](/laminate/changes/1.18.1/smaller-api-changes/)
in favour of `getSLF4JLogger()`; prefer SLF4J.
