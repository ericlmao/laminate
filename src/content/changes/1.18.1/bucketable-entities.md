---
title: "Fish and axolotls share a Bucketable interface"
summary: "io.papermc.paper.entity.Bucketable exposes whether an entity came from a bucket, its bucket item and its pickup sound; Fish and Axolotl implement it."
version: "1.18.1"
build: 114
date: 2021-12-30
type: added
breaking: false
areas: [entities, items]
classes:
  - io.papermc.paper.entity.Bucketable
  - org.bukkit.entity.Fish
  - org.bukkit.entity.Axolotl
prs: [7204]
commits: ["a99a33cdd9"]
---

## What changed
Minecraft has a common "bucketable" behaviour for mobs that can be picked up with a water bucket.
Paper exposes it as `io.papermc.paper.entity.Bucketable`, implemented by `Fish` (cod, salmon,
pufferfish, tropical fish) and `Axolotl`.

## Before
There was no API for the "from bucket" flag, which stops a mob from despawning, and no way to get the
matching bucket item.

## Now
```java
public interface Bucketable extends Entity {
    boolean isFromBucket();
    void setFromBucket(boolean fromBucket);
    @NotNull ItemStack getBaseBucketItem();   // the entity in bucket form
    @NotNull Sound getPickupSound();          // sound played when bucketed
}
```

## How to use
```java
@EventHandler
public void onSpawn(CreatureSpawnEvent event) {
    if (event.getEntity() instanceof Bucketable bucketable
            && event.getSpawnReason() == CreatureSpawnEvent.SpawnReason.NATURAL) {
        bucketable.setFromBucket(true); // keep naturally spawned aquarium fish from despawning
    }
}
```
