---
title: "Thrown potions are now two entity types: SPLASH_POTION and LINGERING_POTION"
summary: "Minecraft 1.21.5 split the potion entity, so EntityType.POTION was removed in favour of SPLASH_POTION and LINGERING_POTION, and the SplashPotion and LingeringPotion interfaces are no longer deprecated."
version: "1.21.5"
build: 1
date: 2025-04-12
type: changed
breaking: true
areas: [entities]
classes:
  - org.bukkit.entity.EntityType
  - org.bukkit.entity.SplashPotion
  - org.bukkit.entity.LingeringPotion
  - org.bukkit.entity.ThrownPotion
  - org.bukkit.event.entity.LingeringPotionSplashEvent
prs: [12463, 12170]
commits: ["f00727c57e", "55f2020926", "bc3d946fdf"]
---

## What changed
Vanilla used one `minecraft:potion` entity for both splash and lingering potions and decided by
the item. In 1.21.5 they are separate entity types, and the API follows.

## Before
```java
if (entity.getType() == EntityType.POTION) { ... }
// SplashPotion and LingeringPotion were deprecated for removal
```

## Now
- `EntityType.POTION` was removed. Use `EntityType.SPLASH_POTION` (`SplashPotion.class`) or
  `EntityType.LINGERING_POTION` (`LingeringPotion.class`).
- `SplashPotion` and `LingeringPotion` (both extend `ThrownPotion`) are no longer deprecated and
  are the real runtime types.
- `LingeringPotionSplashEvent#getEntity()` threw a `ClassCastException` in early 1.21.5 builds;
  fixed in build 28 (PR 12463).

## How to use
```java
@EventHandler
public void onLaunch(ProjectileLaunchEvent event) {
    if (event.getEntity() instanceof LingeringPotion potion) {
        // only lingering potions
    }
}

world.spawn(location, SplashPotion.class, potion -> potion.setItem(ItemStack.of(Material.SPLASH_POTION)));
```

## Migration
Replace `EntityType.POTION` with `SPLASH_POTION` or `LINGERING_POTION` (or check
`instanceof ThrownPotion` to match both). Spawning `ThrownPotion.class` directly is ambiguous;
spawn `SplashPotion.class` or `LingeringPotion.class`.
