---
title: "Damage items the vanilla way, with Unbreaking, events and break animations"
summary: "LivingEntity#damageItemStack and ItemStack#damage apply durability damage through vanilla logic, and LivingEntity#broadcastSlotBreak plays the item-break effect for clients."
version: "1.19.2"
build: 289
date: 2022-11-25
type: added
breaking: false
areas: [items, entities]
classes:
  - org.bukkit.entity.LivingEntity
  - org.bukkit.inventory.ItemStack
prs: [7801]
commits: ["414ea80d74"]
---

## What changed
Plugins that wear down tools usually edit `Damageable#setDamage` on the meta. That skips the
Unbreaking enchantment, creative mode, `PlayerItemDamageEvent`, statistics and the break animation.
Paper exposes vanilla's own item damage routine.

## Now
On `LivingEntity`:
- `ItemStack damageItemStack(ItemStack stack, int amount)`: damages the given stack with all
  vanilla logic. Returns the damaged stack, or an empty stack if it broke. The result may or may not
  be the same instance you passed in.
- `void damageItemStack(EquipmentSlot slot, int amount)`: damages the item in an equipment slot and
  also notifies clients so they play the break animation.
- `void broadcastSlotBreak(EquipmentSlot slot)` and
  `void broadcastSlotBreak(EquipmentSlot slot, Collection<Player> players)`: only send the
  "item broke" effect, without changing anything.

On `ItemStack`:
- `ItemStack damage(int amount, LivingEntity livingEntity)`: shorthand for
  `livingEntity.damageItemStack(this, amount)`.

## How to use
```java
@EventHandler
public void onBreak(BlockBreakEvent event) {
    if (event.getBlock().getType() == Material.OBSIDIAN) {
        // Obsidian wears the pickaxe 5x faster, respecting Unbreaking and creative mode.
        event.getPlayer().damageItemStack(EquipmentSlot.HAND, 4);
    }
}
```

In 1.19.3 the javadoc was expanded (`ddc0a99f52`): the methods also run game mode and enchantment
checks and advancement triggers.
