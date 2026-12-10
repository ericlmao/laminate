---
title: "You can now add, remove and inspect mob AI goals"
summary: "The Mob Goal API (Bukkit.getMobGoals()) lets plugins add custom Goal implementations to any Mob, remove vanilla goals by key, and list running goals, without NMS."
version: "1.15.2"
build: 246
date: 2020-05-05
type: added
breaking: true
areas: [entities]
classes:
  - com.destroystokyo.paper.entity.ai.MobGoals
  - com.destroystokyo.paper.entity.ai.Goal
  - com.destroystokyo.paper.entity.ai.GoalKey
  - com.destroystokyo.paper.entity.ai.GoalType
  - com.destroystokyo.paper.entity.ai.VanillaGoal
  - org.bukkit.Server
  - org.bukkit.entity.Tameable
prs: [3367, 3671]
commits: ["75e1e3b3e1", "16bd420db5", "3fc9899921"]
---

## What changed

Minecraft mobs are driven by "goals" (pathfinder goals): small AI units such as "attack the
nearest player", "panic when hurt" or "look at player", each with a priority and a set of control
types it claims (movement, looking, jumping, targeting). Paper now exposes the goal selectors of
every `Mob` through `MobGoals`. You can write goals in plain Bukkit code, add them to mobs, and
remove or query vanilla goals by a typed key.

## Before

Changing mob AI meant reflecting into `EntityInsentient.goalSelector` / `targetSelector` and
subclassing NMS `PathfinderGoal`, which broke with every Minecraft version.

## Now

```java
// org.bukkit.Server / org.bukkit.Bukkit
@NotNull MobGoals getMobGoals();

// com.destroystokyo.paper.entity.ai.Goal<T extends Mob>
boolean shouldActivate();
default boolean shouldStayActive();   // defaults to shouldActivate()
default void start();
default void stop();
default void tick();
@NotNull GoalKey<T> getKey();
@NotNull EnumSet<GoalType> getTypes();

// com.destroystokyo.paper.entity.ai.MobGoals
<T extends Mob> void addGoal(T mob, int priority, Goal<T> goal);
<T extends Mob> void removeGoal(T mob, Goal<T> goal);
<T extends Mob> void removeGoal(T mob, GoalKey<T> key);
<T extends Mob> void removeAllGoals(T mob);
<T extends Mob> void removeAllGoals(T mob, GoalType type);
<T extends Mob> boolean hasGoal(T mob, GoalKey<T> key);
<T extends Mob> @Nullable Goal<T> getGoal(T mob, GoalKey<T> key);
<T extends Mob> Collection<Goal<T>> getGoals(T mob, GoalKey<T> key);
<T extends Mob> Collection<Goal<T>> getAllGoals(T mob);
<T extends Mob> Collection<Goal<T>> getAllGoals(T mob, GoalType type);
<T extends Mob> Collection<Goal<T>> getAllGoalsWithout(T mob, GoalType type);
<T extends Mob> Collection<Goal<T>> getRunningGoals(T mob);
<T extends Mob> Collection<Goal<T>> getRunningGoals(T mob, GoalType type);
<T extends Mob> Collection<Goal<T>> getRunningGoalsWithout(T mob, GoalType type);
```

- `GoalKey.of(Class<A> entityClass, NamespacedKey key)` identifies a goal type for a mob class.
- `GoalType` is `MOVE`, `LOOK`, `JUMP`, `TARGET`, plus `UNKNOWN_BEHAVIOR` (added by 3fc9899921 so
  `getAllGoals` also returns vanilla goals that claim no control type).
- `VanillaGoal` holds a `GoalKey` constant for each vanilla goal, e.g. `VanillaGoal.LOOK_AT_PLAYER`,
  `VanillaGoal.NEAREST_ATTACKABLE_TARGET`, `VanillaGoal.FOX_SLEEP`. 16bd420db5 added the missing
  bee, evoker, fox, illusioner and phantom goals.

## How to use

```java
public final class FollowOwnerGoal implements Goal<Zombie> {
    private final GoalKey<Zombie> key;
    private final Zombie zombie;
    private final Player owner;

    public FollowOwnerGoal(Plugin plugin, Zombie zombie, Player owner) {
        this.key = GoalKey.of(Zombie.class, new NamespacedKey(plugin, "follow_owner"));
        this.zombie = zombie;
        this.owner = owner;
    }

    @Override public boolean shouldActivate() {
        return owner.isOnline()
            && owner.getWorld().equals(zombie.getWorld())
            && zombie.getLocation().distanceSquared(owner.getLocation()) > 9;
    }
    @Override public void tick() { zombie.getPathfinder().moveTo(owner, 1.2); }
    @Override public void stop() { zombie.getPathfinder().stopPathfinding(); }
    @Override public @NotNull GoalKey<Zombie> getKey() { return key; }
    @Override public @NotNull EnumSet<GoalType> getTypes() { return EnumSet.of(GoalType.MOVE); }
}

// make a zombie a passive follower
MobGoals goals = Bukkit.getMobGoals();
goals.removeAllGoals(zombie, GoalType.TARGET);
goals.addGoal(zombie, 2, new FollowOwnerGoal(plugin, zombie, player));
```

## Migration

As part of this change `org.bukkit.entity.Tameable` now extends `Animals` instead of `Entity`.
Every vanilla tameable mob was already an `Animals`, so plugin code keeps working; only custom
implementations of `Tameable` (for example in test mocks) must now implement `Animals`.
