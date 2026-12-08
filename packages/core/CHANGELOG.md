# @gommage/core

## 0.1.1

### Patch Changes

- cb47755: `fix` no longer rewrites commits whose only difference is the committer identity. The replacement committer is applied only to commits that a message or author rule already rewrites.

## 0.1.0

### Minor Changes

- e91600d: Add `gommage fix` with dry-run support for rewriting repository history to remove AI co-author trailers, badge lines, blocked patterns, and offending author identities.
