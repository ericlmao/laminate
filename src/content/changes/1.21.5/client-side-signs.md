---
title: "You can open a sign editor on a fake, client-side sign and read the result"
summary: "Player#openVirtualSign opens the sign editor for a sign that only exists on the client, and the new UncheckedSignChangeEvent delivers the lines the player typed."
version: "1.21.5"
build: 95
date: 2025-05-24
type: added
breaking: false
areas: [players, events, blocks]
classes:
  - org.bukkit.entity.Player
  - io.papermc.paper.event.packet.UncheckedSignChangeEvent
prs: [11903]
commits: ["3efaf477c4"]
---

## What changed
Sign-based text input (search boxes, amount prompts) is a common plugin pattern. It needed packet
libraries: send a fake sign, open the editor with a packet, and intercept the update packet,
because the server ignored edits to signs that did not exist.

## Now
- `Player#openVirtualSign(Position block, Side side)` (experimental) opens the editor for the
  given position. The sign must already exist on the client, for example via
  `sendBlockChange(Location, BlockData)` and `sendBlockUpdate(Location, TileState)`.
- `io.papermc.paper.event.packet.UncheckedSignChangeEvent` (experimental) fires when the client
  submits sign text for a position that was not yet checked for a real sign. It has
  `getEditedBlockPosition()` (`BlockPosition`), `getSide()` and `lines()` (`List<Component>`), and
  is cancellable. `SignChangeEvent` is not called for virtual signs.

## How to use
```java
void askForAmount(Player player) {
    Location loc = player.getLocation().add(0, -3, 0);
    player.sendBlockChange(loc, Material.OAK_SIGN.createBlockData());
    player.openVirtualSign(Position.block(loc), Side.FRONT);
}

@EventHandler
public void onVirtualSign(UncheckedSignChangeEvent event) {
    String first = PlainTextComponentSerializer.plainText().serialize(event.lines().get(0));
    event.setCancelled(true); // nothing real to update
    event.getPlayer().sendMessage(Component.text("You typed: " + first));
}
```
Remember to restore the real block for the player afterwards (`sendBlockChange` with the real data).
