---
title: "Send MiniMessage or plain text to any CommandSender in one call"
summary: "CommandSender gained sendRichMessage(String), which parses MiniMessage, and sendPlainMessage(String), which sends the text as-is; Server#permissionMessage() returns the permission message as a Component."
version: "1.19"
date: 2022-06-09
type: added
breaking: false
areas: [text, commands]
classes:
  - org.bukkit.command.CommandSender
  - org.bukkit.Server
  - org.bukkit.Bukkit
prs: []
commits: ["09c9215b85"]
---

## What changed
These methods were added while Paper was being updated to 1.19, before the first 1.19 build in the
download service (so the commit is not part of the build data for this release; the API diff from
1.18.2 shows them).

## Before
With Adventure you wrote
`sender.sendMessage(MiniMessage.miniMessage().deserialize("<green>Done"))` for formatted text, and
`sendMessage(String)` treats `§` codes as legacy formatting.

## Now
Two default methods on `CommandSender`:
- `void sendRichMessage(String message)`: deserializes `message` with
  `MiniMessage.miniMessage()` and sends the component.
- `void sendPlainMessage(String message)`: sends `Component.text(message)`, so the string is not
  parsed for any formatting.

`Server#permissionMessage()` / `Bukkit.permissionMessage()` return the configured "no permission"
message as a `Component`; the `String` getter `getPermissionMessage()` is deprecated.

## How to use
```java
@Override
public boolean onCommand(CommandSender sender, Command command, String label, String[] args) {
    if (!sender.hasPermission("arena.join")) {
        sender.sendMessage(Bukkit.permissionMessage());
        return true;
    }
    sender.sendRichMessage("<green>Joined <bold>" + arenaName + "</bold>!");
    sender.sendPlainMessage("Your input was: " + String.join(" ", args)); // never parsed
    return true;
}
```

Do not pass player-written text to `sendRichMessage`; MiniMessage tags in it would be interpreted.
