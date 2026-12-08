/**
 * Git revision-selection options accepted as positional revisions. citty would
 * otherwise parse them as unknown flags and drop them, so `gommage check --all`
 * silently checked HEAD instead of every ref.
 */
const REVISION_OPTIONS = new Set([
  "all",
  "branches",
  "tags",
  "remotes",
  "glob",
  "exclude",
  "not",
  "reflog",
]);

/** Revision options whose value may follow as a separate argument. */
const REVISION_OPTIONS_WITH_VALUE = new Set(["glob", "exclude"]);

interface ArgDefinition {
  type?: string;
  alias?: string | string[];
}

/**
 * Collect the revisions and revision ranges of a command line, in order, from
 * the raw arguments. Declared command options and their values are skipped,
 * git revision-selection options (`--all`, `--branches[=<pattern>]`, `--not`,
 * …) are kept, and everything after `--` is kept verbatim. Any other option is
 * rejected so a typo cannot silently narrow the checked history.
 */
export function getRevisionArgs(
  rawArgs: readonly string[],
  argsDef: Record<string, ArgDefinition>,
  commandName: string,
): string[] | undefined {
  const declared = new Map<string, ArgDefinition>();
  for (const [name, definition] of Object.entries(argsDef)) {
    declared.set(normalizeOptionName(name), definition);
    for (const alias of toArray(definition.alias)) {
      declared.set(normalizeOptionName(alias), definition);
    }
  }

  const revisions: string[] = [];

  for (let index = 0; index < rawArgs.length; index++) {
    const arg = rawArgs[index] as string;

    if (arg === "--") {
      revisions.push(...rawArgs.slice(index + 1));
      break;
    }

    if (!arg.startsWith("-") || arg === "-") {
      revisions.push(arg);
      continue;
    }

    const equalsIndex = arg.indexOf("=");
    const name = arg.slice(0, equalsIndex === -1 ? undefined : equalsIndex).replace(/^-+/, "");
    const hasInlineValue = equalsIndex !== -1;

    const definition =
      declared.get(normalizeOptionName(name)) ??
      (name.startsWith("no-") ? booleanDefinition(declared, name.slice(3)) : undefined);
    if (definition) {
      if (definition.type !== "boolean" && !hasInlineValue) {
        index++;
      }
      continue;
    }

    if (arg.startsWith("--") && REVISION_OPTIONS.has(name)) {
      revisions.push(arg);
      if (REVISION_OPTIONS_WITH_VALUE.has(name) && !hasInlineValue && index + 1 < rawArgs.length) {
        revisions.push(rawArgs[++index] as string);
      }
      continue;
    }

    throw new Error(
      `Unknown option ${arg} for "gommage ${commandName}". Supported git revision options: ${[
        ...REVISION_OPTIONS,
      ]
        .map((option) => `--${option}`)
        .join(", ")}. Pass any other git revision argument after "--".`,
    );
  }

  return revisions.length > 0 ? revisions : undefined;
}

function booleanDefinition(
  declared: Map<string, ArgDefinition>,
  name: string,
): ArgDefinition | undefined {
  const definition = declared.get(normalizeOptionName(name));
  return definition?.type === "boolean" ? definition : undefined;
}

function normalizeOptionName(name: string): string {
  return name.replace(/-/g, "").toLowerCase();
}

function toArray(value: string | string[] | undefined): string[] {
  if (value === undefined) {
    return [];
  }
  return Array.isArray(value) ? value : [value];
}
