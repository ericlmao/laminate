---
title: "AsyncPlayerPreLoginEvent now exposes the hostname the player connected with"
summary: "AsyncPlayerPreLoginEvent#getHostname() returns the address the client typed (for example play.example.com), so plugins can route or reject logins by domain before the player joins."
version: "1.18.1"
build: 150
date: 2022-01-12
type: added
breaking: false
areas: [events, players, network]
classes:
  - org.bukkit.event.player.AsyncPlayerPreLoginEvent
prs: [6656]
commits: ["ebaca20edd"]
---

## What changed
`AsyncPlayerPreLoginEvent` gained `@NotNull String getHostname()`: "the hostname that the player used
to connect to the server, or blank if unknown". A new constructor takes the hostname as the last
argument; the previous Paper constructor (with `PlayerProfile`) is deprecated and passes `""`.

## Before
The hostname was only available later, in `PlayerLoginEvent#getHostname()` on the main thread, or in
Paper's `PlayerHandshakeEvent`.

## Now
```java
public String getHostname();
public AsyncPlayerPreLoginEvent(String name, InetAddress ipAddress, InetAddress rawAddress,
        UUID uniqueId, PlayerProfile profile, String hostname);
```

## How to use
```java
@EventHandler
public void onPreLogin(AsyncPlayerPreLoginEvent event) {
    if (event.getHostname().startsWith("beta.") && !betaTesters.contains(event.getUniqueId())) {
        event.disallow(AsyncPlayerPreLoginEvent.Result.KICK_WHITELIST,
            Component.text("The beta address is for testers only."));
    }
}
```
