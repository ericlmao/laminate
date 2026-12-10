---
title: "Fish hooks can be reeled in from code, and hook state changes have an event"
summary: "FishHook#retrieve(EquipmentSlot) reels a hook in as if the player used the rod, and FishHookStateChangeEvent fires before a hook changes between flying, hooked and bobbing."
version: "1.21.5"
build: 39
date: 2025-04-27
type: added
breaking: false
areas: [entities, events]
classes:
  - org.bukkit.entity.FishHook
  - io.papermc.paper.event.entity.FishHookStateChangeEvent
prs: [12310, 12165]
commits: ["f8fa4f6f5e", "d683970d40"]
---

## What changed
Plugins could remove a hook but not reel it in with the vanilla logic (pulling hooked entities,
giving loot, damaging the rod), and there was no event when a hook landed in water or hooked an entity.

## Now
- `int FishHook#retrieve(EquipmentSlot slot)`: retrieves the hook to the casting player. `slot`
  is the hand holding the rod (`HAND` or `OFF_HAND`). Returns the durability damage that would
  be applied to the rod. Fires the usual events (such as `PlayerFishEvent`), which may cancel it.
  Throws `IllegalStateException` if there is no casting player or no fishing rod in that slot.
- `FishHookStateChangeEvent` (build 78, not cancellable): `getEntity()` returns the `FishHook`,
  `getNewHookState()` the `FishHook.HookState` it is switching to. The current state is still
  `FishHook#getState()`.

## How to use
```java
@EventHandler
public void onHookState(FishHookStateChangeEvent event) {
    if (event.getNewHookState() == FishHook.HookState.HOOKED_ENTITY
        && event.getEntity().getHookedEntity() instanceof Player hooked) {
        hooked.sendMessage(Component.text("You were hooked!"));
    }
}

// auto-reel after 5 seconds in water
Bukkit.getScheduler().runTaskLater(plugin, () -> {
    if (hook.isValid() && hook.getState() == FishHook.HookState.BOBBING) {
        hook.retrieve(EquipmentSlot.HAND);
    }
}, 100L);
```
