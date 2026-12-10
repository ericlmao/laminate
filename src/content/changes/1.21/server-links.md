---
title: "You can now set the links shown in the client's pause menu"
summary: "Minecraft 1.21 server links (website, support, bug report, ...) are exposed as ServerLinks: set them globally with Server#getServerLinks(), per player with Player#sendLinks, or change them on join in PlayerLinksSendEvent."
version: "1.21"
date: 2024-06-16
type: added
breaking: false
areas: [players, network, text]
classes:
  - org.bukkit.ServerLinks
  - org.bukkit.ServerLinks$ServerLink
  - org.bukkit.ServerLinks$Type
  - org.bukkit.event.player.PlayerLinksSendEvent
  - org.bukkit.entity.Player
  - org.bukkit.Server
prs: [10891]
commits: ["d8c298007f"]
---

## What changed
Minecraft 1.21 lets a server send a list of links that players see in the pause menu ("Server
Links"). The API comes from upstream Bukkit; Paper added Adventure
`Component` support for link labels (PR 10891).

## Now
- `Server#getServerLinks()` / `Bukkit.getServerLinks()`: the mutable default links sent to every
  player.
- `Player#sendLinks(ServerLinks)`: send a specific set to one player.
- `PlayerLinksSendEvent`: called when the list of links is sent to a player; `getLinks()` returns
  the links to be sent, for modification.
- `ServerLinks`: `addLink(Type, URI)`, `addLink(Component, URI)`, `addLink(String, URI)`,
  `setLink(Type, URI)`, `getLink(Type)`, `getLinks()`, `removeLink(ServerLink)`, `copy()`.
- `ServerLinks.Type` (built-in, translated labels): `REPORT_BUG`, `COMMUNITY_GUIDELINES`,
  `SUPPORT`, `STATUS`, `FEEDBACK`, `COMMUNITY`, `WEBSITE`, `FORUMS`, `NEWS`, `ANNOUNCEMENTS`.
- `ServerLink`: `getType()`, `displayName()` (Component), `getUrl()`.

## How to use
```java
@Override
public void onEnable() {
    ServerLinks links = getServer().getServerLinks();
    links.setLink(ServerLinks.Type.WEBSITE, URI.create("https://example.net"));
    links.addLink(Component.text("Vote for us", NamedTextColor.GOLD),
        URI.create("https://example.net/vote"));
}

@EventHandler
public void onLinks(PlayerLinksSendEvent event) {
    if (event.getPlayer().hasPermission("example.staff")) {
        event.getLinks().addLink(Component.text("Staff handbook"),
            URI.create("https://example.net/staff"));
    }
}
```
