---
title: "You can now cancel TNT being primed and see what primed it"
summary: "TNTPrimeEvent fires before a TNT block turns into primed TNT, with the reason (fire, redstone, explosion, item, projectile) and the entity responsible."
version: "1.13"
build: 70
date: 2018-07-16
type: added
breaking: false
areas: [blocks, events]
classes:
  - com.destroystokyo.paper.event.block.TNTPrimeEvent
prs: []
commits: ["b854308c88"]
---

## What changed
`com.destroystokyo.paper.event.block.TNTPrimeEvent` is called when a TNT block is about to turn into a
`TNTPrimed` entity. Cancelling leaves the TNT block as it is.

`getReason()` returns a `PrimeReason`: `EXPLOSION` (chain reaction), `FIRE`, `ITEM` (flint and steel or
fire charge), `PROJECTILE` (flaming arrow) or `REDSTONE`. `getPrimerEntity()` is `null` for `REDSTONE`
and `FIRE`, set for `ITEM` and `PROJECTILE`, and may be `null` for `EXPLOSION`.

## Before
There was no event for TNT being lit; plugins could only react once the `TNTPrimed` entity existed,
without knowing who or what lit it.

## Now
```java
public PrimeReason getReason();
@Nullable public Entity getPrimerEntity();
public boolean isCancelled();
public void setCancelled(boolean cancel);
```

## How to use
```java
@EventHandler
public void onPrime(TNTPrimeEvent event) {
    if (event.getReason() == TNTPrimeEvent.PrimeReason.ITEM
            && event.getPrimerEntity() instanceof Player
            && !canBuild((Player) event.getPrimerEntity(), event.getBlock())) {
        event.setCancelled(true);
    }
}
```
