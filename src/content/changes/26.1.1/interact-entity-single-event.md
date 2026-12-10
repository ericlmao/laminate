---
title: "Right-clicking an entity now fires one event: PlayerInteractAtEntityEvent"
summary: "PlayerInteractEntityEvent is no longer called on its own; every entity right-click fires PlayerInteractAtEntityEvent, which now shares its parent's handler list, so listeners for either class see the same single event."
version: "26.1.1"
date: 2026-04-03
type: changed
breaking: true
areas: [events, players, entities]
classes:
  - org.bukkit.event.player.PlayerInteractEntityEvent
  - org.bukkit.event.player.PlayerInteractAtEntityEvent
prs: []
commits: ["28f8027abb"]
---

## What changed
Up to 1.21.11 the client could send two packets for one right-click on an entity (an "interact at"
with the clicked position and a plain "interact"), and Paper fired one event for each:
`PlayerInteractAtEntityEvent` and then `PlayerInteractEntityEvent`. Armor stands only fired the
"at" event. Each event had its own `HandlerList`.

In 26.1 the server fires exactly one event per entity right-click: a `PlayerInteractAtEntityEvent`.
`PlayerInteractAtEntityEvent` no longer declares its own `HandlerList`; it uses the one from
`PlayerInteractEntityEvent`. `PlayerInteractEntityEvent` is annotated `@ApiStatus.Obsolete`, and its
javadoc recommends listening to `PlayerInteractAtEntityEvent`.

## Before
```java
@EventHandler
public void onInteract(PlayerInteractEntityEvent event) { /* plain interact */ }

@EventHandler
public void onInteractAt(PlayerInteractAtEntityEvent event) { /* separate event, armor stands */ }
```
Plugins often had to deduplicate the two calls, or listen to both to also catch armor stands.

## Now
- One right-click = one `PlayerInteractAtEntityEvent`, for every entity type including armor stands.
- A listener for `PlayerInteractEntityEvent` receives that same event object (it is a subclass on the
  shared handler list), so it is still called once per click.
- `getClickedPosition()` is available on every interaction.

## How to use
```java
@EventHandler
public void onInteract(PlayerInteractAtEntityEvent event) {
    if (event.getHand() != EquipmentSlot.HAND) {
        return;
    }
    Entity target = event.getRightClicked();
    Vector clicked = event.getClickedPosition(); // relative to the entity's position
    event.getPlayer().sendMessage(Component.text("Clicked " + target.getType() + " at " + clicked));
}
```

## Migration
- If a plugin listens to both events and handled each separately, both handlers now run for the same
  click; keep only one of them.
- Code that relied on `PlayerInteractEntityEvent` firing without a clicked position, or on the
  "at" event firing first, should switch to a single `PlayerInteractAtEntityEvent` handler.
