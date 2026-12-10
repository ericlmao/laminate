---
title: "You can now change how an entity appears on the locator bar"
summary: "LivingEntity#setWaypointStyle(Key) and #setWaypointColor(Color) change the icon and color other players see for that entity on the locator bar."
version: "1.21.11"
build: 46
date: 2025-12-20
type: added
breaking: false
areas: [entities, players]
classes:
  - org.bukkit.entity.LivingEntity
prs: [12964]
commits: ["8e5e54f566"]
---

## What changed
The locator bar (added in 1.21.6) shows other players and waypoint-transmitting entities as
icons. Vanilla lets `/waypoint modify` change their style and color; Paper now exposes the same
on every `LivingEntity`.

## Before
Only possible with the `/waypoint` command or NMS.

## Now
- `void setWaypointStyle(@Nullable Key key)`: a waypoint style key. Vanilla ships
  `minecraft:default` and `minecraft:bowtie`; resource packs can add more. `null` resets to the default.
- `Key getWaypointStyle()`
- `void setWaypointColor(@Nullable Color color)`: `null` uses the default color. Alpha is not sent to clients.
- `@Nullable Color getWaypointColor()`

## How to use
```java
@EventHandler
public void onJoin(PlayerJoinEvent event) {
    Player player = event.getPlayer();
    if (redTeam.contains(player.getUniqueId())) {
        player.setWaypointColor(Color.RED);
        player.setWaypointStyle(Key.key("minecraft", "bowtie"));
    }
}
```
