---
"@gommage/core": patch
---

`fix` no longer rewrites commits whose only difference is the committer identity. The replacement committer is applied only to commits that a message or author rule already rewrites.
