---
title: "Blank no-permission messages are no longer sent as empty lines"
summary: "Command#testPermission now falls back to the server's default permission message, applies <permission> and line splitting to it, and sends nothing when the message is blank."
version: "1.17"
build: 20
date: 2021-06-21
type: changed
breaking: false
areas: [commands]
classes:
  - org.bukkit.command.Command
prs: [5892, 5932]
commits: ["321ddfea3c", "1cc41d01ba"]
---

## What changed
`Command#testPermission(CommandSender)` decides what a sender sees when they lack a command's
permission. Two changes in early 1.17 builds:

1. If the server's default permission message (`Bukkit.getPermissionMessage()`, configurable in Paper)
   is empty or only whitespace, nothing is sent. Previously an empty chat line was sent (#5892).
2. The command's own message and the default message are now handled the same way (#5932): the
   message used is `command.getPermissionMessage()` if set, otherwise `Bukkit.getPermissionMessage()`.
   If that message is blank, nothing is sent. Otherwise `<permission>` is replaced with the
   permission node and the message is split on `\n`, one chat line per part.

## Before
A command without its own `permission-message` always sent the default message, even when a server
owner had set it to `''` to hide it, and the default message did not support `<permission>` or line
breaks. A command `permission-message` of a single space was sent as a blank line.

## Now
Setting the permission message to an empty string, in `plugin.yml` or in the Paper configuration,
silences it. Multi-line messages and the `<permission>` placeholder work for the default message too.

## How to use
```yaml
# plugin.yml
commands:
  warp:
    permission: myplugin.warp
    permission-message: "You need <permission> to warp.\nAsk a moderator."
```
