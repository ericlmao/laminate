---
title: "You can now read an offline player's persistent data container"
summary: "OfflinePlayer#getPersistentDataContainer() returns a read-only view of the player's saved PDC, loaded from their player data file."
version: "1.21.1"
build: 121
date: 2024-10-12
type: added
breaking: false
areas: [players, persistence]
classes:
  - org.bukkit.OfflinePlayer
  - io.papermc.paper.persistence.PersistentDataContainerView
prs: [8117]
commits: ["b16c0ae023"]
---

## What changed
`OfflinePlayer` now implements `PersistentDataViewHolder`. Plugins that store per-player data in
the player's PDC can read it while the player is offline, without a separate database.

## Before
A player's PDC could only be read through `Player`, so only while they were online. Reading it
offline meant parsing `world/playerdata/<uuid>.dat` yourself.

## Now
`PersistentDataContainerView OfflinePlayer#getPersistentDataContainer()`: a read-only view.
Writing still requires the online `Player`.

## How to use
```java
NamespacedKey kills = new NamespacedKey(plugin, "kills");
OfflinePlayer target = Bukkit.getOfflinePlayer(uuid);
int value = target.getPersistentDataContainer().getOrDefault(kills, PersistentDataType.INTEGER, 0);
sender.sendMessage(Component.text(target.getName() + " has " + value + " kills"));
```
For a player who is not online the view wraps the data on disk, so this method and queries on
the view may block on file IO (the javadoc advises caution). Avoid reading many offline players
on the main thread.
