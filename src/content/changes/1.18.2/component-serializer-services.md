---
title: "Use Adventure's own serializer factories; PaperComponents getters are deprecated"
summary: "Paper now provides Adventure's serializer services, so LegacyComponentSerializer.legacySection(), PlainTextComponentSerializer.plainText() and GsonComponentSerializer.gson() return server-configured instances; the PaperComponents and UnsafeValues serializer getters are deprecated for removal."
version: "1.18.2"
build: 349
date: 2022-05-26
type: deprecated
breaking: false
areas: [text]
classes:
  - io.papermc.paper.text.PaperComponents
  - org.bukkit.UnsafeValues
prs: [7527]
commits: ["b6a6544ad1"]
---

## What changed
Adventure looks up implementations of its serializers through Java service providers. Paper now
registers those services (#7527), so Adventure's static factories return the server's instances. With
that, Paper's own getters are redundant and are `@Deprecated(forRemoval = true)`:

| Deprecated | Use instead |
| --- | --- |
| `PaperComponents.plainSerializer()` / `plainTextSerializer()` | `PlainTextComponentSerializer.plainText()` |
| `PaperComponents.gsonSerializer()` | `GsonComponentSerializer.gson()` |
| `PaperComponents.colorDownsamplingGsonSerializer()` | `GsonComponentSerializer.colorDownsamplingGson()` |
| `PaperComponents.legacySectionSerializer()` | `LegacyComponentSerializer.legacySection()` |

The matching `UnsafeValues` methods (`plainComponentSerializer()`, `plainTextSerializer()`,
`gsonComponentSerializer()`, `colorDownsamplingGsonComponentSerializer()`,
`legacyComponentSerializer()`) are deprecated for removal as well. Paper's own API classes
(`Command`, `PlayerHandshakeEvent`, `ProfileWhitelistVerifyEvent`, and the legacy-string event
methods) were switched to the Adventure factories.

## Before
```java
String legacy = PaperComponents.legacySectionSerializer().serialize(component);
```

## Now
```java
String legacy = LegacyComponentSerializer.legacySection().serialize(component);
String plain  = PlainTextComponentSerializer.plainText().serialize(component);
```

## Migration
Replace every `PaperComponents.*Serializer()` call with the Adventure factory from the table.
