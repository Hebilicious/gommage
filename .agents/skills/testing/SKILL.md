---
name: testing
description: Govern repository tests and evidence. Use for any task involving tests, fixtures, property tests, test infrastructure, or verification.
---

# Testing

State the public behavior, invariant or regression you intend to verify. Retain one test at the cheapest seam that observes the full behavior.

- Use Vitest in [the core package](../../../packages/core/moon.yml) for shared policy and configuration behavior.
- Use app-owned Cucumber features under `tests/bdd` for CLI, shell, hook and GitHub integration behavior. Put shared Cucumber support under [`packages/bdd-utils`](../../../packages/bdd-utils).
- Assert through the public API, command output and exit status, or the adapter's observable result. Use disposable Git repositories for history-dependent cases.

## Technique

Use an example for a reproduced regression or a worked input and result. Use generated inputs for invariants such as equivalent line endings or an idempotent transformation. Keep a failing generated input as a fixed case when it adds coverage of the same invariant.

State the observable expectation in the test. When the expected value comes from a published format or external contract, cite that source with the fixture. Use small representative inputs and keep disposable diagnostic output beneath `.tmp/`.

## Worthless tests

Judge these when a proof is written or reviewed. They never clear a red run: a proof that turns red is read, as Reliability says. Delete a proof, and do not write one, when any of these holds:

- **It restates the implementation.** Its expected value is read from, derived with, or copied from the code under test: a constant compared to itself, a list compared to the list, a mock asserted to return what it was told. Expect a literal from an independent source, or an invariant the code under test does not compute.
- **A correct change would make someone edit it.** It pins wording, layout geometry, call counts, ordering, exact option lists, which controls a surface shows, source text, selectors, generated metadata, line counts, coverage, or internal structure.
- **It tests only third-party code.** Remove our code and it still passes. A proof of our own patch to a dependency tests our code.
- **It would still pass with every import returning `undefined`.**
- **Another proof already fails for the same defect.** Keep the one at the cheapest seam and delete the other. Use a second entry point only for a distinct observable failure.
- **It proves a defect nobody can reach.** No production caller reaches it, or it fails only through a fault the test injects that production cannot produce.
- **It guards choreography instead of an outcome.** Assert the final files, output or state visible to the caller.

When no cheap seam observes a change, verify it on its real surface and report that. No proof beats a bad one.

## Waiting

Wait for an observable result. Use deadlines only to stop hangs and report context. Keep timing in diagnostics and fix flaky behavior at its cause without adding retries, sleeps or longer deadlines.

## Work

Find the existing test that covers the behavior before adding another. For a regression, show the focused check failing on the trusted base when possible, then run the same selection against the fix. If no cheap seam can observe the change, verify it on the real surface and report how.

See [Execution](references/execution.md) for Moon ownership and verification commands.
