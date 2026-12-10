---
title: "Vault blocks are fully configurable: key item, loot tables, ranges and rewarded players"
summary: "The Vault block state gained getters and setters for activation/deactivation range, key item, loot table, displayed loot table and item, next update time, and the sets of rewarded and connected players."
version: "1.21.4"
build: 149
date: 2025-02-12
type: added
breaking: false
areas: [blocks]
classes:
  - org.bukkit.block.Vault
prs: [12068]
commits: ["e616498ed7"]
---

## What changed
`org.bukkit.block.Vault` (the trial chamber vault) existed as an empty block state. It now exposes
the vault's configuration and server data, so plugins can build custom reward vaults or reset a
player's "already looted" status.

## Before
Only possible through NBT/NMS.

## Now
On `org.bukkit.block.Vault` (a block state: call `update()` after changing it):
- `getActivationRange()` / `setActivationRange(double)`, `getDeactivationRange()` /
  `setDeactivationRange(double)`; setters throw if activation would exceed deactivation range.
- `getKeyItem()` / `setKeyItem(ItemStack)`
- `getLootTable()` / `setLootTable(LootTable)`
- `getDisplayedLootTable()` / `setDisplayedLootTable(@Nullable LootTable)`; falls back to the loot
  table when unset.
- `getDisplayedItem()` / `setDisplayedItem(ItemStack)`
- `getNextStateUpdateTime()` / `setNextStateUpdateTime(long)` in world game time.
- `getRewardedPlayers()`, `addRewardedPlayer(UUID)`, `removeRewardedPlayer(UUID)`,
  `hasRewardedPlayer(UUID)`. Only the 128 most recent UUIDs are stored; adding more drops the
  oldest.
- `getConnectedPlayers()`, `hasConnectedPlayer(UUID)`: players in range who have not been rewarded
  yet. Vaults scan periodically, so this updates at the next state update.

## How to use
```java
if (block.getState() instanceof Vault vault) {
    vault.setKeyItem(ItemStack.of(Material.NETHER_STAR));
    vault.setLootTable(Bukkit.getLootTable(new NamespacedKey(plugin, "vaults/boss_reward")));
    vault.removeRewardedPlayer(player.getUniqueId()); // let this player open it again
    vault.update();
}
```
