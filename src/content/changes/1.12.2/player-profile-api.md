---
title: "Paper's PlayerProfile API replaces Mojang's GameProfile"
summary: "com.destroystokyo.paper.profile.PlayerProfile gives plugins a stable way to create, read and fill player profiles (UUID, name, skin textures) without touching authlib."
version: "1.12.2"
build: 1306
date: 2018-01-19
type: added
breaking: false
areas: [players, network]
classes:
  - com.destroystokyo.paper.profile.PlayerProfile
  - com.destroystokyo.paper.profile.ProfileProperty
  - org.bukkit.Bukkit
  - org.bukkit.Server
prs: []
commits: ["71c18fd5c9", "e3e257562f", "b8a672dd94", "658eca0c22", "b29f5c05c1", "8173d569d6"]
---

## What changed
Paper added its own profile abstraction in `com.destroystokyo.paper.profile`:

- `PlayerProfile`: a name, a UUID and a set of properties (such as the `textures` property that holds
  the skin). It can be completed from the server's user cache or from Mojang.
- `ProfileProperty`: an immutable name/value/signature triple.
- `Bukkit.createProfile(...)` factories.

It was built so plugins no longer need Mojang's authlib `GameProfile`, which the API had exposed
since [1.12](/laminate/changes/1.12/profile-lookup-events/). The same release moved the profile events,
`Player`, skulls and the server list ping over to it (see the related entries below).

Later commits on 1.12.2 extended it:

- `complete()` (`e3e257562f`) looks the profile up from Mojang; `complete(boolean textures)` and
  `hasTextures()` / `hasProperty(String)` (`b8a672dd94`) control whether skin textures are fetched.
- `setName`, `setId` and `completeFromCache()` (`658eca0c22`).
- `Bukkit.getPlayerUniqueId(String)` (`b29f5c05c1`) resolves a name to a UUID (offline-mode UUID when the
  server is in offline mode, `null` if the name is unknown in online mode).

## Before
Plugins that needed skins (skull textures, NPCs, disguises) imported `com.mojang.authlib.GameProfile`
from the server jar or via reflection, and broke whenever Mojang changed authlib.

## Now
```java
// com.destroystokyo.paper.profile.PlayerProfile (as of the final 1.12.2 build)
@Nullable String getName();
String setName(@Nullable String name);
@Nullable UUID getId();
UUID setId(@Nullable UUID uuid);
@Nonnull Set<ProfileProperty> getProperties();
boolean hasProperty(String property);
void setProperty(ProfileProperty property);
void setProperties(Collection<ProfileProperty> properties);
boolean removeProperty(String property);
void clearProperties();
boolean isComplete();              // has UUID and name
boolean completeFromCache();       // no network call
boolean complete();                // complete(true)
boolean complete(boolean textures);// blocking network call, run it async
boolean hasTextures();

// org.bukkit.Bukkit
static PlayerProfile createProfile(@Nonnull UUID uuid);
static PlayerProfile createProfile(@Nonnull String name);
static PlayerProfile createProfile(@Nullable UUID uuid, @Nullable String name);
@Nullable static UUID getPlayerUniqueId(String playerName);
```
On 1.12.2 `PlayerProfile` also has a deprecated `GameProfile getGameProfile()` bridge; it was removed in 1.13.

## How to use
```java
// Fetch a skin off the main thread, then use it on the main thread
Bukkit.getScheduler().runTaskAsynchronously(plugin, () -> {
    PlayerProfile profile = Bukkit.createProfile("Notch");
    if (profile.complete(true) && profile.hasTextures()) {
        Bukkit.getScheduler().runTask(plugin, () -> applySkin(profile));
    }
});
```
`complete(...)` makes a request to Mojang and blocks; never call it on the main thread.
