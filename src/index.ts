import autocompletePrompt from "inquirer-autocomplete-prompt";
import createQuestions from "./utils/createQuestions";
import formatCommitMessage from "./utils/formatCommitMessage";
import getConfig from "./utils/getConfig";
import type { CommitAnswers } from "./utils/formatCommitMessage";

export type * from "./config.type";

interface PromptModule {
  (questions: Record<string, unknown>[]): Promise<CommitAnswers>;
  registerPrompt(name: string, prompt: unknown): void;
}

interface Commitizen {
  prompt: PromptModule;
}

/**
 * Interactively prompts the git commit message and returns it to Commitizen.
 */
async function promptCommitMessage(cz: Commitizen): Promise<string> {
  cz.prompt.registerPrompt("autocomplete", autocompletePrompt);

  const config = await getConfig();
  const answers = await cz.prompt(createQuestions(config));
  return formatCommitMessage(answers, config);
}

/** Commitizen adapter entry point. */
export const prompter = async (
  cz: Commitizen,
  commit: (message: string) => void,
): Promise<void> => {
  const message = await promptCommitMessage(cz);
  commit(message);
};
