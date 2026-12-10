---
title: "GameRule#getDefaultValue replaces World#getGameRuleDefault"
summary: "Game rules now report their own default value, World#getGameRuleDefault is deprecated and delegates to it, and World#getGameRuleValue(GameRule) is documented as never returning null."
version: "26.1.2"
build: 12
date: 2026-04-18
type: added
breaking: false
areas: [world]
classes:
  - org.bukkit.GameRule
  - org.bukkit.World
prs: [13668]
commits: ["0c79f00b00"]
---

## What changed
A game rule's default does not depend on the world, so the default value now lives on the rule
itself.

## Before
```java
Boolean def = world.getGameRuleDefault(GameRule.KEEP_INVENTORY); // @Nullable
Boolean cur = world.getGameRuleValue(GameRule.KEEP_INVENTORY);   // @Nullable
```

## Now
- `public abstract T GameRule#getDefaultValue()` (not null).
- `World#getGameRuleDefault(GameRule<T>)` is deprecated since 26.1.2 and is now a default method
  returning `rule.getDefaultValue()`.
- `World#getGameRuleValue(GameRule<T>)` is annotated `@NotNull`.

## How to use
```java
for (GameRule<?> rule : GameRule.values()) {
    Object current = world.getGameRuleValue(rule);
    if (!current.equals(rule.getDefaultValue())) {
        sender.sendMessage(Component.text(rule.getName() + " = " + current + " (default " + rule.getDefaultValue() + ")"));
    }
}
```

## Migration
Replace `world.getGameRuleDefault(rule)` with `rule.getDefaultValue()`. Null checks on
`getGameRuleValue` are no longer needed.
