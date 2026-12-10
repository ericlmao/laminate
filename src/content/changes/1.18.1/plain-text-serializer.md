---
title: "PaperComponents#plainTextSerializer() replaces the deprecated plainSerializer()"
summary: "Adventure deprecated PlainComponentSerializer, so Paper added PaperComponents.plainTextSerializer() returning PlainTextComponentSerializer and deprecated plainSerializer(), keeping its old return type for binary compatibility."
version: "1.18.1"
build: 95
date: 2021-12-22
type: deprecated
breaking: false
areas: [text]
classes:
  - io.papermc.paper.text.PaperComponents
  - org.bukkit.UnsafeValues
prs: [7178]
commits: ["26fbb02aae", "1ce4281666"]
---

## What changed
`io.papermc.paper.text.PaperComponents` hands out Adventure serializers provided by the server
(through `UnsafeValues`). Adventure replaced
`PlainComponentSerializer` with `PlainTextComponentSerializer`, which will be the only one in
Adventure 5.

- Build 95 (`26fbb02aae`) changed the return type of `plainSerializer()` to
  `PlainTextComponentSerializer`. That broke plugins compiled against the old signature with
  `NoSuchMethodError`.
- Build 100 (`1ce4281666`, #7178) restored `plainSerializer()` to return `PlainComponentSerializer`,
  marked it `@Deprecated` ("will be removed in adventure 5.0.0"), and added
  `plainTextSerializer()` (backed by the new `UnsafeValues#plainTextSerializer()`).

Plugins that only ran on build 95 to 99 should recompile.

## Before
```java
String text = PaperComponents.plainSerializer().serialize(component);
```

## Now
```java
public static @NotNull PlainTextComponentSerializer plainTextSerializer();
@Deprecated public static @NotNull PlainComponentSerializer plainSerializer();
```

## How to use
```java
String text = PaperComponents.plainTextSerializer().serialize(event.message());
```

## Migration
Switch to `plainTextSerializer()`. In 1.18.2 all `PaperComponents` serializer getters were deprecated
in favour of Adventure's own factory methods
([details](/laminate/changes/1.18.2/component-serializer-services/)).
