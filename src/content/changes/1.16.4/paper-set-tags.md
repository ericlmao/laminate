---
title: "Paper set tags were generalised and now include entity type tags"
summary: "A new io.papermc.paper.tag.BaseTag backs MaterialSetTag and the new EntitySetTag; EntityTags adds UNDEADS, HORSES, MINECARTS, SPLITTING_MOBS and WATER_BASED, and MaterialTags gained coral, door and enchantable tags."
version: "1.16.4"
build: 389
date: 2021-01-04
type: added
breaking: true
areas: [entities, items, blocks]
classes:
  - io.papermc.paper.tag.BaseTag
  - io.papermc.paper.tag.EntitySetTag
  - io.papermc.paper.tag.EntityTags
  - com.destroystokyo.paper.MaterialSetTag
  - com.destroystokyo.paper.MaterialTags
prs: [4987]
commits: ["5869669498", "85c906e896", "be81b4f5c5", "975d187034", "544c5c278b"]
---

## What changed

Paper's custom `Tag<Material>` builder, `MaterialSetTag`, was rewritten on top of a generic
`BaseTag<T extends Keyed, C>` so the same builder methods work for other `Keyed` types. The first
new user is `EntitySetTag` for `EntityType`, with a set of ready-made `EntityTags`.

## Now

```java
// io.papermc.paper.tag.BaseTag<T extends Keyed, C extends BaseTag<T, C>> implements Tag<T>
C add(Tag<T>... tags);       C add(T... values);       C add(Collection<T> values);
C add(Predicate<T> filter);  C contains(String with);  C startsWith(String with);  C endsWith(String with);
C not(Tag<T>... tags);       C not(T... values);       C not(Collection<T> values);
C not(Predicate<T> filter);  C notContains(String with); C notStartsWith(String with); C notEndsWith(String with);
C ensureSize(String label, int size);

// io.papermc.paper.tag.EntitySetTag extends BaseTag<EntityType, EntitySetTag>
public EntitySetTag(NamespacedKey key, Predicate<EntityType> filter);
public EntitySetTag(NamespacedKey key, EntityType... values);
public EntitySetTag(NamespacedKey key, Collection<EntityType> values);
```

- `EntityTags`: `UNDEADS`, `HORSES`, `MINECARTS`, `SPLITTING_MOBS`, `WATER_BASED` (5869669498).
- `MaterialTags`: `CORAL`, `CORAL_FANS`, `CORAL_BLOCKS` (85c906e896; `CORAL_BLOCKS` was briefly
  removed by be81b4f5c5 and re-added by 544c5c278b), `DOORS`, `WOODEN_DOORS` (975d187034) and
  `ENCHANTABLE` (be81b4f5c5).
- `MaterialSetTag` now `extends BaseTag<Material, MaterialSetTag>`. Its builder methods are now
  inherited from `BaseTag` (and it gained `notContains(String)`); `add(MaterialSetTag...)` and
  `not(MaterialSetTag)` are gone, covered by the `Tag<Material>...` overloads.

## How to use

```java
@EventHandler
public void onDamage(EntityDamageByEntityEvent event) {
    if (EntityTags.UNDEADS.isTagged(event.getEntityType()) && isHolyWeapon(event.getDamager())) {
        event.setDamage(event.getDamage() * 1.5);
    }
}

// Your own entity tag
EntitySetTag flyers = new EntitySetTag(new NamespacedKey(plugin, "flyers"),
    EntityType.BAT, EntityType.BEE, EntityType.PARROT, EntityType.PHANTOM, EntityType.BLAZE);
```

## Migration

Source code that builds `MaterialSetTag`s compiles unchanged. Plugins compiled against the old
class must be recompiled: the builder methods now live on `BaseTag` with an erased return type, so
calls compiled against `MaterialSetTag#add(...)`, `not(...)` and the other builders fail with
`NoSuchMethodError`.

1.16.5 fixed `BaseTag`'s collection constructor, which ignored the passed values (e9a87b72be).
