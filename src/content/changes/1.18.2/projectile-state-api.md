---
title: "Fireworks, thrown potions, arrows and fishing hooks expose more state"
summary: "Firework item and flight ticks, ThrownPotion#getPotionMeta/setPotionMeta, AbstractArrow no-physics, and FishHook wait time."
version: "1.18.2"
build: 233
date: 2022-03-06
type: added
breaking: false
areas: [entities, items]
classes:
  - org.bukkit.entity.Firework
  - org.bukkit.entity.ThrownPotion
  - org.bukkit.entity.AbstractArrow
  - org.bukkit.entity.FishHook
prs: [7263, 5731, 5595]
commits: ["d9bf5e740b", "1790528a61", "c8e49cc53e"]
---

## What changed
```java
// Firework (#5731)
@NotNull ItemStack getItem();                    // the firework rocket item
void setItem(@Nullable ItemStack itemStack);     // explosion effects come from this item; adjusts detonation ticks
int getTicksFlown();         void setTicksFlown(int ticks);       // above detonation ticks = explodes
int getTicksToDetonate();    void setTicksToDetonate(int ticks);

// ThrownPotion (#5731)
@NotNull PotionMeta getPotionMeta();
void setPotionMeta(@NotNull PotionMeta meta);

// AbstractArrow (#7263)
void setNoPhysics(boolean noPhysics);   // "noclip": the arrow passes through blocks
boolean hasNoPhysics();

// FishHook (#5595)
int getWaitTime();           void setWaitTime(int ticks);         // ticks until a fish bites
```

## Before
A firework's lifetime and a hook's bite timer were only reachable through NMS; a thrown potion's
effects could only be changed by replacing its whole `ItemStack`.

## How to use
```java
@EventHandler
public void onLaunch(ProjectileLaunchEvent event) {
    if (event.getEntity() instanceof Firework firework) {
        firework.setTicksToDetonate(10); // short-fuse fireworks
    }
}

@EventHandler
public void onFish(PlayerFishEvent event) {
    if (event.getState() == PlayerFishEvent.State.FISHING) {
        event.getHook().setWaitTime(40); // bite within 2 seconds
    }
}
```
