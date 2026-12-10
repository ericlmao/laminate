---
title: "EntityEffect was brought up to date: shared constants replace per-mob ones"
summary: "EntityEffect gained ENTITY_ATTACK, PROJECTILE_CRACK, PROTECTED_FROM_DEATH, TRUSTING_FAILED/SUCCEEDED and BREAK_EQUIPMENT_BODY plus getApplicableClasses(); the per-mob constants they replace and getApplicable() are deprecated."
version: "1.21.4"
build: 149
date: 2025-02-12
type: deprecated
breaking: false
areas: [entities]
classes:
  - org.bukkit.EntityEffect
prs: [12104]
commits: ["a06179a018"]
---

## What changed
`EntityEffect` maps to the "entity event" bytes the server sends for animations. Many of them share
one byte across several mobs, but the API had one constant per mob, each bound to a single entity
class. The enum now has one constant per byte where Minecraft uses one, and each constant can
apply to several entity classes.

## Now
New constants:
- `ENTITY_ATTACK` (applies to `EvokerFangs`, `Hoglin`, `IronGolem`, `Ravager`, `Warden`, `Zoglin`,
  `Creaking`) replaces `FANG_ATTACK`, `HOGLIN_ATTACK`, `IRON_GOLEN_ATTACK`, `RAVAGER_ATTACK`,
  `WARDEN_ATTACK`, `ZOGLIN_ATTACK`.
- `PROJECTILE_CRACK` (`Egg`, `Snowball`) replaces `EGG_BREAK` and `SNOWBALL_BREAK`.
- `PROTECTED_FROM_DEATH` (any `Entity`): the totem/death protection animation; replaces
  `TOTEM_RESURRECT`.
- `TRUSTING_FAILED` / `TRUSTING_SUCCEEDED` (`Ocelot`) replace `CAT_TAME_FAIL` / `CAT_TAME_SUCCESS`.
- `BREAK_EQUIPMENT_BODY` replaces `BODY_BREAK`.

Other changes:
- `Set<Class<? extends Entity>> getApplicableClasses()`; `getApplicable()` is deprecated and returns
  only the first class.
- Corrected applicable classes, for example `ARROW_PARTICLES` now applies to `Arrow` (was
  `TippedArrow`), `LOVE_HEARTS` to `Animals` and `Allay`, `ENTITY_POOF` to `Mob`.
- The replaced constants and some older deprecated ones (`WOLF_HEARTS`, `HURT`, ...) are now
  `forRemoval = true`.

## How to use
```java
if (EntityEffect.ENTITY_ATTACK.getApplicableClasses().stream().anyMatch(c -> c.isInstance(golem))) {
    golem.playEffect(EntityEffect.ENTITY_ATTACK);
}
```

## Migration
Replace the deprecated per-mob constants with the shared ones listed above. They use the same
underlying effect id, so the client shows the same animation.
