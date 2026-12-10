---
title: "Players can have several server resource packs at once"
summary: "Minecraft 1.20.3 allows multiple server resource packs identified by UUID. Paper supports Adventure 4.15's sendResourcePacks/removeResourcePacks, Bukkit added addResourcePack/removeResourcePack, and the single-pack setResourcePack overloads are deprecated."
version: "1.20.4"
build: 343
date: 2023-12-25
type: changed
breaking: false
areas: [players, network]
classes:
  - org.bukkit.entity.Player
  - org.bukkit.event.player.PlayerResourcePackStatusEvent
  - org.bukkit.packs.ResourcePack
  - org.bukkit.Server
prs: [10045]
commits: ["4adca3d7a3"]
---

## What changed
Since Minecraft 1.20.3 a client can hold a stack of server resource packs, each with its own UUID,
and the server can add or remove single packs. Paper updated to Adventure 4.15, whose audience API
models this, and Bukkit added its own methods in the same release.

## Before
`Player#setResourcePack(url, hash, ...)` replaced the one and only server pack. Sending a second
pack unloaded the first.

## Now
Adventure (on every `Audience`, including `Player`):
- `sendResourcePacks(ResourcePackRequest)`: send one or more packs; the request controls `required`,
  `prompt` and whether to `replace` existing packs.
- `removeResourcePacks(UUID, UUID...)` and `clearResourcePacks()`.

Bukkit/Paper on `Player`:
- `addResourcePack(UUID id, String url, byte[] hash, String prompt, boolean force)`.
- `removeResourcePack(UUID id)` and `removeResourcePacks()`.
- `setResourcePack(UUID id, String url, String hash, Component prompt, boolean required)` (Paper,
  replaces all packs) and `setResourcePack(UUID, String, byte[], Component, boolean)`.
- Deprecated: the `byte[]`-hash `setResourcePack` overloads without a UUID that take a `String`
  prompt or no prompt (`(String)`, `(String, byte[])`, `(String, byte[], boolean)`,
  `(String, byte[], String)`, `(String, byte[], String, boolean)`),
  `setResourcePack(UUID, String, byte[], String, boolean)`, and `getResourcePackHash()`. Paper's
  `setResourcePack(String url, String hash)` and `(String, String, boolean)` are not deprecated.
- `PlayerResourcePackStatusEvent#getID()`: which pack the status is for; new statuses `DOWNLOADED`,
  `INVALID_URL`, `FAILED_RELOAD`, `DISCARDED`.
- `Server#getServerResourcePack()` returns the pack from `server.properties` as a `ResourcePack`
  (`getId()`, `getUrl()`, `getHash()`, `getPrompt()`, `isRequired()`).

## How to use
```java
UUID uiPack = UUID.nameUUIDFromBytes("myplugin:ui".getBytes(StandardCharsets.UTF_8));
player.sendResourcePacks(ResourcePackRequest.resourcePackRequest()
        .packs(ResourcePackInfo.resourcePackInfo(uiPack, URI.create("https://example.com/ui.zip"), sha1Hex))
        .prompt(Component.text("Our UI pack"))
        .required(false)
        .replace(false)); // keep packs from other plugins

// later
player.removeResourcePacks(uiPack);
```

```java
@EventHandler
public void onStatus(PlayerResourcePackStatusEvent event) {
    if (event.getID().equals(uiPack) && event.getStatus() == PlayerResourcePackStatusEvent.Status.DECLINED) {
        event.getPlayer().sendMessage(Component.text("The UI will look plain without the pack."));
    }
}
```

## Migration
Give each pack a stable UUID and use `sendResourcePacks` with `replace(false)` if other plugins may
also send packs. Status handlers that track a single pack should check `getID()`.
