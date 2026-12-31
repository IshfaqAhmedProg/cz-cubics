import { select, Separator } from "@inquirer/prompts";
import type { ResolvedCZCubicsConfig } from "../../config.type";
import formatCommitMessage, {
  type CommitAnswers,
} from "../formatCommitMessage";
import { askForType } from "./askForType";
import { askForScope } from "./askForScope";
import { askForSubject } from "./askForSubject";
import { askForBody } from "./askForBody";
import { askForBreaking } from "./askForBreaking";
import { askForIssues } from "./askForIssues";
import { QUESTION_DEFAULTS } from "../constants";
import { drawBox } from "../boxDrawer";

type AnswerKey = keyof CommitAnswers;

type Askers = {
  [K in AnswerKey]: (
    config: ResolvedCZCubicsConfig,
    previous?: CommitAnswers[K],
  ) => CommitAnswers[K] | Promise<CommitAnswers[K]>;
};

const askers: Askers = {
  type: askForType,
  scope: askForScope,
  subject: askForSubject,
  body: askForBody,
  breaking: askForBreaking,
  issues: askForIssues,
};

async function ask<K extends AnswerKey>(
  key: K,
  answers: CommitAnswers,
  config: ResolvedCZCubicsConfig,
): Promise<void> {
  answers[key] = await askers[key](config, answers[key]);
}

export default async function askQuestions(
  config: ResolvedCZCubicsConfig,
): Promise<string> {
  const skipped: readonly string[] = config.skipQuestions;
  const keys = Object.keys(askers) as AnswerKey[];
  const fields = keys.filter((key) => !skipped.includes(key));
  const answers = {} as CommitAnswers;

  for (const key of fields) {
    await ask(key, answers, config);
  }
  let formatted = "";

  while (true) {
    formatted = formatCommitMessage(answers, config);

    console.log(drawBox(formatted));

    const action = await select<AnswerKey | "confirm">({
      message: "Commit this message?",
      choices: [
        { name: "Yes, commit", value: "confirm" },
        new Separator("Or edit a field"),
        ...fields.map((key) => ({
          name: QUESTION_DEFAULTS[key].label,
          value: key,
        })),
      ],
    });

    if (action === "confirm") {
      console.log("Comitting...");
      return formatted;
    }
    await ask(action, answers, config);
  }
}
function logHr(length: number) {
  return console.log(
    Array.from({ length: length })
      .map(() => "┈")
      .join(""),
  );
}
