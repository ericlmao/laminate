---
title: "You can now apply post-processing shader effects to a player's screen"
summary: "Player#postEffects() returns a PlayerPostEffects handle to list, set, add, remove and clear the post-processing effects (by key) shown on that player's client."
version: "26.3"
build: 35
date: 2026-09-22
type: added
breaking: false
areas: [players]
classes:
  - io.papermc.paper.entity.PlayerPostEffects
  - org.bukkit.entity.Player
prs: [14267, 14355]
commits: ["dd9d1031f0", "a4b87cf896"]
---

## What changed
Minecraft 26.3 lets the server tell a client which post-processing effects (full-screen shaders,
identified by key) to apply. Paper exposes the list per player. There was no API for this before.

## Now
`PlayerPostEffects Player#postEffects()`, with:

- `@Unmodifiable List<Key> values()`: the effects currently applied.
- `boolean set(SequencedCollection<Key>)`: replace the list; returns whether it changed.
- `boolean add(Key)` / `boolean remove(Key)` / `boolean clear()`.
- `void update()` (added in build 159): send changes immediately. Normally changes are
  synchronised at the end of the player's tick, so you rarely need this.

The effect keys refer to post effect definitions on the client (vanilla or from a resource pack);
see the Minecraft Wiki page on post-processing effects linked from the javadoc.

## How to use
```java
private static final Key BLUR = Key.key("minecraft:blur");

@EventHandler
public void onDamage(EntityDamageEvent event) {
    if (event.getEntity() instanceof Player player && event.getFinalDamage() > 6) {
        player.postEffects().add(BLUR);
        Bukkit.getScheduler().runTaskLater(plugin, () -> player.postEffects().remove(BLUR), 40L);
    }
}
```
