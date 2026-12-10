---
title: "You can now add your own words to a player's chat tab completion"
summary: "Player#addAdditionalChatCompletions and removeAdditionalChatCompletions control extra suggestions the client offers while typing a normal chat message."
version: "1.19.1"
build: 92
date: 2022-07-30
type: added
breaking: false
areas: [players, text]
classes:
  - org.bukkit.entity.Player
prs: [8212]
commits: ["8a08b86f4b"]
---

## What changed
Since 1.19.1 the server can send the client a list of extra chat completions (vanilla uses it for
player names). Paper exposes that list.

## Before
Tab completion in plain chat only suggested online player names, and plugins could not change it.

## Now
- `void addAdditionalChatCompletions(Collection<String> completions)`
- `void removeAdditionalChatCompletions(Collection<String> completions)`: only removes completions you
  added; online player names are always suggested.

## How to use
```java
@EventHandler
public void onJoin(PlayerJoinEvent event) {
    event.getPlayer().addAdditionalChatCompletions(List.of("#help", "#trade", "#party"));
}
```

In 1.19.4 upstream Bukkit added its own `addCustomChatCompletions`, `removeCustomChatCompletions`
and `setCustomChatCompletions`; both sets of methods exist in 1.19.4.
