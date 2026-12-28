import { input } from "@inquirer/prompts";
import type { ResolvedCZCubicsConfig } from "../../config.type";
import promptMessage from "./promptMessage";
import { QUESTION_DEFAULTS } from "../constants";

export function askForIssues(config: ResolvedCZCubicsConfig, prev?: string) {
  if (config.skipQuestions.includes("issues")) return;
  return input({
    message: promptMessage("issues", QUESTION_DEFAULTS.issues.question, config),
    default: prev,
    validate: (input) => {
      if (input && !/^\s*#?\d+(?:\s*,\s*#?\d+)*\s*$/.test(input)) {
        return "Please enter comma-separated issue numbers (e.g., 4,5,69 or #4,#5,#69).";
      }
      return true;
    },
  });
}
