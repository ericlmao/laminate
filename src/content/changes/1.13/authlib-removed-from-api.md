---
title: "Mojang authlib is no longer part of the Paper API"
summary: "The deprecated GameProfile-based methods on the profile events and PlayerProfile#getGameProfile() are gone, and authlib is no longer an API dependency. Use PlayerProfile and ProfileProperty."
version: "1.13"
build: 41
date: 2018-07-26
type: removed
breaking: true
areas: [players, events]
classes:
  - com.destroystokyo.paper.profile.PlayerProfile
  - com.destroystokyo.paper.event.profile.LookupProfileEvent
  - com.destroystokyo.paper.event.profile.PreLookupProfileEvent
  - com.destroystokyo.paper.event.profile.ProfileWhitelistVerifyEvent
prs: []
commits: ["e64513b585", "64e27b40d9"]
---

## What changed
As announced in [1.12.1](/laminate/changes/1.12.1/authlib-profile-events-deprecated/), Paper removed
every API member that used Mojang's authlib types, and dropped the `com.mojang:authlib` dependency from
the API POM (`e64513b585`, "Use the PlayerProfile API as a replacement"). `64e27b40d9` removed
`PlayerProfile#getGameProfile()`.

Removed members:

- `LookupProfileEvent#getProfile()` (returned `GameProfile`)
- `PreLookupProfileEvent#getProperties()`, `setProperties(Multimap<String, Property>)`,
  `addProperties(Multimap<String, Property>)`
- `ProfileWhitelistVerifyEvent#getProfile()` (returned `GameProfile`)
- `PlayerProfile#getGameProfile()`

## Before
```java
GameProfile profile = event.getProfile();
String name = profile.getName();
```

## Now
```java
PlayerProfile profile = event.getPlayerProfile();
String name = profile.getName();
```

## Migration
| Removed | Use instead |
| --- | --- |
| `LookupProfileEvent#getProfile()` | `getPlayerProfile()` |
| `PreLookupProfileEvent#getProperties()` | `getProfileProperties()` |
| `PreLookupProfileEvent#setProperties(Multimap)` | `setProfileProperties(Set<ProfileProperty>)` |
| `PreLookupProfileEvent#addProperties(Multimap)` | `addProfileProperties(Set<ProfileProperty>)` |
| `ProfileWhitelistVerifyEvent#getProfile()` | `getPlayerProfile()` |
| `PlayerProfile#getGameProfile()` | the `PlayerProfile` methods themselves |

Plugins that still need authlib classes must take them from the server jar (they are not on the API
classpath any more). See [the PlayerProfile API](/laminate/changes/1.12.2/player-profile-api/).
