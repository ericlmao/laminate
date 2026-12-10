---
title: "Command permission messages are now Adventure components"
summary: "Command#permissionMessage() and permissionMessage(Component) replace the String getter and setter, which are deprecated and now convert through the legacy section serializer."
version: "1.17.1"
build: 307
date: 2021-10-05
type: changed
breaking: false
areas: [commands, text]
classes:
  - org.bukkit.command.Command
  - org.bukkit.command.PluginCommandYamlParser
prs: [6676, 6729]
commits: ["d54e8c52bc", "e4d8c47ebf"]
---

## What changed
`org.bukkit.command.Command` stores its permission message as a `Component` (#6676):

- New `@Nullable Component permissionMessage()` and `void permissionMessage(@Nullable Component)`.
- `getPermissionMessage()` and `setPermissionMessage(String)` are deprecated. They convert with the
  legacy `§` serializer.
- `permission-message` from `plugin.yml` is parsed with the legacy section serializer.
- When a sender lacks the permission, `<permission>` is replaced inside the component with
  `TextReplacementConfig`, and the message is sent as a component. An empty component sends nothing.
  Without a command-specific message, the server's default permission message is used.

A follow-up (#6729) fixed a `NullPointerException` in the deprecated `getPermissionMessage()` when
no message was set; it now returns `null` in that case.

## Before
```java
command.setPermissionMessage(ChatColor.RED + "You need <permission>.");
```

## Now
```java
command.permissionMessage(Component.text("You need <permission>.", NamedTextColor.RED));
```

## How to use
```java
PluginCommand cmd = getCommand("warp");
cmd.permissionMessage(Component.text()
    .append(Component.text("Warps need ", NamedTextColor.RED))
    .append(Component.text("<permission>", NamedTextColor.GOLD))
    .build());
```

## Migration
Replace `get/setPermissionMessage` with `permissionMessage()` / `permissionMessage(Component)`. Strings
with `&` codes need to be deserialized with `LegacyComponentSerializer.legacyAmpersand()` first.
