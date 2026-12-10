---
title: "Kick, game mode and weather change events now report a cause"
summary: "PlayerKickEvent#getCause(), PlayerGameModeChangeEvent#getCause() plus a cancel message, and WeatherChangeEvent/ThunderChangeEvent#getCause() tell plugins why the change happened; Player#kick(Component, Cause) lets plugins set the cause."
version: "1.16.5"
build: 695
date: 2021-05-18
type: added
breaking: false
areas: [events, players, world]
classes:
  - org.bukkit.event.player.PlayerKickEvent
  - org.bukkit.entity.Player
  - org.bukkit.event.player.PlayerGameModeChangeEvent
  - org.bukkit.event.weather.WeatherChangeEvent
  - org.bukkit.event.weather.ThunderChangeEvent
prs: [5648, 5638, 4832]
commits: ["81a537c1f3", "979135878c", "6f93dc95dc"]
---

## PlayerKickEvent causes

```java
// org.bukkit.event.player.PlayerKickEvent
@NotNull PlayerKickEvent.Cause getCause();
// org.bukkit.entity.Player
void kick(@Nullable Component message, @NotNull PlayerKickEvent.Cause cause);
```

`Cause` values: `PLUGIN`, `WHITELIST`, `BANNED`, `IP_BANNED`, `KICK_COMMAND`, `FLYING_PLAYER`,
`FLYING_VEHICLE`, `TIMEOUT`, `IDLING`, `INVALID_VEHICLE_MOVEMENT`, `INVALID_PLAYER_MOVEMENT`,
`INVALID_ENTITY_ATTACKED`, `INVALID_PAYLOAD`, `SPAM`, `ILLEGAL_ACTION`, `ILLEGAL_CHARACTERS`,
`SELF_INTERACTION`, `DUPLICATE_LOGIN`, `RESTART_COMMAND` (Spigot's `/restart`) and `UNKNOWN`
(fallback, also used by the old constructors). (81a537c1f3)

## PlayerGameModeChangeEvent cause and cancel message

```java
// org.bukkit.event.player.PlayerGameModeChangeEvent
@NotNull Cause getCause();          // PLUGIN, COMMAND, DEFAULT_GAMEMODE, HARDCORE_DEATH, UNKNOWN
@Nullable Component cancelMessage();
void cancelMessage(@Nullable Component message);
```

The cancel message is shown to the command sender when a `/gamemode` change is cancelled. It is
only used when the change came directly from a command. (979135878c)

## Weather causes

```java
// org.bukkit.event.weather.WeatherChangeEvent and ThunderChangeEvent
@NotNull Cause getCause();   // COMMAND, NATURAL, SLEEP, PLUGIN, UNKNOWN
public WeatherChangeEvent(World world, boolean to, Cause cause);
public ThunderChangeEvent(World world, boolean to, Cause cause);
```

The old constructors are deprecated and use `UNKNOWN`. (6f93dc95dc)

## How to use

```java
@EventHandler
public void onKick(PlayerKickEvent event) {
    if (event.getCause() == PlayerKickEvent.Cause.FLYING_PLAYER && event.getPlayer().hasPermission("fly.bypass")) {
        event.setCancelled(true);
    }
}

@EventHandler
public void onWeather(WeatherChangeEvent event) {
    if (event.toWeatherState() && event.getCause() == WeatherChangeEvent.Cause.NATURAL
            && event.getWorld().getName().equals("lobby")) {
        event.setCancelled(true);
    }
}
```
