# Bug fix

1. Read the report, linked work and any existing test that covers the behavior.
2. Reproduce the failure on a trusted base through the public surface where it occurs. For CLI and hook behavior use a disposable Git repository with representative history.
3. Trace the failure to its cause. Fix the smallest piece that owns the rule, keeping supported callers and existing inputs working.
4. Use the [testing skill](../../testing/SKILL.md) to capture the regression at the cheapest public seam. Run the same check before and after the fix when it can observe both outcomes.
5. Report the cause, the user-visible correction and the evidence in the PR.
