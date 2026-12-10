---
title: "Command aliases and namespaced labels are copies, not Brigadier redirects"
summary: "Paper no longer creates Brigadier redirect nodes for aliases and 'namespace:command' labels of plugin and vanilla commands; it copies the node instead, which fixes broken suggestions and arguments on aliases. CommandRegistrationFlag.FLATTEN_ALIASES is deprecated because this is now always the behaviour."
version: "1.21.4"
build: 163
date: 2025-02-16
type: changed
breaking: false
areas: [commands]
classes:
  - io.papermc.paper.command.brigadier.Commands
  - io.papermc.paper.command.brigadier.CommandRegistrationFlag
prs: [11954]
commits: ["84609dc046"]
---

## What changed
When you registered a Brigadier command with aliases, Paper created the aliases (and the
`myplugin:command` label) as Brigadier redirects to the main node. Redirects to a node without
children behave badly in Brigadier: arguments and suggestions could break on the alias, which is
why `CommandRegistrationFlag.FLATTEN_ALIASES` existed. From build 163 Paper copies the requirement,
executor, redirect and children of the node to a new literal for every alias and namespaced label,
for plugin commands and for vanilla's `minecraft:` labels.

## Before
`/myplugin:heal` and `/h` were redirects to `/heal`; to get working aliases for leaf commands you
registered with `Set.of(CommandRegistrationFlag.FLATTEN_ALIASES)`.

## Now
Aliases always behave exactly like the main command. The `Commands` javadoc states: "Aliases are
**not** Brigadier redirects, they just copy the command to a different label".
`CommandRegistrationFlag.FLATTEN_ALIASES` is `@Deprecated(since = "1.21.4")` with the note "This is
the default behavior now."

## Migration
- Drop `FLATTEN_ALIASES` from your registration flags; it has no extra effect.
- Code that inspected the dispatcher and expected an alias node's `getRedirect()` to point at the
  main node needs updating.
- Follow-up server fixes in the same release: #12136 restored recovery for dead redirects, #12144
  fixed plugin commands, and #12146 made the data-converter view of `minecraft:` aliases use
  redirects again internally (the running server still copies).
