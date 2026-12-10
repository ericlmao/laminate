---
title: "The BungeeCord chat API is now visibly deprecated"
summary: "paper-api now depends on a deprecated build of bungeecord-chat, so using BungeeCord chat classes such as BaseComponent and TextComponent triggers deprecation warnings."
version: "1.18.2"
build: 223
date: 2022-03-04
type: deprecated
breaking: false
areas: [text]
classes: []
prs: [7539]
commits: ["6d4784392d"]
---

## What changed
Paper's API dependency changed from `net.md-5:bungeecord-chat:1.16-R0.4` to
`net.md-5:bungeecord-chat:1.16-R0.4-deprecated+build.6`. The PR explains the goal: "make it clear
that the bungee chat API as a whole is deprecated, rather than just the methods accepting bungee chat
types". The javadoc no longer links to the BungeeCord chat docs.

## Before
Only Paper methods that accepted BungeeCord types (for example `Player#sendMessage(BaseComponent...)`
and `spigot()` methods) were marked deprecated; using `net.md_5.bungee.api.chat.TextComponent` itself
produced no warning.

## Now
Referencing BungeeCord chat classes produces deprecation warnings at compile time. Nothing changes at
runtime.

## Migration
Use Adventure:

```java
// Before
player.spigot().sendMessage(new TextComponent(net.md_5.bungee.api.ChatColor.GREEN + "Saved"));

// Now
player.sendMessage(Component.text("Saved", NamedTextColor.GREEN));
```
