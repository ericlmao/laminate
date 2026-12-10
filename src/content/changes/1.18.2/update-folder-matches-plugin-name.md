---
title: "The update folder matches plugins by name, not file name"
summary: "A jar in plugins/update now replaces the installed plugin with the same plugin.yml name, even if the file names differ; invalid jars in the update folder are skipped."
version: "1.18.2"
build: 295
date: 2022-04-18
type: changed
breaking: false
areas: [plugins]
classes:
  - org.bukkit.plugin.SimplePluginManager
prs: [7687]
commits: ["c642d25f63", "c7d4c0188e"]
---

## What changed
Bukkit's update folder (`plugins/update` by default) lets you drop in a new jar that replaces a plugin
on the next start. Upstream only replaced a plugin if the new jar had exactly the same file name.
Since #7687 (closes #6570) Paper:

1. reads the plugin name from each jar in the update folder,
2. copies the jar whose `plugin.yml` `name` matches the plugin being loaded over the old file,
3. renames it to the update jar's file name and deletes the update copy.

A follow-up (`c7d4c0188e`, fixes #7751) skips jars in the update folder whose plugin description
cannot be read, instead of failing to load the plugin.

## Before
`MyPlugin-1.0.jar` was only replaced by `plugins/update/MyPlugin-1.0.jar`; `MyPlugin-1.1.jar` in the
update folder was ignored.

## Now
`plugins/update/MyPlugin-1.1.jar` replaces `plugins/MyPlugin-1.0.jar` (if both declare `name: MyPlugin`)
and the result is `plugins/MyPlugin-1.1.jar`.

## How to use
Auto-updaters can download a release with its versioned file name straight into
`Bukkit.getUpdateFolderFile()` and let the server swap it on the next restart.
