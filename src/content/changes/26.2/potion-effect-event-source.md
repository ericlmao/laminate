---
title: "EntityPotionEffectEvent now tells you which entity caused the effect"
summary: "EntityPotionEffectEvent#getSource() returns the entity responsible for an added or changed effect, getEntity() is typed as LivingEntity, and /effect no longer applies vanilla effects to the Ender Dragon and Wither."
version: "26.2"
build: 19
date: 2026-06-17
type: added
breaking: false
areas: [potions, events, entities]
classes:
  - org.bukkit.event.entity.EntityPotionEffectEvent
  - org.bukkit.entity.LivingEntity
prs: [13957, 13956]
commits: ["80d1098937", "1daadd58cf"]
---

## What changed
Plugins could see why a potion effect changed (`getCause()`), but not who caused it, for example
which player threw a splash potion or which witch attacked.

## Now
- `@Nullable Entity EntityPotionEffectEvent#getSource()`: the entity that caused the effect to change,
  or `null`. Not applicable for `Action.REMOVED`.
- `LivingEntity EntityPotionEffectEvent#getEntity()` overrides the `EntityEvent` getter with the
  narrower type.
- The constructor now takes the source:
  `EntityPotionEffectEvent(LivingEntity, @Nullable PotionEffect old, @Nullable PotionEffect new, @Nullable Entity source, Cause, Action, boolean override)`.
- `getModifiedType()` no longer has a null branch; one of the old and new effects is always present.
- The class is `@NullMarked`.

`LivingEntity#addPotionEffect(PotionEffect)` is now the abstract method and the deprecated
`addPotionEffect(PotionEffect, boolean force)` is a default method that ignores `force` and delegates
to it (previously it was the other way round). Calling either behaves as before.

Separately, build 18 (#13956) fixed the `/effect` command and other vanilla sources applying
effects to the Ender Dragon and the Wither, which vanilla prevents. Plugins can still add effects
to them through the API (cause `PLUGIN`).

## How to use
```java
@EventHandler
public void onEffect(EntityPotionEffectEvent event) {
    if (event.getAction() == EntityPotionEffectEvent.Action.ADDED
            && event.getSource() instanceof Player thrower
            && event.getEntity() instanceof Player target
            && !thrower.equals(target)
            && !thrower.hasPermission("pvp.potions")) {
        event.setCancelled(true);
    }
}
```

## Migration
Plugins that construct `EntityPotionEffectEvent` must pass the extra `source` argument.
Implementations of `LivingEntity` (mocks, test stubs) must implement `addPotionEffect(PotionEffect)`.
