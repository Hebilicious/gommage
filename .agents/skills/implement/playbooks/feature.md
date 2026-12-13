# Feature

1. Check for existing work and establish the caller's desired behavior.
2. Name the data shape and the module that owns it. For new state or equality rules, write down the invariants and choose the simplest representation that enforces them.
3. Build in small, verifiable slices. Use the [testing skill](../../testing/SKILL.md) to choose evidence, then run the changed behavior through its public interface.
4. Update the relevant user guidance when the public contract changes. Report the new behavior and its evidence in the PR.
