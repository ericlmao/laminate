---
title: "You can now read recent tick times, MSPT and whether the server is stopping"
summary: "Server#getTickTimes(), Server#getAverageTickTime(), Server#isStopping() and Server#getMinecraftVersion() were added, together with the /mspt command."
version: "1.15.2"
build: 170
date: 2020-04-11
type: added
breaking: false
areas: [misc, plugins]
classes:
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [3102, 3129, 3274]
commits: ["588b62e47b", "11de41c777", "4d20537e6e"]
---

## What changed

Paper already had `Server#getTPS()`. This release adds raw tick durations and the average
milliseconds per tick (MSPT), a flag for shutdown, and the plain Minecraft version string. The
server also gets a `/mspt` command.

## Before

MSPT and tick samples were only available by reflecting into the NMS `MinecraftServer`. Detecting
shutdown in `onDisable` versus a plugin reload, or reading "1.15.2" without parsing
`Bukkit.getVersion()`, required string parsing or reflection.

## Now

```java
// org.bukkit.Server (static mirrors on org.bukkit.Bukkit)
@NotNull long[] getTickTimes();   // sample of recent tick durations, in nanoseconds
double getAverageTickTime();      // average tick duration, in milliseconds
boolean isStopping();             // true while the server is shutting down
@NotNull String getMinecraftVersion(); // e.g. "1.15.2"
```

## How to use

```java
@Override
public void onDisable() {
    if (!Bukkit.isStopping()) {
        getLogger().warning("Disabled while the server keeps running (reload or plugin manager)");
    }
}

getCommand("lag").setExecutor((sender, cmd, label, args) -> {
    sender.sendMessage(String.format("MSPT: %.2f ms, TPS: %.2f",
        Bukkit.getAverageTickTime(), Bukkit.getTPS()[0]));
    return true;
});
```
