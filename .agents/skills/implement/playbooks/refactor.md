# Refactor

1. Run existing evidence before moving the implementation. If none observes the behavior, compare the public output before and after using a disposable check.
2. Name the simpler structure and the contract it must preserve. Remove redundant code before adding new structure.
3. Move in small steps, updating callers together. Preserve public interfaces and supported inputs.
4. Re-run the same evidence on the final change. Report what became simpler and how you checked equivalence.
