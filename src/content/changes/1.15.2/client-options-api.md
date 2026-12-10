---
title: "You can now read a player's client settings and react when they change"
summary: "Player#getClientOption(ClientOption) returns the locale, view distance, chat visibility, chat colors, skin parts and main hand the client sent, and PlayerClientOptionsChangeEvent fires when they change."
version: "1.15.2"
build: 191
date: 2020-04-17
type: added
breaking: false
areas: [players, events]
classes:
  - com.destroystokyo.paper.ClientOption
  - com.destroystokyo.paper.SkinParts
  - com.destroystokyo.paper.event.player.PlayerClientOptionsChangeEvent
  - org.bukkit.entity.Player
prs: [2883]
commits: ["07915ea183"]
---

## What changed

The client sends a "client settings" packet on join and whenever the player changes options.
Paper stores those values and exposes them through a typed option key.

## Before

Only pieces were available: `Player#getLocale()`, `Player#getClientViewDistance()` and
`Player#getMainHand()`. Chat visibility, chat colors and skin parts needed packet listeners.

## Now

```java
// org.bukkit.entity.Player
@NotNull <T> T getClientOption(@NotNull ClientOption<T> option);

// com.destroystokyo.paper.ClientOption constants
ClientOption<SkinParts> SKIN_PARTS;
ClientOption<Boolean> CHAT_COLORS_ENABLED;
ClientOption<ClientOption.ChatVisibility> CHAT_VISIBILITY; // FULL, SYSTEM, HIDDEN, UNKNOWN
ClientOption<String> LOCALE;
ClientOption<MainHand> MAIN_HAND;
ClientOption<Integer> VIEW_DISTANCE;
```

`SkinParts` has `hasCapeEnabled()`, `hasJacketEnabled()`, `hasLeftSleeveEnabled()`,
`hasRightSleeveEnabled()`, `hasLeftPantsEnabled()`, `hasRightPantsEnabled()`, `hasHatsEnabled()`
and `getRaw()`.

`PlayerClientOptionsChangeEvent` (a `PlayerEvent`) carries the new values (`getLocale()`,
`getViewDistance()`, `getChatVisibility()`, `hasChatColorsEnabled()`, `getSkinParts()`,
`getMainHand()`) and a `has...Changed()` method for each, which compares against the player's
current option.

## How to use

```java
@EventHandler
public void onOptions(PlayerClientOptionsChangeEvent event) {
    if (event.hasLocaleChanged()) {
        messages.reloadFor(event.getPlayer(), event.getLocale());
    }
}

boolean seesChat(Player player) {
    return player.getClientOption(ClientOption.CHAT_VISIBILITY) == ClientOption.ChatVisibility.FULL;
}
```
