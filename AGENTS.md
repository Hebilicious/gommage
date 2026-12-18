# Repository Instructions

- Prefer `moon` for all repository tasks. Use commands such as `moon run :build`, `moon run :test`, `moon run :lint`, `moon run :format`, `moon run :format-check`, and `moon run :typecheck` instead of invoking package scripts, `pnpm --filter`, or local binaries directly.
- Keep moon task definitions invoking tools directly. Do not route moon tasks through `pnpm run` or `pnpm exec`.
- Use `pnpm install` only for dependency installation and lockfile updates.
- Use `tsc` for typechecking and `tsdown` for builds that emit `dist` output.
- Use `oxlint` for linting and `oxfmt` for formatting.
- Put shared Cucumber support code under `packages/bdd-utils`; put app-owned Gherkin feature files under each app's `tests/bdd` directory.
- Keep generated outputs such as `dist`, VitePress build output, and moon cache out of source control.

For maintenance, issue triage, PRs, modernization and releases, read the [Nestor skill](.agents/skills/nestor/SKILL.md).

<!-- nestor:agents-core:start -->

## Development and verification

- Install the pinned tools with Proto and dependencies with `pnpm install --frozen-lockfile`.
- Run focused checks with the owning Moon project, for example `moon run core:test` for the shared policy or `moon run cli:test` for the CLI. Preview the docs with `moon run website:dev`.
- GitHub Actions runs `moon run :build :test :lint :typecheck :format-check` on pull requests and pushes to `main`.

## Branches and pull requests

- Start from current `main` in the task's branch and worktree. Preserve unrelated changes and keep commit and pull request metadata free of AI attribution.
- Open the pull request against `main` with the verification results. Follow the assignment's review and merge authorization.

## Releases

- For changes to published packages, record the affected packages with `kazix note add`. Use `moon run release:check release:versions-check` to validate and `moon run release:plan` to inspect pending releases.
- The [release workflow](.github/workflows/release.yml) runs on `main`. Kazix creates or updates the release PR, and the workflow publishes `@gommage/core` and `@gommage/cli` through npm Trusted Publishing when their versions are absent from npm.

## Skills

- [Implement](.agents/skills/implement/SKILL.md) for changes from investigation through handoff.
- [PR](.agents/skills/pr/SKILL.md) for writing pull request bodies.
- [Testing](.agents/skills/testing/SKILL.md) for choosing and running evidence.
- [TypeScript best practices](.agents/skills/typescript-best-practices/SKILL.md) for TypeScript changes.

<!-- nestor:agents-core:end -->
