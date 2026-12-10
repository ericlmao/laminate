---
title: "Plugin message channel names can now be up to 64 characters"
summary: "Messenger.MAX_CHANNEL_SIZE was raised from 32 to 64 and can be changed with the paper.maxCustomChannelName system property."
version: "1.14.4"
build: 218
date: 2019-10-18
type: changed
breaking: false
areas: [network, plugins]
classes:
  - org.bukkit.plugin.messaging.Messenger
commits: ["cc0aeb737a"]
---

## What changed

Bukkit rejects plugin channel names longer than `Messenger.MAX_CHANNEL_SIZE` when a channel is
registered. Since 1.13, channel names are namespaced (`namespace:name`), which made the 32-character
limit easy to hit. Paper doubles the limit and makes it configurable.

## Before

```java
public static final int MAX_CHANNEL_SIZE = 32;
```

Registering `myverylongpluginname:inventory_sync` (35 characters) threw
`ChannelNameTooLongException`.

## Now

```java
public static final int MAX_CHANNEL_SIZE = Integer.getInteger("paper.maxCustomChannelName", 64);
```

The default limit is 64 characters. Server owners can change it with
`-Dpaper.maxCustomChannelName=<n>` on the Java command line.

## How to use

```java
// 35 characters: fails on Spigot, works on Paper 1.14.4+
getServer().getMessenger().registerOutgoingPluginChannel(this, "myverylongpluginname:inventory_sync");
```

## Migration

The value is still a `public static final` field, but it is no longer a compile-time constant.
Code that copied `Messenger.MAX_CHANNEL_SIZE` into its own constant at compile time keeps the old
value until it is recompiled. Proxies and clients may enforce their own limits.
