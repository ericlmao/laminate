---
title: "You can now react to unknown commands and change the error message"
summary: "UnknownCommandEvent fires when a sender runs a command that does not exist, and lets plugins replace or hide the \"Unknown command\" message."
version: "1.12"
build: 1127
date: 2017-06-18
type: added
breaking: false
areas: [commands, events]
classes:
  - org.bukkit.event.command.UnknownCommandEvent
prs: [746]
commits: ["a88fd61a23"]
---

## What changed
`org.bukkit.event.command.UnknownCommandEvent` is called when a player or the console executes a
command that is not registered. It exposes the sender, the full command line and the message that
will be sent back. The message can be changed or set to `null` to send nothing.

## Before
The "Unknown command" text came from `spigot.yml` and was the same for everyone. Plugins that wanted
"did you mean ...?" suggestions had to intercept `PlayerCommandPreprocessEvent` and check the command
map themselves.

## Now
```java
public CommandSender getSender();
public String getCommandLine();
@Nullable public String getMessage();
public void setMessage(String message); // null = send no message
```
The event is synchronous (`super(false)`).

## How to use
```java
@EventHandler
public void onUnknown(UnknownCommandEvent event) {
    String label = event.getCommandLine().split(" ")[0];
    event.setMessage(ChatColor.RED + "No command named /" + label + ". Try /help.");
}
```
