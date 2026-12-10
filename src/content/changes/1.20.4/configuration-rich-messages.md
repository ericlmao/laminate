---
title: "Config files can read and write MiniMessage and other component formats"
summary: "ConfigurationSection#getRichMessage/setRichMessage read and write MiniMessage strings as Components, and getComponent/setComponent work with any Adventure serializer."
version: "1.20.4"
build: 438
date: 2024-03-03
type: added
breaking: false
areas: [config, text]
classes:
  - org.bukkit.configuration.ConfigurationSection
prs: [10225]
commits: ["9c4bb0df0e"]
---

## What changed
Almost every plugin stores messages in `config.yml` and converts them to components by hand. Paper
adds component getters and setters to `ConfigurationSection` (this also bumped Adventure to 4.16).

## Before
```java
Component message = MiniMessage.miniMessage().deserialize(getConfig().getString("messages.welcome", "<green>Welcome!"));
```

## Now
- `Component getRichMessage(String path)` and `getRichMessage(String path, Component fallback)`:
  parse the string with MiniMessage.
- `void setRichMessage(String path, Component value)`: serialize with MiniMessage.
- `<C extends Component> C getComponent(String path, ComponentDecoder<? super String, C> decoder)`,
  an overload with a fallback, and
  `<C extends Component> void setComponent(String path, ComponentEncoder<C, String> encoder, C value)`
  for any serializer, for example `LegacyComponentSerializer.legacyAmpersand()`.

Missing paths return null (or the fallback).

## How to use
```java
Component welcome = getConfig().getRichMessage("messages.welcome", Component.text("Welcome!"));
player.sendMessage(welcome);

Component legacy = getConfig().getComponent("messages.old", LegacyComponentSerializer.legacyAmpersand());
```
