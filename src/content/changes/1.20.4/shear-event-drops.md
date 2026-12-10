---
title: "Shear events let you change what the sheared entity drops"
summary: "PlayerShearEntityEvent and BlockShearEntityEvent have getDrops and setDrops, so plugins can change wool, mushrooms or other shear drops without cancelling the event."
version: "1.20.4"
build: 357
date: 2023-12-28
type: added
breaking: false
areas: [events, entities, items]
classes:
  - org.bukkit.event.player.PlayerShearEntityEvent
  - org.bukkit.event.block.BlockShearEntityEvent
prs: [5678]
commits: ["2c3ccb80f0"]
---

## What changed
Shearing a sheep, mooshroom or snow golem drops items. The shear events (by a
player, or by a dispenser) now carry those drops.

## Before
Changing the drops meant cancelling the event, then re-implementing the shearing (setting
`Sheep#setSheared(true)`, playing the sound, damaging the shears) and dropping your own items.

## Now
- `List<ItemStack> getDrops()`: an unmodifiable list of the items that will drop.
- `void setDrops(List<ItemStack>)`: replaces the drops (the list is copied).

Both on `PlayerShearEntityEvent` and `BlockShearEntityEvent`. The constructors now take the drop
list and are internal.

## How to use
```java
@EventHandler
public void onShear(PlayerShearEntityEvent event) {
    if (event.getEntity() instanceof Sheep) {
        List<ItemStack> doubled = new ArrayList<>();
        for (ItemStack drop : event.getDrops()) {
            doubled.add(drop.clone());
            doubled.add(drop.clone());
        }
        event.setDrops(doubled);
    }
}
```
