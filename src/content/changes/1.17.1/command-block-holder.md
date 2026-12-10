---
title: "Command blocks and command minecarts share a CommandBlockHolder API"
summary: "CommandBlock and CommandMinecart now implement io.papermc.paper.command.CommandBlockHolder, which exposes the command, the last output as a Component and the success count; CommandBlock#name() replaces the String name methods."
version: "1.17.1"
build: 288
date: 2021-09-30
type: added
breaking: false
areas: [commands, blocks, entities, text]
classes:
  - io.papermc.paper.command.CommandBlockHolder
  - org.bukkit.block.CommandBlock
  - org.bukkit.entity.minecart.CommandMinecart
prs: [5746]
commits: ["425edfa5d7"]
---

## What changed
A new interface `io.papermc.paper.command.CommandBlockHolder` collects what command blocks and command
block minecarts have in common. Both `org.bukkit.block.CommandBlock` and
`org.bukkit.entity.minecart.CommandMinecart` implement it.

`CommandBlock` also gained Adventure name methods; `getName()` and `setName(String)` are deprecated.

## Before
The output text ("last output") and the success count (what a comparator reads) were not
accessible, and the command had to be read through two unrelated APIs.

## Now
```java
public interface CommandBlockHolder {
    @NotNull String getCommand();
    void setCommand(@Nullable String command);
    @NotNull Component lastOutput();
    void lastOutput(@Nullable Component lastOutput);
    int getSuccessCount();
    void setSuccessCount(int successCount);
}

// CommandBlock
@NotNull Component name();
void name(@Nullable Component name);
```

## How to use
```java
if (block.getState() instanceof CommandBlock commandBlock) {
    plugin.getLogger().info(commandBlock.getCommand() + " -> "
        + PlainTextComponentSerializer.plainText().serialize(commandBlock.lastOutput())
        + " (successes: " + commandBlock.getSuccessCount() + ")");
}
```

## Migration
`CommandBlock#getName()` → `name()`, `setName(String)` → `name(Component)`.
