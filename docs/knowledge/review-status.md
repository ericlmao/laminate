# Review status

## Initial backlog (2026-12-10)

All 602 entries and 56 release overviews were written from the real commit diffs, then
fact-checked in two independent passes:

- **Checked:** every release overview, every `smaller-api-changes.md` roundup, and the four
  entries with the largest code examples in each release (about 256 files in total).
  Signatures were checked against the release jars with `javap` (1.16.5+) or against the patch
  content in Paper-archive (older releases). Behaviour claims were checked against the commits.
- **Result:** 41 factual errors found and fixed. Typical mistakes:
  - something called "new" or "deprecated" in release N that already was in N-1;
  - a fix placed in the wrong release because it was backported;
  - overstated deprecations (all overloads instead of some);
  - a constant or method name that does not exist (`Tag.DAMAGE_TYPE_IS_FIRE`);
  - a commit message that contradicts the code (follow the code, e.g. `breakNaturally()` in 1.20.4).
- **Not yet checked line by line:** the remaining ~340 entries, i.e. single-feature entries with
  smaller examples. Given the sampled error rate, expect roughly one small error per ten entries.
  A follow-up pass should use the same method.

## Known limits

- Adventure-only calls in examples (`Pointer`, `ClickCallback.Options`, ...) were not checked:
  Adventure is not inside the `paper-api` jars.
- Claims about upstream Bukkit behaviour that is not visible in Paper's patches were left as written.

Every `kind: "api"` commit in `data/commits` is referenced by at least one entry
(`npm run check` reports coverage).
