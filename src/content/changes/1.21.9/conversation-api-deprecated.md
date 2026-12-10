---
title: "The Conversation API is deprecated for removal"
summary: "Every class in org.bukkit.conversations is now @Deprecated(forRemoval = true); use AsyncChatEvent or the Dialog API to ask players for input."
version: "1.21.9"
build: 1
date: 2025-09-17
type: deprecated
breaking: false
areas: [players, text]
classes:
  - org.bukkit.conversations.Conversation
  - org.bukkit.conversations.ConversationFactory
  - org.bukkit.conversations.Conversable
  - org.bukkit.conversations.Prompt
  - org.bukkit.material.PressureSensor
prs: []
commits: ["810b3c6cd6"]
---

## What changed
All 22 types in `org.bukkit.conversations` (`Conversation`, `ConversationFactory`, `Prompt`,
`StringPrompt`, `NumericPrompt`, `ValidatingPrompt`, `Conversable`, the cancellers and prefixes,
`ConversationAbandonedEvent` and its listener) are now `@Deprecated(forRemoval = true)`. The
reason given in the javadoc: the system cannot send component messages and has lost
functionality over the years as chat changed. These 22 class deprecations make up most of the
1.21.9 deprecation count. The same commit also marks the legacy `org.bukkit.material.PressureSensor`
interface for removal.

`Player` still implements `Conversable`, so calls such as `player.beginConversation(...)`
compile but now produce removal warnings.

## Before
```java
new ConversationFactory(plugin)
    .withFirstPrompt(new StringPrompt() { ... })
    .buildConversation(player)
    .begin();
```

## Now
The deprecation message recommends two replacements:
- Listen to `io.papermc.paper.event.player.AsyncChatEvent` and capture the next message from
  players you are waiting on.
- Show a `io.papermc.paper.dialog.Dialog` (added in Paper 1.21.7) with input fields.

## How to use
```java
private final Map<UUID, Consumer<String>> pending = new ConcurrentHashMap<>();

public void ask(Player player, String question, Consumer<String> answer) {
    player.sendMessage(Component.text(question));
    pending.put(player.getUniqueId(), answer);
}

@EventHandler
public void onChat(AsyncChatEvent event) {
    Consumer<String> answer = pending.remove(event.getPlayer().getUniqueId());
    if (answer != null) {
        event.setCancelled(true);
        String text = PlainTextComponentSerializer.plainText().serialize(event.message());
        Bukkit.getScheduler().runTask(plugin, () -> answer.accept(text));
    }
}
```

## Migration
Move prompts to a chat listener like the one above or to a dialog. The API is scheduled for
removal, so plan the migration before a future major version.
