import wrap from "wrap-ansi";
import type { ResolvedCZCubicsConfig } from "../config.type";

export interface CommitAnswers {
  type: {
    emoji: string;
    name: string;
  };
  scope?: string;
  subject: string;
  body?: string;
  breaking?: string;
  issues?: string;
}

/** Format the git commit message from answers provided by Inquirer. */
export default function formatCommitMessage(
  answers: CommitAnswers,
  config: ResolvedCZCubicsConfig,
): string {
  const columns = process.stdout.columns || 80;
  const type = config.types.find((item) => item.name === answers.type.name);
  if (!type) {
    throw new Error(`Unknown commit type: ${answers.type.name}`);
  }

  const scope = answers.scope ? `(${answers.scope.trim()})` : "";
  const subject = answers.subject.trim();
  const commitMessage = config.headFormat
    .replace(/{emoji}/g, answers.type.emoji)
    .replace(/{type}/g, type.name)
    .replace(/{scope}/g, scope)
    .replace(/{subject}/g, subject)
    .replace(/\s+/g, " ");

  const head = wrap(commitMessage, columns);
  const body = wrap((answers.body ?? "").replace(/\s*\|\s*/g, "\n"), columns);
  const breaking =
    answers.breaking && answers.breaking.trim().length !== 0
      ? wrap(
          `BREAKING CHANGE: ${answers.breaking.replace(/\s*\|\s*/g, "\n").trim()}`,
          columns,
        )
      : "";
  const numbers = answers.issues?.match(/\d+/g);
  const footer = numbers
    ? `Closes ${numbers.map((num) => `#${num}`).join(", closes ")}`
    : "";

  return [head, body, breaking, footer].filter(Boolean).join("\n\n").trim();
}
