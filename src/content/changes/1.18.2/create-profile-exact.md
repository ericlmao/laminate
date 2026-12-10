---
title: "Bukkit#createProfileExact creates profiles that keep the name and UUID you pass"
summary: "createProfile(UUID, String) returns an online player's own profile on a uuid or case-insensitive name match; the new createProfileExact keeps your uuid and name and only copies the player's properties. Bukkit's createPlayerProfile methods are deprecated in favour of createProfile."
version: "1.18.2"
build: 263
date: 2022-03-19
type: added
breaking: false
areas: [players]
classes:
  - org.bukkit.Bukkit
  - org.bukkit.Server
  - com.destroystokyo.paper.profile.PlayerProfile
prs: [7558, 7723, 7688]
commits: ["7b46444bea", "ef6a1a5f99", "47f43da438"]
---

## What changed
`Bukkit.createProfile(UUID uuid, String name)` has always taken a shortcut: if a player with that
UUID or name (compared case-insensitively) is online, it returns a profile built from that player,
including their real UUID and name. That made it impossible to create, for example, a profile with an online player's UUID and skin
but a different name.

- Build 263 (#7558) changed `createProfile` to keep the passed uuid and name and only copy the online
  player's properties (textures).
- That broke plugins that relied on the old behaviour, for example passing a lower-cased name to get
  the player's correctly-cased profile (#7700). Build 302 (#7723) restored the original
  `createProfile` behaviour and moved the new logic into a separate method:

```java
// Bukkit / Server
@NotNull PlayerProfile createProfile(@Nullable UUID uuid, @Nullable String name);      // original behaviour
@NotNull PlayerProfile createProfileExact(@Nullable UUID uuid, @Nullable String name); // new in 1.18.2
```

Both still require at least one of `uuid` and `name`.

The javadoc of `createProfile` now gives an example: with `jeb_` online, `createProfile(null, "JEB_")`
returns a profile named `jeb_` with their UUID and textures. `createProfileExact(null, "JEB_")`
returns a profile named `JEB_` with no UUID, pre-populated with jeb_'s properties.

Paper already marked the upstream `Bukkit.createPlayerProfile(...)` overloads (returning
`org.bukkit.profile.PlayerProfile`) as deprecated; #7688 added javadoc deprecation notes pointing to
the matching `createProfile(...)` method.

## How to use
```java
// A profile named "Shopkeeper" that carries an online player's textures (matched by UUID)
PlayerProfile disguise = Bukkit.createProfileExact(target.getUniqueId(), "Shopkeeper");

// Look up an online player's real profile from user input in any case
PlayerProfile real = Bukkit.createProfile(null, input.toLowerCase(Locale.ROOT));
```

## Migration
Plugins that used `Bukkit.createPlayerProfile(...)` should switch to `Bukkit.createProfile(...)`
(Paper's profile type extends Bukkit's).
