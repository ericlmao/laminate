---
title: "New item components for spears: kinetic and piercing attacks, attack range, swing animation"
summary: "Paper adds the 1.21.11 data components ATTACK_RANGE, KINETIC_WEAPON, PIERCING_WEAPON, SWING_ANIMATION, USE_EFFECTS, DAMAGE_TYPE and MINIMUM_ATTACK_CHARGE, so you can build custom spear-like weapons on any item."
version: "1.21.11"
build: 1
date: 2025-11-26
type: added
breaking: false
areas: [data-components, items]
classes:
  - io.papermc.paper.datacomponent.DataComponentTypes
  - io.papermc.paper.datacomponent.item.AttackRange
  - io.papermc.paper.datacomponent.item.KineticWeapon
  - io.papermc.paper.datacomponent.item.PiercingWeapon
  - io.papermc.paper.datacomponent.item.SwingAnimation
  - io.papermc.paper.datacomponent.item.UseEffects
prs: [13194, 13357, 13347]
commits: ["a2c9f58a8a", "b786cbe83a", "354a5d5491"]
---

## What changed
Minecraft 1.21.11 added spears and the item components that define them. Because they are
components, any item can get spear behaviour. Paper exposes them in `DataComponentTypes`.

## Now
New `DataComponentType.Valued` constants:

| Constant | Value type | What it controls |
| --- | --- | --- |
| `ATTACK_RANGE` | `AttackRange` | `minReach`, `maxReach`, `minCreativeReach`, `maxCreativeReach` (0 to 64), `hitboxMargin` (0 to 1), `mobFactor` |
| `KINETIC_WEAPON` | `KineticWeapon` | the charged "kinetic" attack: `delayTicks`, `contactCooldownTicks`, `dismountConditions`, `knockbackConditions`, `damageConditions`, `forwardMovement`, `damageMultiplier`, `sound`, `hitSound` |
| `PIERCING_WEAPON` | `PiercingWeapon` | the jab that hits every entity in range: `dealsKnockback`, `dismounts`, `sound`, `hitSound` |
| `SWING_ANIMATION` | `SwingAnimation` | `type()` (`NONE`, `WHACK`, `STAB`) and `duration()` |
| `USE_EFFECTS` | `UseEffects` | while using the item: `canSprint`, `interactVibrations`, `speedMultiplier` |
| `DAMAGE_TYPE` | `org.bukkit.damage.DamageType` | damage type dealt by the item |
| `MINIMUM_ATTACK_CHARGE` | `Float` | attack charge needed before an attack is allowed |

Each interface has a builder from a static factory (`AttackRange.attackRange()`,
`KineticWeapon.kineticWeapon()`, `PiercingWeapon.piercingWeapon()`,
`SwingAnimation.swingAnimation()`, `UseEffects.useEffects()`).
`KineticWeapon.condition(int maxDurationTicks, float minSpeed, float minRelativeSpeed)` creates a
`KineticWeapon.Condition`. Sound keys on the kinetic and piercing builders are nullable
(build 4, PR 13347); the creative reach values were added for pre4 (build 9).

Related additions: `ItemUseAnimation.TRIDENT` was added as a consumable animation, `DamageType.SPEAR`,
`EntityEffect.HIT` (a kinetic weapon hit an entity), `Enchantment.LUNGE`, and
`VanillaGoal.SPEAR_USE`.

## How to use
```java
ItemStack lance = ItemStack.of(Material.BLAZE_ROD);
lance.setData(DataComponentTypes.ATTACK_RANGE, AttackRange.attackRange()
    .minReach(2.0f)
    .maxReach(4.5f)
    .minCreativeReach(2.0f)
    .maxCreativeReach(6.5f)
    .hitboxMargin(0.125f)
    .mobFactor(1.0f));
lance.setData(DataComponentTypes.PIERCING_WEAPON, PiercingWeapon.piercingWeapon()
    .dealsKnockback(true)
    .dismounts(false));
lance.setData(DataComponentTypes.SWING_ANIMATION, SwingAnimation.swingAnimation()
    .type(SwingAnimation.Animation.STAB)
    .duration(10));
```
