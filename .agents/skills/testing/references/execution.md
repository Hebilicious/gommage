# Execution

Moon owns test commands, inputs, dependencies and caching. Use the owning project's `moon.yml` to see what the runner loads and which arguments it accepts.

- Run `moon run core:test` for shared policy tests. To select one Vitest test, pass `-t '<name>'` after `--`.
- Run `moon run cli:test` for CLI scenarios or use the relevant adapter's `test` target. For a Cucumber title filter, pass `--name '<name>'` after `--`.
- When changing a task, include fixtures and supporting imports in its inputs. Declare a dependency on a build when the test executes the built artifact.
- GitHub Actions runs `moon run :build :test :lint :typecheck :format-check` on pull requests. Confirm the check result for the submitted commit.
- For release verification, follow the [repository release guide](../../../../AGENTS.md#releases) and inspect the workflow runs for the published commit.

Report the focused selection and result. Keep diagnostic output under `.tmp/`.
