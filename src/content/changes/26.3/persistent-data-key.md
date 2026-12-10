---
title: "PersistentDataContainer values can now be accessed through one typed key"
summary: "PersistentDataKey<C> bundles a key with its PersistentDataType so get/set/has/remove need one argument, and getPrimitiveStorageType(Key) estimates what type a stored value has."
version: "26.3"
build: 164
date: 2026-10-08
type: added
breaking: false
areas: [persistence]
classes:
  - io.papermc.paper.persistence.PersistentDataKey
  - io.papermc.paper.persistence.PersistentDataContainerView
  - org.bukkit.persistence.PersistentDataContainer
prs: [14337, 14143]
commits: ["16db242251", "4f4904928f"]
---

## What changed
Every PDC call needed both a `NamespacedKey` and a `PersistentDataType`, and nothing stopped you
from reading a value with a different type than you wrote it with. `PersistentDataKey<C>` stores
the two together, so the type is fixed in one place.

## Before
```java
public static final NamespacedKey KILLS = new NamespacedKey(plugin, "kills");

int kills = pdc.getOrDefault(KILLS, PersistentDataType.INTEGER, 0);
pdc.set(KILLS, PersistentDataType.INTEGER, kills + 1);
```

## Now
- `PersistentDataKey.of(Key key, PersistentDataType<?, C> type)`, with `NamespacedKey key()` and
  `PersistentDataType<?, C> dataType()`.
- On `PersistentDataContainerView`: `has(PersistentDataKey<?>)`, `@Nullable C get(PersistentDataKey<C>)`,
  `C getOrDefault(PersistentDataKey<C>, C)`.
- On `PersistentDataContainer`: `set(PersistentDataKey<C>, C)` and `remove(PersistentDataKey<?>)`.
- `PersistentDataContainerView#getPrimitiveStorageType(Key)` returns the `PersistentDataType`
  constant that matches the stored NBT tag, or `null` if nothing is stored, the type is unknown,
  or the value is an empty list. It cannot know about custom types: a UUID stored with your own
  type is reported as `BYTE_ARRAY`.

The new `PersistentDataKey` methods are default methods that delegate to the existing key + type methods, so data
written either way is interchangeable.

## How to use
```java
public final class Keys {
    public static final PersistentDataKey<Integer> KILLS =
        PersistentDataKey.of(Key.key("myplugin:kills"), PersistentDataType.INTEGER);
}

@EventHandler
public void onKill(PlayerDeathEvent event) {
    Player killer = event.getEntity().getKiller();
    if (killer == null) return;
    PersistentDataContainer pdc = killer.getPersistentDataContainer();
    pdc.set(Keys.KILLS, pdc.getOrDefault(Keys.KILLS, 0) + 1);
}

// Inspecting unknown data, for example in a debug command
PersistentDataType<?, ?> type = pdc.getPrimitiveStorageType(Key.key("otherplugin:data"));
```
