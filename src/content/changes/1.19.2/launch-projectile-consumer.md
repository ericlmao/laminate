---
title: "Configure a projectile before it enters the world with launchProjectile(..., Consumer)"
summary: "ProjectileSource#launchProjectile(Class, Vector, Consumer) runs your code on the projectile before it is added to the world, so listeners and clients see it fully configured."
version: "1.19.2"
build: 154
date: 2022-09-20
type: added
breaking: false
areas: [entities]
classes:
  - org.bukkit.projectiles.ProjectileSource
prs: [8374]
commits: ["ea777c345b"]
---

## What changed
`World#spawn` already had a `Consumer` overload that runs before the entity is added. Projectiles
launched by a `ProjectileSource` (players, mobs, dispensers) now have the same option.

## Before
`launchProjectile` returned a projectile that was already in the world. Anything you changed
afterwards (custom name, PDC, item) happened after it had been added, so code reacting to the spawn
saw the unconfigured projectile.

## Now
```java
<T extends Projectile> T launchProjectile(Class<? extends T> projectile,
                                           @Nullable Vector velocity,
                                           @Nullable org.bukkit.util.Consumer<T> function)
```
The function runs before the entity is added to the world. During the function the entity is not
in the world yet, so operations such as teleporting it are undefined.

## How to use
```java
NamespacedKey key = new NamespacedKey(plugin, "explosive");
player.launchProjectile(Snowball.class, null, snowball -> {
    snowball.getPersistentDataContainer().set(key, PersistentDataType.BYTE, (byte) 1);
    snowball.setItem(new ItemStack(Material.FIRE_CHARGE));
});
```
