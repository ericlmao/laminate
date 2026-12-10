---
title: "Banners can have a custom name through the Nameable interface"
summary: "The Banner block state now extends org.bukkit.Nameable, so you can read and set the custom name a banner was placed with."
version: "1.19"
build: 20
date: 2022-06-16
type: added
breaking: false
areas: [blocks]
classes:
  - org.bukkit.block.Banner
prs: [7711]
commits: ["2dcfb2b11f"]
---

## What changed
Banner block entities store a custom name (it is what shows up as a marker on maps), but Bukkit's
`Banner` block state did not expose it.

## Now
`public interface Banner extends TileState, org.bukkit.Nameable`. That gives banners the
`Nameable` methods, including `customName()` / `customName(Component)` and the legacy
`getCustomName()` / `setCustomName(String)`.

## How to use
```java
if (block.getState() instanceof Banner banner) {
    banner.customName(Component.text("Team Red base"));
    banner.update();
}
```

The API diff marks `Banner` as a breaking change because new abstract methods were added to an
interface. That only matters to code that implements `Banner` itself (mocks, test servers).
