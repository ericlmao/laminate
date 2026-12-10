---
title: "Smaller API changes in 1.15"
summary: "UnsafeValues#isSupportedApiVersion(String) was added so /plugins stops marking api-version 1.15 plugins as legacy."
version: "1.15"
build: 11
date: 2019-12-15
type: added
breaking: false
areas: [plugins]
classes:
  - org.bukkit.UnsafeValues
prs: [2755]
commits: ["ff8a48b9d1"]
roundup: true
---

## Plugins

- New `boolean UnsafeValues#isSupportedApiVersion(String apiVersion)` asks the server whether an
  `api-version` value from `plugin.yml` is one it supports. `/plugins` now uses it to decide which
  plugins get the legacy asterisk, instead of a hard-coded list of `"1.13"` and `"1.14"`, so
  `api-version: 1.15` plugins are no longer shown as legacy. Like everything in `UnsafeValues`,
  this method is not meant for regular plugin use. (ff8a48b9d1)
