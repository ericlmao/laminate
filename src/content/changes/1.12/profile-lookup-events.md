---
title: "Plugins can now intercept and cache Mojang profile lookups"
summary: "PreLookupProfileEvent lets a plugin answer a name-to-UUID lookup itself, and LookupProfileEvent reports every profile the server fetched from Mojang."
version: "1.12"
build: 1128
date: 2017-06-18
type: added
breaking: false
areas: [players, events, network]
classes:
  - com.destroystokyo.paper.event.profile.PreLookupProfileEvent
  - com.destroystokyo.paper.event.profile.LookupProfileEvent
prs: []
commits: ["1ebe37e5a3"]
---

## What changed
Paper wraps the server's Mojang profile repository, so every name-to-profile lookup it makes now fires
two new events in `com.destroystokyo.paper.event.profile`:

- `PreLookupProfileEvent` before the network request. If a plugin sets the UUID (and, if needed, the
  properties such as textures), the server skips the Mojang call.
- `LookupProfileEvent` after a successful lookup, with the resulting profile, so plugins can cache it.

On 1.12 both events expose Mojang's authlib types (`GameProfile`, `Property`). Paper added authlib
(version 1.5.25) as a compile dependency of the API for this. Those authlib signatures were deprecated
in [1.12.1](/laminate/changes/1.12.1/authlib-profile-events-deprecated/), moved to Paper's own
`PlayerProfile` in 1.12.2 and removed in 1.13.

Neither event guarantees a thread; check `event.isAsynchronous()`.

## Before
Every name lookup went to Mojang. Networks with their own UUID database had no hook to answer lookups
locally.

## Now
```java
// PreLookupProfileEvent (1.12)
public String getName();
@Nullable public UUID getUUID();
public void setUUID(@Nullable UUID uuid);
public Multimap<String, Property> getProperties();
public void setProperties(Multimap<String, Property> properties);
public void addProperties(Multimap<String, Property> properties);

// LookupProfileEvent (1.12)
public GameProfile getProfile();
```

## How to use
```java
private final Map<String, UUID> uuidCache = new ConcurrentHashMap<>();

@EventHandler
public void onPreLookup(PreLookupProfileEvent event) {
    UUID cached = uuidCache.get(event.getName().toLowerCase(Locale.ROOT));
    if (cached != null) {
        event.setUUID(cached); // skips the Mojang request for the UUID
    }
}

@EventHandler
public void onLookup(LookupProfileEvent event) {
    GameProfile profile = event.getProfile();
    uuidCache.put(profile.getName().toLowerCase(Locale.ROOT), profile.getId());
}
```
