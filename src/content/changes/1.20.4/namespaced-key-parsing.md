---
title: "NamespacedKey allows long keys again and fromString returns null for empty input"
summary: "Paper replaced Bukkit's 256-character NamespacedKey limit with the vanilla 32767 limit, and NamespacedKey.fromString returns null for an empty or too long string instead of throwing."
version: "1.20.4"
build: 381
date: 2024-01-06
type: fixed
breaking: false
areas: [misc, registry]
classes:
  - org.bukkit.NamespacedKey
prs: []
commits: ["e46276eb71", "07b956e3a3", "8c8862f3a8"]
---

## What changed
Bukkit added a 256-character limit to `NamespacedKey`. Vanilla resource locations can be much
longer, so keys that the game accepts (for example from datapacks) failed in the API. Paper changed
the validation.

## Before
- `new NamespacedKey(namespace, key)` threw `IllegalArgumentException` for keys of 256 characters or
  more.
- `NamespacedKey.fromString("")` threw `IllegalArgumentException`.

## Now
- The constructors accept keys up to `Short.MAX_VALUE` (32767) characters, matching vanilla
  (8c8862f3a8).
- `NamespacedKey.fromString(String)` returns null for an empty string or a string longer than 32767
  characters; a null argument still throws.
- Two upstream unit tests that asserted the old behaviour are disabled (07b956e3a3).

## How to use
```java
NamespacedKey key = NamespacedKey.fromString(config.getString("sound", ""));
if (key == null) {
    getLogger().warning("Invalid or missing sound key");
}
```
