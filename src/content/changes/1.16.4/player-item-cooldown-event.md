---
title: "You can now change or cancel item cooldowns as they are applied"
summary: "PlayerItemCooldownEvent fires when a player gets a cooldown on an item type (ender pearls, shields, chorus fruit...); you can change the cooldown length or cancel it."
version: "1.16.4"
build: 303
date: 2020-12-02
type: added
breaking: false
areas: [events, players, items]
classes:
  - io.papermc.paper.event.player.PlayerItemCooldownEvent
commits: ["2a44498a54"]
---

## What changed

Vanilla puts a per-material cooldown on some items after use (ender pearls, chorus fruit, a
shield disabled by an axe). Bukkit could set cooldowns (`HumanEntity#setCooldown`) but not react
when the server applied one.

## Now

```java
// io.papermc.paper.event.player.PlayerItemCooldownEvent extends PlayerEvent implements Cancellable
public PlayerItemCooldownEvent(Player player, Material type, int cooldown);
@NotNull Material getType();
int getCooldown();                 // ticks
void setCooldown(int cooldown);    // >= 0; 0 removes an existing cooldown for the material
```

## How to use

```java
@EventHandler
public void onCooldown(PlayerItemCooldownEvent event) {
    if (event.getType() == Material.ENDER_PEARL && event.getPlayer().hasPermission("pearls.fast")) {
        event.setCooldown(event.getCooldown() / 2);
    }
}
```
