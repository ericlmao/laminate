---
title: "Decide yourself whether a player may open a locked container"
summary: "BlockLockCheckEvent fires when the server checks the vanilla lock of a container or beacon; you can allow, deny, swap the key item, and change the locked message and sound."
version: "1.19.3"
build: 335
date: 2022-12-15
type: added
breaking: false
areas: [events, blocks, inventory]
classes:
  - io.papermc.paper.event.block.BlockLockCheckEvent
  - io.papermc.paper.block.LockableTileState
  - org.bukkit.block.Container
  - org.bukkit.block.Beacon
prs: [7840]
commits: ["3aec8630bb"]
---

## What changed
Vanilla containers can be locked with the `Lock` NBT tag: only a player holding an item with the
matching name can open them. Paper fires an event at that check.

## Before
Lock plugins had to cancel `PlayerInteractEvent` and re-implement the lock check, the
"container is locked" message and sound.

## Now
- `io.papermc.paper.block.LockableTileState extends TileState, Lockable, Nameable`. `Container` and
  `Beacon` now extend it.
- `io.papermc.paper.event.block.BlockLockCheckEvent extends BlockEvent` (not cancellable; use the
  result):
  - `LockableTileState getBlockState()`: snapshot of the locked block entity
  - `Player getPlayer()`
  - `ItemStack getKeyItem()`, `setKeyItem(ItemStack)`, `resetKeyItem()`,
    `isUsingCustomKeyItemStack()`: the item compared against the lock (main hand by default)
  - `Event.Result getResult()`, `setResult(Event.Result)`: `DEFAULT` runs the vanilla check, `ALLOW`
    or `DENY` override it. `ALLOW` also bypasses the spectator check.
  - `denyWithMessageAndSound(Component, Sound)`: deny with a custom message and Adventure sound
  - `getLockedMessage()` / `setLockedMessage(Component)`, `getLockedSound()` /
    `setLockedSound(Sound)` (`net.kyori.adventure.sound.Sound`)

## How to use
```java
@EventHandler
public void onLockCheck(BlockLockCheckEvent event) {
    if (event.getPlayer().hasPermission("locks.bypass")) {
        event.setResult(Event.Result.ALLOW);
    } else if (event.getBlockState() instanceof Chest) {
        event.denyWithMessageAndSound(
                Component.text("This chest belongs to someone else.", NamedTextColor.RED),
                Sound.sound(Key.key("block.chest.locked"), Sound.Source.BLOCK, 1f, 1f));
    }
}
```
