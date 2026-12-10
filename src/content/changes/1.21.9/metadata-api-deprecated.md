---
title: "The Metadata API (setMetadata/getMetadata) is deprecated"
summary: "Metadatable, MetadataValue, FixedMetadataValue and the rest of org.bukkit.metadata are deprecated because stored values leak; use PersistentDataContainer for saved data and your own map for temporary data."
version: "1.21.9"
build: 1
date: 2025-09-17
type: deprecated
breaking: false
areas: [persistence, entities]
classes:
  - org.bukkit.metadata.Metadatable
  - org.bukkit.metadata.MetadataValue
  - org.bukkit.metadata.FixedMetadataValue
  - org.bukkit.metadata.LazyMetadataValue
  - org.bukkit.metadata.MetadataStore
prs: []
commits: ["810b3c6cd6"]
---

## What changed
All nine types in `org.bukkit.metadata` are now `@Deprecated` (not for removal). The javadoc
explains why: values attached with `setMetadata` are never cleaned up when an entity is
removed, which causes memory leaks, and the API suggests the data is persistent when it is not.

Because `Entity`, `Block`, `World` and `Player` all extend `Metadatable`, every
`setMetadata`/`getMetadata`/`hasMetadata`/`removeMetadata` call now shows a deprecation warning.

## Before
```java
entity.setMetadata("boss", new FixedMetadataValue(plugin, true));
boolean boss = entity.hasMetadata("boss");
```

## Now
The deprecation message (reworded in 1.21.11-rc2, PR 13371) recommends:
- `PersistentDataContainer` for data that should be saved with the entity, item or block.
- For temporary values, a `Map` owned by your plugin, cleaned up with
  `EntityAddToWorldEvent` / `EntityRemoveFromWorldEvent`.

## How to use
```java
private final NamespacedKey bossKey = new NamespacedKey(plugin, "boss");

void markBoss(Entity entity) {
    entity.getPersistentDataContainer().set(bossKey, PersistentDataType.BOOLEAN, true);
}

boolean isBoss(Entity entity) {
    return entity.getPersistentDataContainer().has(bossKey, PersistentDataType.BOOLEAN);
}
```

For transient state:
```java
private final Map<UUID, Long> lastHit = new HashMap<>();

@EventHandler
public void onRemove(EntityRemoveFromWorldEvent event) {
    lastHit.remove(event.getEntity().getUniqueId());
}
```

## Migration
The API is not marked for removal, so existing code keeps working. New code should not use it.
