---
title: "Paper API starts using JSpecify nullness annotations"
summary: "Events and most non-deprecated Paper API now use JSpecify's @NullMarked/@Nullable instead of JetBrains @NotNull/@Nullable, the jspecify artifact is an API dependency, and a few utility classes became final."
version: "1.21.1"
build: 111
date: 2024-09-29
type: changed
breaking: false
areas: [misc, plugins]
classes:
  - com.destroystokyo.paper.profile.ProfileProperty
  - io.papermc.paper.potion.PotionMix
prs: [11448, 11460]
commits: ["f9c7f2a5c1", "ba3c29b92e", "e7e1ab56ca", "c13f9fd06a"]
---

## What changed
Paper began moving its nullness annotations from JetBrains annotations to
[JSpecify](https://jspecify.dev/). `org.jspecify:jspecify:1.0.0` is now an `api` dependency of
`paper-api`, so it is on your compile classpath automatically.

- Build 111 (PR 11448) started the switch.
- Build 115 converted all events, and build 116 most of the non-deprecated API, to classes
  annotated `@NullMarked`: inside them every type is non-null unless marked
  `@org.jspecify.annotations.Nullable`.
- Build 125 (PR 11460) fixed the annotation test for nested classes of `@NullMarked` classes.

While converting, a few classes that were never meant to be subclassed became `final`:
`ProfileProperty`, `PotionMix`, `SneakyThrow`, `ProviderUtil` and `ASMEventExecutorGenerator`.

## Before
Nullness was expressed per member with `@org.jetbrains.annotations.NotNull` and `@Nullable`.

## Now
Tools that understand JSpecify treat the converted API as non-null by default, which gives
Kotlin callers and null-checking tools more precise nullability.

## Migration
Java code compiles unchanged. Kotlin code that treated a now-`@NullMarked` return value as
nullable may get warnings about unnecessary null checks. Subclasses of the classes listed above
no longer compile.
