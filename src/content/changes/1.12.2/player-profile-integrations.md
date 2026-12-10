---
title: "Players, skulls and pre-login now use PlayerProfile"
summary: "Player#getPlayerProfile/setPlayerProfile, SkullMeta#setPlayerProfile and AsyncPlayerPreLoginEvent#setPlayerProfile let plugins read and change the profile, including the skin, a player or skull uses."
version: "1.12.2"
build: 1309
date: 2018-01-19
type: added
breaking: false
areas: [players, items, events]
classes:
  - org.bukkit.entity.Player
  - org.bukkit.inventory.meta.SkullMeta
  - org.bukkit.event.player.AsyncPlayerPreLoginEvent
prs: []
commits: ["f193fdb1ab", "fb02c91835", "c2933f8106", "7354b9166d", "cff8ae9644"]
---

## What changed
With the new [PlayerProfile API](/laminate/changes/1.12.2/player-profile-api/) in place, three parts of
the API accept and return profiles:

- `SkullMeta#setPlayerProfile(@Nullable PlayerProfile)` / `getPlayerProfile()` (`f193fdb1ab`): set a
  skull item's owner including prefilled textures, so the head shows the right skin without a lookup.
- `AsyncPlayerPreLoginEvent#getPlayerProfile()` / `setPlayerProfile(PlayerProfile)` (`fb02c91835`):
  change the profile (name, UUID, properties) a player logs in with.
- `Player#getPlayerProfile()` / `setPlayerProfile(PlayerProfile)` (`c2933f8106`, javadoc `7354b9166d`):
  read a copy of an online player's profile, or replace it. Setting it re-registers the player with all
  clients that can currently see them.

`cff8ae9644` touched these patches while making the server hand out copies of profiles to skulls and
the server list event; it did not change the API surface.

## Before
Custom skull textures needed NMS or reflection on `SkullMeta`'s private `GameProfile` field. Changing a
player's skin or name meant sending packets yourself.

## Now
```java
// org.bukkit.inventory.meta.SkullMeta
void setPlayerProfile(@Nullable PlayerProfile profile);
@Nullable PlayerProfile getPlayerProfile();

// org.bukkit.event.player.AsyncPlayerPreLoginEvent
public PlayerProfile getPlayerProfile();
public void setPlayerProfile(PlayerProfile profile);

// org.bukkit.entity.Player
PlayerProfile getPlayerProfile();
void setPlayerProfile(PlayerProfile profile);
```

## How to use
```java
public ItemStack texturedHead(String texturesBase64) {
    ItemStack head = new ItemStack(Material.SKULL_ITEM, 1, (short) 3);
    SkullMeta meta = (SkullMeta) head.getItemMeta();
    PlayerProfile profile = Bukkit.createProfile(UUID.randomUUID());
    profile.setProperty(new ProfileProperty("textures", texturesBase64));
    meta.setPlayerProfile(profile);
    head.setItemMeta(meta);
    return head;
}
```
