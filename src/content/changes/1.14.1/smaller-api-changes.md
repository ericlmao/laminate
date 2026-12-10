---
title: "Smaller API changes in 1.14.1"
summary: "Update to Minecraft 1.14.1 with no API surface changes, plus a merge-conflict fix in LivingEntity patches."
version: "1.14.1"
build: 18
date: 2019-05-14
type: fixed
breaking: false
areas: [misc]
classes:
  - org.bukkit.entity.LivingEntity
commits: ["d84080e6d1", "1956e5a5f4"]
roundup: true
---

## Misc

- Update to Minecraft 1.14.1. The API patches were rebased onto the 1.14.1 Spigot API; only the
  Maven coordinates in `pom.xml` and patch context changed, no Paper API method was added or
  removed. (d84080e6d1)
- Removed a leftover merge-conflict marker from the patch that adds the
  "arrows stuck in living entity" methods to `LivingEntity`, which broke compilation of the API.
  No method signatures changed. (1956e5a5f4)
