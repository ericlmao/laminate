---
title: "org.bukkit.Keyed now extends Adventure's Keyed"
summary: "Every Bukkit Keyed type (Material, Sound, EntityType, Enchantment, ...) now has key(), returning an Adventure Key, so it can be passed directly to Adventure APIs that take a Keyed."
version: "1.18.1"
build: 73
date: 2021-12-13
type: changed
breaking: false
areas: [registry, text]
classes:
  - org.bukkit.Keyed
prs: [7090]
commits: ["df1301b53a"]
---

## What changed
`org.bukkit.Keyed` now extends `net.kyori.adventure.key.Keyed` and implements its single method as a
default:

```java
public interface Keyed extends net.kyori.adventure.key.Keyed {
    NamespacedKey getKey();

    @Override
    default net.kyori.adventure.key.@NotNull Key key() {
        return this.getKey();
    }
}
```
`NamespacedKey` already implemented Adventure's `Key`, so `key()` returns the same object as
`getKey()`.

## Before
```java
Key key = Key.key(sound.getKey().getNamespace(), sound.getKey().getKey());
```

## Now
Any Bukkit `Keyed` value is an Adventure `Keyed` too.

## How to use
```java
// org.bukkit.Sound is Keyed, so its Adventure key is one call away
player.playSound(net.kyori.adventure.sound.Sound.sound(
    org.bukkit.Sound.ENTITY_EXPERIENCE_ORB_PICKUP.key(),
    net.kyori.adventure.sound.Sound.Source.PLAYER, 1f, 1f));
```

## Migration
Classes that implement both `org.bukkit.Keyed` and `net.kyori.adventure.key.Keyed` with different
`key()` implementations should check that their override still does what they want.
