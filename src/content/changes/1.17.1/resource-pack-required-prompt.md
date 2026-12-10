---
title: "Resource packs can be marked required and given a custom prompt"
summary: "Player#setResourcePack(String url, String hash, boolean required) and an overload with an Adventure Component prompt use the 1.17 client's forced-pack screen."
version: "1.17.1"
build: 102
date: 2021-07-12
type: added
breaking: false
areas: [players, network, text]
classes:
  - org.bukkit.entity.Player
prs: []
commits: ["664eee6e13", "b015abb952"]
---

## What changed
Minecraft 1.17 lets the server tell the client that a resource pack is required and show a custom
message on the download prompt. Paper's existing `setResourcePack(String url, String hash)` gained
two overloads that send those fields.

## Before
`Player#setResourcePack(String, String)` always sent an optional pack with the default prompt.

## Now
```java
void setResourcePack(@NotNull String url, @NotNull String hash, boolean required);
void setResourcePack(@NotNull String url, @NotNull String hash, boolean required,
                     @Nullable Component resourcePackPrompt);
```
`hash` is the 40-character lowercase hex SHA-1 of the pack. `required` marks the pack as required on
the client. `resourcePackPrompt` was annotated `@Nullable` in a follow-up commit (`b015abb952`), so it may be
`null`. The player's answer still arrives through `PlayerResourcePackStatusEvent`.

## How to use
```java
@EventHandler
public void onJoin(PlayerJoinEvent event) {
    event.getPlayer().setResourcePack(
        "https://example.com/pack.zip",
        "2fd4e1c67a2d28fced849ee1bb76e7391b93eb12",
        true,
        Component.text("This server needs its resource pack.", NamedTextColor.GOLD));
}
```
