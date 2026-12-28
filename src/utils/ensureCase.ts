import type { TargetCaseType } from "@commitlint/types";

export { case as ensureCase } from "@commitlint/ensure";

/**
 * Maintained list from 
 * @see https://github.com/conventional-changelog/commitlint/blob/master/%40commitlint/ensure/src/to-case.ts
 * @see https://commitlint.js.org/reference/rules.html#subject-case
 */
export const targetCases: TargetCaseType[] = [
  "camel-case",
  "kebab-case",
  "snake-case",
  "pascal-case",
  "start-case",
  "upper-case",
  "sentence-case",
  "lower-case",
];
