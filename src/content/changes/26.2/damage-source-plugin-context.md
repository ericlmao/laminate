---
title: "DamageSource can now carry plugin-defined context"
summary: "DamageSource#getDamageContext() and DamageSource.Builder#withDamageContext(Consumer<Pointers.Builder>) let a plugin attach typed values to the damage it deals and read them back in damage and death events."
version: "26.2"
build: 105
date: 2026-08-07
type: added
breaking: false
areas: [entities, events]
classes:
  - org.bukkit.damage.DamageSource
prs: [12991]
commits: ["b1a33c6b1a"]
---

## What changed
When a plugin deals damage (a custom weapon, a spell), listeners elsewhere could not tell which
plugin feature caused it except through side channels like metadata on the attacker. A
`DamageSource` now has an Adventure `Pointers` bag for that.

## Now
- `Pointers DamageSource#getDamageContext()` (`@ApiStatus.Experimental`).
- `DamageSource.Builder withDamageContext(Consumer<Pointers.Builder> consumer)`
  (`@ApiStatus.Experimental`).

## How to use
```java
public static final Pointer<String> SPELL = Pointer.pointer(String.class, Key.key("myplugin", "spell"));

void castFireball(Player caster, LivingEntity target) {
    DamageSource source = DamageSource.builder(DamageType.MAGIC)
        .withCausingEntity(caster)
        .withDirectEntity(caster)
        .withDamageContext(ctx -> ctx.withStatic(SPELL, "fireball"))
        .build();
    target.damage(8.0, source);
}

@EventHandler
public void onDeath(EntityDeathEvent event) {
    event.getDamageSource().getDamageContext().get(SPELL)
        .ifPresent(spell -> getLogger().info(event.getEntity().getName() + " died to " + spell));
}
```
