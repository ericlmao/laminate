---
title: "Profile event methods that use Mojang authlib types are deprecated"
summary: "The GameProfile and PropertyMap based methods on PreLookupProfileEvent and LookupProfileEvent are marked for removal in 1.13."
version: "1.12.1"
build: 1193
date: 2017-08-23
type: deprecated
breaking: false
areas: [players, events]
classes:
  - com.destroystokyo.paper.event.profile.PreLookupProfileEvent
  - com.destroystokyo.paper.event.profile.LookupProfileEvent
prs: []
commits: ["85c6f826e4"]
---

## What changed
The [profile lookup events](/laminate/changes/1.12/profile-lookup-events/) from 1.12 expose Mojang's
authlib classes (`GameProfile`, `Property`, `PropertyMap`) directly. Paper marked every method and
constructor that uses them `@Deprecated`, with the note "will be removed with 1.13" (issue #828).

## Now
The methods still work on 1.12.1. Deprecated members include `LookupProfileEvent(GameProfile)`,
`LookupProfileEvent#getProfile()`, and `PreLookupProfileEvent#getProperties()`, `setProperties(...)`,
`addProperties(...)`.

## Migration
Replacements arrived in 1.12.2 with Paper's own
[PlayerProfile API](/laminate/changes/1.12.2/player-profile-api/): use
`LookupProfileEvent#getPlayerProfile()` and `PreLookupProfileEvent#getProfileProperties()`,
`setProfileProperties(Set<ProfileProperty>)` and `addProfileProperties(Set<ProfileProperty>)`.
The authlib-based members were removed in 1.13.
