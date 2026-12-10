---
title: "PaperComponents gives you the server's own Adventure serializers"
summary: "io.papermc.paper.text.PaperComponents exposes the implementation's plain, Gson, color-downsampling Gson and legacy section serializers plus a component flattener, which resolve translations and other game data; Paper's events use the same legacy serializer."
version: "1.16.5"
build: 610
date: 2021-04-22
type: added
breaking: false
areas: [text]
classes:
  - io.papermc.paper.text.PaperComponents
  - org.bukkit.UnsafeValues
prs: [5443]
commits: ["711b7a80bf", "7f72c4675b"]
---

## What changed

Adventure's stock serializers (`PlainComponentSerializer.plain()`,
`GsonComponentSerializer.gson()`, `LegacyComponentSerializer.legacySection()`) know nothing about
the game. For example, a translatable component serialized to plain text gives an empty string or
the key instead of the English text. Paper provides serializers built by the server that can use
game data and handle formats such as pre-1.16 hover events.

## Now

```java
// io.papermc.paper.text.PaperComponents
static @NonNull ComponentFlattener flattener();
static @NonNull PlainComponentSerializer plainSerializer();
static @NonNull GsonComponentSerializer gsonSerializer();
static @NonNull GsonComponentSerializer colorDownsamplingGsonSerializer(); // hex colors -> nearest named color
static @NonNull LegacyComponentSerializer legacySectionSerializer();
```

Behind them are new `UnsafeValues` hooks: `componentFlattener()`, `plainComponentSerializer()`,
`gsonComponentSerializer()`, `colorDownsamplingGsonComponentSerializer()` and
`legacyComponentSerializer()`. The last one was added first (7f72c4675b) and is now used by every
deprecated String getter and setter in the API (`PlayerJoinEvent#setJoinMessage`,
`SignChangeEvent#getLine`, `ServerListPingEvent#getMotd`, `CommandSender#sendMessage(Component)`
fallbacks, ...), so legacy conversion behaves the same everywhere, including hex colors.

## How to use

```java
@EventHandler
public void onChat(AsyncChatEvent event) {
    String plain = PaperComponents.plainSerializer().serialize(event.message());
    if (bannedWords.matcher(plain).find()) {
        event.setCancelled(true);
    }
}

// store a component as JSON
String json = PaperComponents.gsonSerializer().serialize(component);
Component back = PaperComponents.gsonSerializer().deserialize(json);
```
