import defaultTypesJson from "../defaultTypes.json";
import type {
  CZCubicsCommitType,
  CZCubicsHeaderTokens,
  CZCubicsSkippableQuestion,
} from "../config.type";
import type { CommitAnswers } from "./formatCommitMessage";

export const CZ_NAME = "cz-cubics";
export const DEFAULT_TYPES: CZCubicsCommitType[] = defaultTypesJson;
export const DEFAULT_HEAD_FORMAT = "{emoji} {type}{scope}: {subject}";
export const DEFAULT_SUBJECT_MAX_LENGTH = 100;
export const DEFAULT_SUBJECT_CASE = "sentence-case";
export const POSSIBLE_CONFIG_FILES = [".czrc", "package.json"];
export const VALID_HEADER_TOKENS: CZCubicsHeaderTokens[] = [
  "emoji",
  "type",
  "scope",
  "subject",
];
export const VALID_SKIP_QUESTIONS: CZCubicsSkippableQuestion[] = [
  "scope",
  "body",
  "issues",
  "breaking",
];
export const QUESTION_DEFAULTS: Record<
  keyof CommitAnswers,
  { label: string; question: string }
> = {
  type: {
    label: "Commit type",
    question: "Select the type of change you're committing:",
  },
  scope: {
    label: "Scope",
    question: "Specify a scope:",
  },
  subject: {
    label: "Subject",
    question: "Write a short description:",
  },
  body: {
    label: "Commit Body",
    question: "Provide a longer description:",
  },
  breaking: {
    label: "Breaking change",
    question:
      "A BREAKING CHANGE commit requires a body. Please enter a longer description of the commit itself:\n",
  },
  issues: {
    label: "Closed issues",
    question: "List any issue closed (#1, #2, ...):",
  },
};
