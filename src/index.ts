import askQuestions from "./utils/askQuestions/askQuestions";
import formatCommitMessage from "./utils/formatCommitMessage";
import getConfig from "./utils/getConfig";

/**
 * Interactively prompts the git commit message and returns it to Commitizen.
 */
async function promptCommitMessage(): Promise<string> {
  const config = await getConfig();
  const formattedCommitMessage = await askQuestions(config);
  return formattedCommitMessage;
}

/** Commitizen adapter entry point. */
export const prompter = async (
  _cz: unknown,
  commit: (message: string) => void,
): Promise<void> => {
  const message = await promptCommitMessage();
  commit(message);
};

export type * from "./config.type";
