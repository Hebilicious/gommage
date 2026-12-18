---
name: implement
description: Implement and verify changes, including documentation, through pull request handoff.
---

# Implement

One task uses one worktree, branch and pull request. For changes that need independently reviewable layers, use the [gh-stack skill](../gh-stack/SKILL.md). Follow [repository guidance](../../../AGENTS.md#branches-and-pull-requests) and the assignment's authorization.

## Working

1. Read the assignment and the affected implementation. Check open pull requests and compare the task branch with `origin/main`. Build on trusted work that is already in progress.
2. Pick a playbook for a [bug fix](playbooks/bug-fix.md), [feature](playbooks/feature.md), [refactor](playbooks/refactor.md), or [documentation change](playbooks/documentation.md). For stateful behavior or key and equality logic, state the invariants and how to verify them before coding.
3. Keep the inner loop focused. Use the owning project's Moon tasks and the [testing skill](../testing/SKILL.md) to check the actual contract. If a configuration format or shared policy changes, check the callers that consume it.
4. Keep the diff within the assignment. Record separate findings only if they affect the task or its verification.

## Review and handoff

Inspect the diff for behavior, scope and evidence. For documentation, walk through commands and links against the checkout. Fix findings on the same branch. Use the [PR skill](../pr/SKILL.md) to report what changed and the result of each relevant check. Push and open the pull request against `main`, then verify the checks on the submitted head.

When the assignment authorizes merging, update the branch against current `main`, verify the resulting head and follow the [release guidance](../../../AGENTS.md#releases) after merging.
