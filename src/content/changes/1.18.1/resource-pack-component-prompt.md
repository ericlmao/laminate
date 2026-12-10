---
title: "Resource pack prompts accept Components in the byte[] hash overloads"
summary: "Player#setResourcePack(String, byte[], Component) and (String, byte[], Component, boolean force) were added; the String-prompt variants from upstream are deprecated."
version: "1.18.1"
build: 95
date: 2021-12-22
type: added
breaking: false
areas: [players, network, text]
classes:
  - org.bukkit.entity.Player
prs: [7500]
commits: ["26fbb02aae", "04a337af59"]
---

## What changed
Bukkit 1.18.1 added resource pack overloads that take the SHA-1 hash as `byte[]`, a `String` prompt
and a `force` flag. Paper adds Adventure versions of them and deprecates the `String` prompt ones
(#7500):

```java
default void setResourcePack(@NotNull String url, byte @Nullable [] hash, @Nullable Component prompt);
void setResourcePack(@NotNull String url, byte @Nullable [] hash, @Nullable Component prompt, boolean force);

@Deprecated void setResourcePack(String url, byte[] hash, String prompt);
@Deprecated void setResourcePack(String url, byte[] hash, String prompt, boolean force);
```
The three-argument overload calls the four-argument one with `force = false`.

## Before
Paper 1.17.1 offered `setResourcePack(String url, String hash, boolean required, Component prompt)`
with a hex string hash. Upstream's `byte[]` variants only took a legacy `String` prompt.

## Now
Per the javadoc: `hash` must be 20 bytes (the raw SHA-1) and the client uses it to apply a cached copy
without downloading; with `force = true` the client is disconnected if the player declines the pack;
when no hash is given the request is sent with an empty hash, which newer clients may not handle
correctly.

## How to use
```java
byte[] sha1 = HexFormat.of().parseHex("2fd4e1c67a2d28fced849ee1bb76e7391b93eb12");
player.setResourcePack("https://example.com/pack.zip", sha1,
    Component.text("Required for custom items", NamedTextColor.GOLD), true);
```

## Migration
Replace the `String` prompt with a `Component`, for example
`LegacyComponentSerializer.legacySection().deserialize(prompt)` if you already have a legacy string.
