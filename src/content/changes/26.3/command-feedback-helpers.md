---
title: "Brigadier commands can now send vanilla-style success and failure messages"
summary: "CommandSourceStack gained sendReply, sendSuccess and sendFailure (plus MiniMessage variants) that follow vanilla rules for command feedback, admin broadcasts and suppressed output."
version: "26.3"
build: 212
date: 2026-10-22
type: added
breaking: false
areas: [commands, text]
classes:
  - io.papermc.paper.command.brigadier.CommandSourceStack
prs: [14331]
commits: ["0db5c93a3d"]
---

## What changed
Vanilla commands report through the command source: success messages respect the
`sendCommandFeedback` game rule, can be echoed to other admins and the console when
`logAdminCommands` is on, and are dropped when the command runs with suppressed output. Plugin
commands had to call `getSender().sendMessage(...)`, which ignores all of that.

## Before
```java
ctx.getSource().getSender().sendMessage(Component.text("Healed " + target.getName()));
```

## Now
On `CommandSourceStack`:

- `void sendReply(ComponentLike)`: system message to the executor if it is a `Player`, otherwise to the sender.
- `void sendSuccess(ComponentLike, boolean allowInformingAdmins)` and `sendSuccess(ComponentLike)`
  (informs admins): success feedback to the sender with vanilla semantics (suppressed output,
  `GameRules.SEND_COMMAND_FEEDBACK`, `GameRules.LOG_ADMIN_COMMANDS`).
- `void sendFailure(ComponentLike)`: failure feedback to the sender. Unlike vanilla, it does not
  color the message red, so you control the style.
- `sendRichReply(String, TagResolver...)`, `sendRichSuccess(String, TagResolver...)`,
  `sendRichFailure(String, TagResolver...)`: the same with MiniMessage input. The target
  (executor or sender) is passed to MiniMessage as the `Pointered` for placeholders.

## How to use
```java
Commands.literal("heal")
    .then(Commands.argument("target", ArgumentTypes.player())
        .executes(ctx -> {
            Player target = ctx.getArgument("target", PlayerSelectorArgumentResolver.class)
                .resolve(ctx.getSource()).getFirst();
            if (target.getHealth() <= 0) {
                ctx.getSource().sendRichFailure("<red><name> is dead",
                    Placeholder.unparsed("name", target.getName()));
                return 0;
            }
            target.setHealth(target.getAttribute(Attribute.MAX_HEALTH).getValue());
            ctx.getSource().sendRichSuccess("Healed <name>",
                Placeholder.unparsed("name", target.getName()));
            return Command.SINGLE_SUCCESS;
        }))
    .build();
```
