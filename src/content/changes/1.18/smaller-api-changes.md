---
title: "Smaller API changes in Paper 1.18"
summary: "Paper reverted an upstream ConfigurationSection#contains fix that caused NullPointerExceptions, documented what Slime#setSize resets, and shipped some housekeeping."
version: "1.18"
build: 36
date: 2021-12-04
type: changed
breaking: false
roundup: true
areas: [config, entities, misc]
classes:
  - org.bukkit.configuration.MemorySection
  - org.bukkit.entity.Slime
prs: [7036, 5074]
commits: ["323c087397", "b4192fd8e6", "5b6445aaaf", "83aee0f551", "76ee105811"]
---

## Configuration

- **Upstream `contains` fix reverted** (`323c087397`): Bukkit commit #686 had changed
  `MemorySection` so that `contains(path, true)` (ignoring defaults) no longer created real sections
  for paths that only existed in the defaults. In 1.18 this change caused `NullPointerException`s when
  reading some configurations, so Paper reverted it until upstream fixed it. A first attempt to patch
  the NPE instead (`b4192fd8e6`) was reverted in the same build (`5b6445aaaf`). With the revert,
  `MemorySection#get` walks sections with `getConfigurationSection` again, the 1.17 behaviour.

## Entities

- **`Slime#setSize(int)` javadoc** (`83aee0f551`, #7036): setting the size resets
  `GENERIC_MAX_HEALTH`, `GENERIC_MOVEMENT_SPEED` and `GENERIC_ATTACK_DAMAGE` to the per-size defaults
  and heals the slime to its new maximum health. Set custom attribute values after calling `setSize`.

## Housekeeping (no API effect)

- `76ee105811` (#5074) optimises the server's `HashMapPalette`; it only renumbered API patch files.
