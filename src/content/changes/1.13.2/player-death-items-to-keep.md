---
title: "PlayerDeathEvent#getItemsToKeep lets players keep chosen items on death"
summary: "A mutable list of items the player keeps in their inventory after dying, like a per-item keepInventory."
version: "1.13.2"
build: 590
date: 2019-03-28
type: added
breaking: false
areas: [players, items, events]
classes:
  - org.bukkit.event.entity.PlayerDeathEvent
prs: []
commits: ["be067fea11", "a73444b0e1", "4a0da388da", "e42b8d1c0c"]
---

## What changed
`PlayerDeathEvent#getItemsToKeep()` returns a mutable list of items the player should retain in their
inventory on death, similar to the `keepInventory` game rule but per item. Items you add must also be
removed from `getDrops()`, or they are duplicated. Adding an item the player did not have puts it into
their inventory when they die, so they have it after respawning (for example a note with their death
coordinates).

`a73444b0e1`, `4a0da388da` and `e42b8d1c0c` expanded and fixed the javadoc example.

## Before
Soulbound-item plugins removed the items from the drops, stored them, and gave them back in
`PlayerRespawnEvent`.

## Now
```java
public List<ItemStack> getItemsToKeep();
```

## How to use
```java
@EventHandler(ignoreCancelled = true)
public void onPlayerDeath(PlayerDeathEvent event) {
    for (Iterator<ItemStack> it = event.getDrops().iterator(); it.hasNext(); ) {
        ItemStack drop = it.next();
        List<String> lore = drop.getLore();
        if (lore != null && !lore.isEmpty() && lore.get(0).contains("(SOULBOUND)")) {
            it.remove();
            event.getItemsToKeep().add(drop);
        }
    }
}
```
