---
title: "You can now spawn and configure Mannequins, player-shaped entities"
summary: "The new Mannequin entity (EntityType.MANNEQUIN) renders a player model with any skin, and Paper adds API for its profile, skin layers, description line, main hand and immovable flag."
version: "1.21.9"
build: 1
date: 2025-09-17
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.entity.Mannequin
  - com.destroystokyo.paper.SkinParts
  - com.destroystokyo.paper.SkinParts$Mutable
  - org.bukkit.entity.EntityType
prs: []
commits: ["7e706369b4", "9b69cc5a8f", "6f9957e82b", "24874e5369"]
---

## What changed
Minecraft 1.21.9 added the mannequin: a living entity that looks like a player but is not
connected to anyone. It is the vanilla replacement for the fake-player NPC packets plugins
used to send. Paper added `org.bukkit.entity.Mannequin` and `EntityType.MANNEQUIN`.

## Before
Player-shaped NPCs required spawning fake `ServerPlayer` instances or sending player info and
spawn packets yourself (usually through a library like Citizens or ProtocolLib).

## Now
`Mannequin extends LivingEntity`:
- `static ResolvableProfile defaultProfile()` and `static Component defaultDescription()`: the vanilla defaults.
- `ResolvableProfile getProfile()` / `setProfile(ResolvableProfile)`: whose skin to show.
- `SkinParts.Mutable getSkinParts()` / `setSkinParts(SkinParts)`: which skin layers (hat, jacket, sleeves, pants, cape) render.
- `boolean isImmovable()` / `setImmovable(boolean)`.
- `@Nullable Component getDescription()` / `setDescription(@Nullable Component)`: the line shown under the name.
- `MainHand getMainHand()` / `setMainHand(MainHand)`.
- `EntityEquipment getEquipment()`.

`SkinParts` gained `static SkinParts.Mutable allParts()`, `mutableCopy()`, and the
`SkinParts.Mutable` subinterface with `setCapeEnabled`, `setJacketEnabled`,
`setLeftSleeveEnabled`, `setRightSleeveEnabled`, `setLeftPantsEnabled`,
`setRightPantsEnabled`, `setHatsEnabled` and `immutableCopy()`.

## How to use
```java
Mannequin npc = location.getWorld().spawn(location, Mannequin.class, mannequin -> {
    mannequin.setProfile(ResolvableProfile.resolvableProfile().name("Notch").build());
    mannequin.setDescription(Component.text("Shopkeeper"));
    mannequin.setImmovable(true);

    SkinParts.Mutable parts = SkinParts.allParts();
    parts.setCapeEnabled(false);
    mannequin.setSkinParts(parts);
});
```

## Migration
During the pre-release builds the API was renamed: `Mannequin#createDefaultProfile()` became
`defaultProfile()` and `getResolvableProfile()`/`setResolvableProfile(...)` became
`getProfile()`/`setProfile(...)`. Only code written against early 1.21.9 alpha builds is affected.
