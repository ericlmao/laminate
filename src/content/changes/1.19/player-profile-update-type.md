---
title: "PlayerProfile#update() returns Paper's PlayerProfile type"
summary: "Paper's com.destroystokyo.paper.profile.PlayerProfile now overrides update() to return CompletableFuture<PlayerProfile> of the Paper type, so the result no longer needs a cast."
version: "1.19"
build: 66
date: 2022-07-19
type: changed
breaking: false
areas: [players]
classes:
  - com.destroystokyo.paper.profile.PlayerProfile
  - org.bukkit.profile.PlayerProfile
prs: [8120]
commits: ["b7faa655cb"]
---

## What changed
Bukkit's `org.bukkit.profile.PlayerProfile#update()` returns a future of the Bukkit profile type.
Paper's `com.destroystokyo.paper.profile.PlayerProfile` extends that interface, so calling `update()`
on a Paper profile gave you a `CompletableFuture<org.bukkit.profile.PlayerProfile>` and you had to
cast the result to use Paper methods such as `getProperties()`.

## Now
- `org.bukkit.profile.PlayerProfile#update()` is declared as
  `CompletableFuture<? extends PlayerProfile> update()`.
- `com.destroystokyo.paper.profile.PlayerProfile` overrides it as
  `@NotNull CompletableFuture<com.destroystokyo.paper.profile.PlayerProfile> update()`.

The method produces a new, completed profile (name, UUID, textures) without changing the original.
It may contact Mojang on another thread, so do not block the main thread on the future.

## How to use
```java
PlayerProfile profile = Bukkit.createProfile(uuid); // com.destroystokyo.paper.profile.PlayerProfile
profile.update().thenAcceptAsync(updated -> {
    for (ProfileProperty property : updated.getProperties()) {
        getLogger().info(property.getName());
    }
}, runnable -> Bukkit.getScheduler().runTask(plugin, runnable));
```

## Migration
Code that stored the result of `org.bukkit.profile.PlayerProfile#update()` in a
`CompletableFuture<PlayerProfile>` variable must use `CompletableFuture<? extends PlayerProfile>`
(or the Paper profile type) after this change.
