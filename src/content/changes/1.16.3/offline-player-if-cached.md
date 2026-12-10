---
title: "You can now look up an offline player by name without a blocking web request"
summary: "Server#getOfflinePlayerIfCached(String) returns the OfflinePlayer for a name only if the server already knows it (online, or in the user cache), and null otherwise, without contacting Mojang."
version: "1.16.3"
build: 253
date: 2020-11-01
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.Server
  - org.bukkit.Bukkit
commits: ["4bcebab167"]
---

## What changed

`Bukkit.getOfflinePlayer(String name)` is deprecated upstream because, for unknown names, it may
make a blocking request to Mojang's API to resolve the UUID. Calling it on the main thread can
freeze the server. Paper adds a lookup that never does that.

## Before

```java
OfflinePlayer target = Bukkit.getOfflinePlayer(args[0]); // may block on a web request
```

## Now

```java
// org.bukkit.Server / org.bukkit.Bukkit
@Nullable OfflinePlayer getOfflinePlayerIfCached(@NotNull String name);
```

Returns `null` if the player is neither online nor in the server's cache.

## How to use

```java
OfflinePlayer target = Bukkit.getOfflinePlayerIfCached(args[0]);
if (target == null) {
    sender.sendMessage("That player has never joined this server.");
    return true;
}
sender.sendMessage(target.getName() + " last played " + new Date(target.getLastPlayed()));
```
