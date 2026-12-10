---
title: "You can now boost a gliding player with a firework rocket"
summary: "Player#boostElytra(ItemStack firework) spawns a firework that boosts a gliding player, exactly like using a rocket in flight."
version: "1.16.3"
build: 242
date: 2020-10-20
type: added
breaking: false
areas: [players, entities]
classes:
  - org.bukkit.entity.Player
commits: ["a84348b6c9"]
---

## What changed

Using a firework rocket while gliding spawns a firework entity that is attached to the player and
pushes them forward. Plugins can now trigger that boost directly.

## Before

Spawning a firework that is attached to the player (the way vanilla boosts work) required NMS.

## Now

```java
// org.bukkit.entity.Player
@Nullable Firework boostElytra(@NotNull ItemStack firework);
```

- Throws `IllegalArgumentException` if the player is not gliding (`isGliding()` is false) or the
  item is not `Material.FIREWORK_ROCKET`.
- Returns the spawned `Firework`, or `null` if its spawn was cancelled (then no boost happens).
- Does not fire `PlayerElytraBoostEvent`.

## How to use

```java
@EventHandler
public void onToggleSneak(PlayerToggleSneakEvent event) {
    Player player = event.getPlayer();
    if (event.isSneaking() && player.isGliding() && player.hasPermission("glide.boost")) {
        player.boostElytra(new ItemStack(Material.FIREWORK_ROCKET));
    }
}
```
