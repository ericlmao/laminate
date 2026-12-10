---
title: "ChatColor is deprecated; String sendMessage methods are marked obsolete"
summary: "Paper deprecates org.bukkit.ChatColor in favour of Adventure, marks CommandSender#sendMessage(String) and Conversable#sendRawMessage(String) @ApiStatus.Obsolete, and deprecates the sendMessage overloads that take an ignored sender UUID."
version: "1.19.4"
build: 489
date: 2023-04-02
type: deprecated
breaking: false
areas: [text, commands]
classes:
  - org.bukkit.ChatColor
  - org.bukkit.command.CommandSender
  - org.bukkit.conversations.Conversable
prs: [9069]
commits: ["9893e2b734"]
---

## What changed
Paper's text API is Adventure. Legacy `§` colour codes still work, but Paper now marks the legacy
entry points so IDEs steer new code to components.

## Now
- `org.bukkit.ChatColor` is `@Deprecated` (the whole enum).
- `CommandSender#sendMessage(String)` and `sendMessage(String...)` are
  `@ApiStatus.Obsolete` (not deprecated) and their javadoc points to `sendPlainMessage(String)` and
  `sendRichMessage(String)`. `Conversable#sendRawMessage(String)` is obsolete as well.
- `CommandSender#sendMessage(UUID, String)`, `sendMessage(UUID, String...)` and
  `Conversable#sendRawMessage(UUID, String)` are `@Deprecated`: "sender UUID is ignored".

## Migration
```java
// Before
player.sendMessage(ChatColor.GREEN + "Saved " + ChatColor.BOLD + count + ChatColor.GREEN + " homes");

// Now (Adventure)
player.sendMessage(Component.text("Saved ", NamedTextColor.GREEN)
        .append(Component.text(count, NamedTextColor.GREEN, TextDecoration.BOLD))
        .append(Component.text(" homes", NamedTextColor.GREEN)));

// or MiniMessage
player.sendRichMessage("<green>Saved <bold>" + count + "</bold> homes");
```
For the UUID overloads, call `sendMessage(String)` (or a component method) without the UUID.
