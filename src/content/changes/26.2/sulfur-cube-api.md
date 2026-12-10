---
title: "Sulfur cubes: entity, archetype registry, swallow event and ignition API"
summary: "Minecraft 26.2's sulfur cube is exposed as SulfurCube with a data-driven Archetype registry plugins can extend, SulfurCubeSwallowItemEvent, swallow/setEquipped helpers, ignition through EntityIgniteEvent, and the SULFUR_CUBE_CONTENT item component."
version: "26.2"
date: 2026-06-12
type: added
breaking: false
areas: [entities, events, registry, data-components, items]
classes:
  - org.bukkit.entity.SulfurCube
  - org.bukkit.entity.SulfurCube$Archetype
  - io.papermc.paper.registry.data.SulfurCubeArchetypeRegistryEntry
  - io.papermc.paper.event.entity.SulfurCubeSwallowItemEvent
  - io.papermc.paper.datacomponent.item.SulfurCubeContent
  - io.papermc.paper.registry.event.RegistryEvents
prs: [14061, 14062, 14157]
commits: ["0ae1b4239e", "71fa8decd9", "eb5b0dee24", "d26bcd80c9", "528ed2b76a", "c646fafccf"]
---

## What changed
Minecraft 26.2 adds the sulfur cube, a cube mob (like slimes and magma cubes) that swallows an item
and takes on behaviour from an "archetype": bouncy, explosive, hot, sticky and so on. The archetypes
are a data-driven registry. Paper exposes the mob, the registry and the item interactions.

## Now
**Entity.** `org.bukkit.entity.SulfurCube` extends `AbstractCubeMob`, `Shearable`, `Bucketable`
and `Ageable`:

- `int getFuseTicks()` (`-1` when not exploding), `void setFuseTicks(int)`.
- `boolean canExplode()`, `boolean ignite()`, `boolean ignite(boolean imminent)`: start the fuse if
  the cube can explode; the time comes from its archetype, and `imminent` shortens it. Ignition can
  be cancelled with `EntityIgniteEvent`; the explosion fires `ExplosionPrimeEvent` and obeys the
  `mobGriefing` game rule.
- `boolean swallow(ItemStack)` (build 125): swallow an item with vanilla logic (drops the previous
  item, plays the sound, ignores babies). `ItemStack getEquipped()` / `void setEquipped(ItemStack)`
  read and write the swallowed item directly (it is held in `EquipmentSlot.BODY`).
- `EntityType.SULFUR_CUBE`, `Material.SULFUR_CUBE_BUCKET`, `Material.SULFUR_CUBE_SPAWN_EGG`.

**Archetypes.** `SulfurCube.Archetype` (`Keyed`) with constants `BOUNCY`, `EXPLOSIVE`, `FAST_FLAT`,
`FAST_SLIDING`, `HIGH_RESISTANCE`, `HOT`, `LIGHT`, `REGULAR`, `SLOW_BOUNCY`, `SLOW_FLAT`,
`SLOW_SLIDING`, `STICKY`. The registry is `RegistryKey.SULFUR_CUBE_ARCHETYPE` (keys in
`SulfurCubeArchetypeKeys`) and can be modified or extended through
`RegistryEvents.SULFUR_CUBE_ARCHETYPE`. `SulfurCubeArchetypeRegistryEntry` exposes `items()` (the
item set that selects this archetype), `attributeModifiers()`, `buoyant()`, `explosion()`,
`contactDamage()`, `knockbackModifiers()` and `soundSettings()`, each with a builder setter.

**Events.**

- `SulfurCubeSwallowItemEvent` (build 96, cancellable): `getPlayer()`, `getOldItem()`,
  `getNewItem()`, `setNewItem(ItemStack)`, `getEntity()` returns the `SulfurCube`. If you change the
  new item, the cube swallows your item and the player's item is not consumed.
- `EntityKnockbackByEntityEvent` fires when a player punches a sulfur cube (`d26bcd80c9`).
- `EntityUnleashEvent` is called after the explosion prime event for a leashed sulfur cube
  (`528ed2b76a`).
- `EntityCollideWithEntityEvent` fires when a player pushes a sulfur cube (build 126, `c646fafccf`).

**Item component.** `DataComponentTypes.SULFUR_CUBE_CONTENT` with
`SulfurCubeContent.sulfurCubeContent(ItemStack absorbedItem)` and `absorbedItem()`, for example on a
sulfur cube bucket.

Related vanilla additions: damage type `DamageType.SULFUR_CUBE_HOT`, damage type tag
`DamageTypeTags.SULFUR_CUBE_WITH_BLOCK_IMMUNE_TO`, item tags `SULFUR_CUBE_SWALLOWABLE`, `SULFUR_CUBE_FOOD` and one `SULFUR_CUBE_ARCHETYPE_*` tag per archetype,
`VanillaGoal.SULFUR_CUBE_SEARCH_FOR_ITEMS` and `SULFUR_CUBE_TEMPT`, particle `SULFUR_CUBE_GOO`.

## How to use
```java
@EventHandler
public void onSwallow(SulfurCubeSwallowItemEvent event) {
    if (event.getNewItem().getType() == Material.TNT
            && !event.getPlayer().hasPermission("cubes.explosive")) {
        event.setCancelled(true);
    }
}

// Spawn a cube holding an item; the item decides the archetype (see the
// ItemTypeTagKeys.SULFUR_CUBE_ARCHETYPE_* tags), which decides whether it can explode
SulfurCube cube = world.spawn(location, SulfurCube.class, c -> c.setEquipped(ItemStack.of(Material.TNT)));
if (cube.canExplode()) {
    cube.ignite(true);
}
```
