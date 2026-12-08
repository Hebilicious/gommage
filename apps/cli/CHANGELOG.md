# @gommage/cli

## 0.1.2

### Patch Changes

- Updated dependencies [cb47755]
  - @gommage/core@0.1.1

## 0.1.1

### Patch Changes

- 699a50f: `gommage check --all` now checks every ref instead of silently checking `HEAD`. Git revision options (`--all`, `--branches`, `--tags`, `--remotes`, `--glob`, `--exclude`, `--not`, `--reflog`) are passed to git for `check` and `fix`, and unknown options fail instead of being dropped.

## 0.1.0

### Minor Changes

- e91600d: Add `gommage fix` with dry-run support for rewriting repository history to remove AI co-author trailers, badge lines, blocked patterns, and offending author identities.

### Patch Changes

- Updated dependencies [e91600d]
  - @gommage/core@0.1.0
