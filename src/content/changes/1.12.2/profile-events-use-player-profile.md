---
title: "Profile events now use PlayerProfile, and new events let you prefill skins"
summary: "LookupProfileEvent, PreLookupProfileEvent and ProfileWhitelistVerifyEvent gain PlayerProfile-based methods, and PreFillProfileEvent/FillProfileEvent let plugins supply or observe texture lookups."
version: "1.12.2"
build: 1307
date: 2018-01-19
type: added
breaking: false
areas: [players, events]
classes:
  - com.destroystokyo.paper.event.profile.LookupProfileEvent
  - com.destroystokyo.paper.event.profile.PreLookupProfileEvent
  - com.destroystokyo.paper.event.profile.ProfileWhitelistVerifyEvent
  - com.destroystokyo.paper.event.profile.PreFillProfileEvent
  - com.destroystokyo.paper.event.profile.FillProfileEvent
prs: []
commits: ["18e3bf685c", "531981a1cc", "5b72a03bcf", "18ee843380"]
---

## What changed
- `LookupProfileEvent#getPlayerProfile()` replaces `getProfile()` (`18e3bf685c`).
- `PreLookupProfileEvent#getProfileProperties()`, `setProfileProperties(Set<ProfileProperty>)` and
  `addProfileProperties(Set<ProfileProperty>)` replace the authlib `Multimap` methods (`18e3bf685c`).
- `ProfileWhitelistVerifyEvent#getPlayerProfile()` replaces `getProfile()`; its constructor now takes a
  `PlayerProfile` (`531981a1cc`).
- New `PreFillProfileEvent` and `FillProfileEvent` (`5b72a03bcf`) fire around filling a profile's
  properties (textures). `PreFillProfileEvent#setProperties(Collection<ProfileProperty>)` lets a plugin
  supply cached properties and avoid the Mojang call. `FillProfileEvent` reports the result.
- `18ee843380` marks the fill events as asynchronous when they fire off the main thread
  (`super(!Bukkit.isPrimaryThread())`).

## Before
Caching skins required hooking the authlib `MinecraftSessionService` through NMS.

## Now
```java
// PreFillProfileEvent
public PlayerProfile getPlayerProfile();
public void setProperties(@Nonnull Collection<ProfileProperty> properties);

// FillProfileEvent
public PlayerProfile getPlayerProfile();
public Set<ProfileProperty> getProperties();
```

## How to use
```java
private final Map<UUID, Set<ProfileProperty>> textureCache = new ConcurrentHashMap<>();

@EventHandler
public void onPreFill(PreFillProfileEvent event) {
    UUID id = event.getPlayerProfile().getId();
    Set<ProfileProperty> cached = id == null ? null : textureCache.get(id);
    if (cached != null) {
        event.setProperties(cached);
    }
}

@EventHandler
public void onFill(FillProfileEvent event) {
    if (event.getPlayerProfile().getId() != null) {
        textureCache.put(event.getPlayerProfile().getId(), event.getProperties());
    }
}
```

## Migration
The authlib-based members (`getProfile()`, `getProperties()`, `setProperties(Multimap)`,
`addProperties(Multimap)`) stay deprecated on 1.12.2 and were removed in 1.13. Switch to the
`PlayerProfile` / `ProfileProperty` methods listed above.
