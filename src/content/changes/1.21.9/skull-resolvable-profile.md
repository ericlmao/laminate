---
title: "Skull blocks now take a ResolvableProfile, and the owner methods are deprecated"
summary: "Skull#getProfile and Skull#setProfile(ResolvableProfile) set a placed head's skin the same way the item component does; hasOwner, getOwningPlayer, setOwningPlayer and the PlayerProfile getter/setter are deprecated."
version: "1.21.9"
build: 32
date: 2025-09-29
type: added
breaking: false
areas: [blocks]
classes:
  - org.bukkit.block.Skull
  - io.papermc.paper.datacomponent.item.ResolvableProfile
prs: [13095]
commits: ["79198b18b7"]
---

## What changed
Placed player heads store the same profile data as the item `profile` component. Paper now
exposes it directly on the `Skull` block state, so skin patches, dynamic profiles and static
properties all survive a round trip.

## Before
```java
skull.setOwningPlayer(offlinePlayer);
// or
skull.setPlayerProfile(paperProfile);
```

## Now
- `@Nullable ResolvableProfile Skull#getProfile()`
- `void Skull#setProfile(@Nullable ResolvableProfile profile)` (`null` clears it)

Deprecated since 1.21.9: `hasOwner()` (use `getProfile() != null`), `getOwningPlayer()`,
`setOwningPlayer(OfflinePlayer)`, `getPlayerProfile()`, `setPlayerProfile(PlayerProfile)`. The
older deprecated `getOwner()`, `setOwner(String)`, `getOwnerProfile()` and
`setOwnerProfile(...)` now point to the new methods.

## How to use
```java
if (block.getState() instanceof Skull skull) {
    skull.setProfile(ResolvableProfile.resolvableProfile(player.getPlayerProfile()));
    skull.update();
}
```

## Migration
Replace `setOwningPlayer(p)` with `setProfile(ResolvableProfile.resolvableProfile(p.getPlayerProfile()))`
for online players, or build a profile with `ResolvableProfile.resolvableProfile().uuid(id)` /
`.name(name)` when you only know the UUID or name.
