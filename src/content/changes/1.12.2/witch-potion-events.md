---
title: "Plugins can now control which potions witches use"
summary: "WitchReadyPotionEvent, WitchConsumePotionEvent and WitchThrowPotionEvent let plugins change or cancel the potion a witch picks, drinks or throws."
version: "1.12.2"
build: 1417
date: 2018-05-17
type: added
breaking: false
areas: [entities, events, potions]
classes:
  - com.destroystokyo.paper.event.entity.WitchReadyPotionEvent
  - com.destroystokyo.paper.event.entity.WitchConsumePotionEvent
  - com.destroystokyo.paper.event.entity.WitchThrowPotionEvent
prs: []
commits: ["5e644e2637", "dc7680211c", "3eb1cdef72", "b97e5124e4"]
---

## What changed
Three cancellable events in `com.destroystokyo.paper.event.entity`:

- `WitchReadyPotionEvent` (`b97e5124e4`): the witch is readying a potion to hold and use.
- `WitchConsumePotionEvent` (`dc7680211c`): the witch drinks the potion in her hand to buff herself.
- `WitchThrowPotionEvent` (`5e644e2637`): the witch throws a potion at a target. `3eb1cdef72` (fix for
  #1129) widened the target from `Player` to `LivingEntity`, because witches also throw at other mobs.

All three expose `getPotion()` / `setPotion(ItemStack)` (the set item is cloned). Setting the potion to
`null` counts as cancelled.

## Before
Witch behaviour could only be changed by replacing the entity's AI through NMS.

## Now
```java
// all three
public Witch getEntity();
public ItemStack getPotion();
public void setPotion(ItemStack potion);

// WitchThrowPotionEvent
public LivingEntity getTarget();
```

## How to use
```java
@EventHandler
public void onThrow(WitchThrowPotionEvent event) {
    if (event.getTarget() instanceof Player) {
        ItemStack slowness = new ItemStack(Material.SPLASH_POTION);
        PotionMeta meta = (PotionMeta) slowness.getItemMeta();
        meta.setBasePotionData(new PotionData(PotionType.SLOWNESS));
        slowness.setItemMeta(meta);
        event.setPotion(slowness);
    }
}
```
