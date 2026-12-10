---
title: "You can now list data packs and enable or disable them"
summary: "Bukkit.getDatapackManager() returns a DatapackManager listing every known data pack with its name, compatibility and enabled state; Datapack#setEnabled(boolean) turns packs on or off."
version: "1.16.5"
build: 685
date: 2021-05-16
type: added
breaking: false
areas: [datapacks]
classes:
  - io.papermc.paper.datapack.DatapackManager
  - io.papermc.paper.datapack.Datapack
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [5653, 5662]
commits: ["c639a52a69", "6ecbe57765"]
---

## What changed

Data packs could only be managed with `/datapack`. Paper adds a small API for the same operations.

## Before

`Bukkit.dispatchCommand(Bukkit.getConsoleSender(), "datapack enable \"file/mypack\"")` and parsing
command output.

## Now

```java
// org.bukkit.Server / org.bukkit.Bukkit
@NotNull io.papermc.paper.datapack.DatapackManager getDatapackManager();

// io.papermc.paper.datapack.DatapackManager
@NonNull Collection<Datapack> getPacks();
@NonNull Collection<Datapack> getEnabledPacks();

// io.papermc.paper.datapack.Datapack
@NonNull String getName();                    // e.g. "vanilla", "file/mypack"
@NonNull Datapack.Compatibility getCompatibility(); // TOO_OLD, TOO_NEW, COMPATIBLE
boolean isEnabled();
void setEnabled(boolean enabled);
```

The API was first added in package `io.papermc.paper.resource` (c639a52a69) and moved to
`io.papermc.paper.datapack` one build later (6ecbe57765). Use the `datapack` package.

## How to use

```java
for (Datapack pack : Bukkit.getDatapackManager().getPacks()) {
    if (pack.getName().equals("file/halloween") && !pack.isEnabled()) {
        pack.setEnabled(true);
    }
}
```
