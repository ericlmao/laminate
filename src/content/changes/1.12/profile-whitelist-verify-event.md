---
title: "Plugins can now decide who passes the whitelist"
summary: "ProfileWhitelistVerifyEvent fires when the server checks whether a connecting player is whitelisted, and lets plugins allow or deny them and change the kick message."
version: "1.12"
build: 1165
date: 2017-07-28
type: added
breaking: false
areas: [players, events]
classes:
  - com.destroystokyo.paper.event.profile.ProfileWhitelistVerifyEvent
prs: []
commits: ["5b6dfbc428"]
---

## What changed
`com.destroystokyo.paper.event.profile.ProfileWhitelistVerifyEvent` is called whenever the server needs
to know if a joining player is whitelisted. A plugin can flip the result and set its own kick
message. It also tells you whether the whitelist is on at all and whether the player passed only
because they are an operator.

## Before
Plugins with their own whitelist (database, website, Discord link) had to listen to
`PlayerLoginEvent`/`AsyncPlayerPreLoginEvent` and kick manually, while keeping vanilla's whitelist off
or in sync.

## Now
```java
public GameProfile getProfile();          // 1.12; PlayerProfile getPlayerProfile() from 1.12.2
public boolean isWhitelisted();
public void setWhitelisted(boolean whitelisted); // false denies the login
public boolean isOp();
public boolean isWhitelistEnabled();
public String getKickMessage();
public void setKickMessage(String kickMessage);  // null = server default
```

## How to use
```java
@EventHandler
public void onWhitelist(ProfileWhitelistVerifyEvent event) {
    if (!event.isWhitelistEnabled()) {
        return;
    }
    UUID id = event.getProfile().getId();
    if (linkedAccounts.contains(id)) {
        event.setWhitelisted(true);
    } else {
        event.setKickMessage("Link your account at example.org to join.");
    }
}
```

## Migration
On 1.12 the profile is Mojang's `com.mojang.authlib.GameProfile`. From 1.12.2 use
`getPlayerProfile()`; `getProfile()` was removed in 1.13.
