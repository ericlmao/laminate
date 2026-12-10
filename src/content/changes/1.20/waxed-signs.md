---
title: "Signs can now be waxed and unwaxed from the API"
summary: "Sign#isWaxed and Sign#setWaxed read and set the honeycomb wax that stops players from editing a sign; isEditable and setEditable are deprecated."
version: "1.20"
build: 2
date: 2023-06-09
type: added
breaking: false
areas: [blocks]
classes:
  - org.bukkit.block.Sign
prs: [9291]
commits: ["0284b272d3"]
---

## What changed
Minecraft 1.20 lets players apply honeycomb to a sign. A waxed sign can no longer be edited by
clicking it. Paper exposes this state on the `Sign` block state, so plugins can lock or unlock signs
the same way vanilla does.

## Before
`Sign#setEditable(boolean)` was the only switch, and it did not map to the new vanilla wax state.

## Now
- `boolean Sign#isWaxed()`: true if the sign is waxed and therefore cannot be edited.
- `void Sign#setWaxed(boolean waxed)`: wax or unwax the sign.
- `Sign#isEditable()` and `Sign#setEditable(boolean)` are deprecated in favour of the two methods
  above.

## How to use
```java
@EventHandler
public void onPlace(BlockPlaceEvent event) {
    if (event.getBlockPlaced().getState() instanceof Sign sign) {
        sign.setWaxed(true); // locked from the start
        sign.update();
    }
}
```

## Migration
Replace `setEditable(false)` with `setWaxed(true)` and `isEditable()` with `!isWaxed()`. Remember to
call `update()` on the block state after changing it.
