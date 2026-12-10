---
title: "Beacons now fire events when activated, deactivated or when a player changes the effect"
summary: "BeaconActivatedEvent and BeaconDeactivatedEvent fire when a beacon's beam turns on or off, and PlayerChangeBeaconEffectEvent fires when a player picks effects in the beacon GUI."
version: "1.16.5"
build: 433
date: 2021-01-17
type: added
breaking: false
areas: [events, blocks, potions]
classes:
  - io.papermc.paper.event.block.BeaconActivatedEvent
  - io.papermc.paper.event.block.BeaconDeactivatedEvent
  - io.papermc.paper.event.player.PlayerChangeBeaconEffectEvent
prs: [5121, 5646]
commits: ["56b7935bb9", "a33232d4a6", "525d0e3d37"]
---

## BeaconActivatedEvent / BeaconDeactivatedEvent

```java
// io.papermc.paper.event.block.BeaconActivatedEvent extends BlockEvent
@NotNull Beacon getBeacon();
// io.papermc.paper.event.block.BeaconDeactivatedEvent extends BlockEvent
@Nullable Beacon getBeacon();   // null if the beacon block itself was destroyed
```

Activation is when the beam becomes visible; deactivation happens when the pyramid or the beacon
is broken. Neither is cancellable. 525d0e3d37 fixed when the events fire and updated the javadoc
accordingly. (a33232d4a6, 525d0e3d37)

## PlayerChangeBeaconEffectEvent

Fires when a player confirms effects in the beacon GUI. Cancellable.

```java
// io.papermc.paper.event.player.PlayerChangeBeaconEffectEvent extends PlayerEvent
@Nullable PotionEffectType getPrimary();    void setPrimary(@Nullable PotionEffectType primary);
@Nullable PotionEffectType getSecondary();  void setSecondary(@Nullable PotionEffectType secondary);
@Nullable Block getBeacon();
boolean willConsumeItem();                  void setConsumeItem(boolean consumeItem);
```

New effects must still be valid beacon effects. (56b7935bb9)

## How to use

```java
@EventHandler
public void onBeaconEffect(PlayerChangeBeaconEffectEvent event) {
    if (event.getPrimary() == PotionEffectType.FAST_DIGGING && !event.getPlayer().hasPermission("beacon.haste")) {
        event.setCancelled(true);
    }
}

@EventHandler
public void onBeaconOff(BeaconDeactivatedEvent event) {
    townBeacons.remove(event.getBlock().getLocation());
}
```
