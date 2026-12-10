---
title: "You can run commands with a sender that captures their output"
summary: "Server#createCommandSender(Consumer<Component>) returns a CommandSender with console permissions whose chat feedback is passed to your listener."
version: "1.18.1"
build: 184
date: 2022-02-03
type: added
breaking: false
areas: [commands, text]
classes:
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: [7432]
commits: ["9940bcabcc"]
---

## What changed
`Bukkit.createCommandSender(...)` / `Server#createCommandSender(...)` create a special
`CommandSender` that redirects command feedback (chat messages sent to the sender) to a listener.
The javadoc states it has the same effective permissions as `getConsoleSender()`.

## Before
Capturing the output of a command meant implementing or proxying a `CommandSender` yourself.

## Now
```java
public static CommandSender createCommandSender(Consumer<? super Component> feedback);
```

## How to use
```java
List<Component> output = new ArrayList<>();
CommandSender capturing = Bukkit.createCommandSender(output::add);
Bukkit.dispatchCommand(capturing, "data get entity " + player.getName() + " Health");
// output now holds the command's feedback messages
output.forEach(line -> admin.sendMessage(line));
```
