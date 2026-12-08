---
"@gommage/cli": patch
---

`gommage check --all` now checks every ref instead of silently checking `HEAD`. Git revision options (`--all`, `--branches`, `--tags`, `--remotes`, `--glob`, `--exclude`, `--not`, `--reflog`) are passed to git for `check` and `fix`, and unknown options fail instead of being dropped.
