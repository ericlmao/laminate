---
title: "Entities now report why they were removed"
summary: "Entity#getRemovalReason() returns the vanilla removal reason (KILLED, DISCARDED, UNLOADED_TO_CHUNK, UNLOADED_WITH_PLAYER, CHANGED_DIMENSION), and Entity#getRemoveEventCause() returns the cause passed to EntityRemoveEvent."
version: "26.2"
build: 109
date: 2026-08-07
type: added
breaking: false
areas: [entities]
classes:
  - io.papermc.paper.entity.RemovalReason
  - org.bukkit.entity.Entity
prs: [13075]
commits: ["592da1c275"]
---

## What changed
`Entity#isValid()` only says that an entity is gone. Plugins that hold entity references (pets,
holograms, bosses) often need to know whether it died, was unloaded with its chunk, or changed
dimension.

## Now
- `io.papermc.paper.entity.RemovalReason`: `KILLED`, `DISCARDED`, `UNLOADED_TO_CHUNK`,
  `UNLOADED_WITH_PLAYER`, `CHANGED_DIMENSION`, with `shouldDestroy()` (the entity is gone for good)
  and `shouldSave()` (it was saved to its chunk).
- `@Nullable RemovalReason Entity#getRemovalReason()`: `null` while the entity is not removed.
- `@Nullable EntityRemoveEvent.Cause Entity#getRemoveEventCause()`: the cause used for the entity's
  `EntityRemoveEvent`, or `null` if it has not been removed or no cause was supplied.

## How to use
```java
void checkBoss(LivingEntity boss) {
    if (boss.isValid()) {
        return;
    }
    RemovalReason reason = boss.getRemovalReason();
    if (reason == RemovalReason.UNLOADED_TO_CHUNK) {
        // still exists in the saved chunk; re-acquire it when the chunk loads
    } else if (reason != null && reason.shouldDestroy()) {
        endBossFight();
    }
}
```
