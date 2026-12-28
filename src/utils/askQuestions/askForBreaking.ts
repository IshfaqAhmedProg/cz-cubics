import { input } from "@inquirer/prompts";
import type { ResolvedCZCubicsConfig } from "../../config.type";
import promptMessage from "./promptMessage";
import { QUESTION_DEFAULTS } from "../constants";

export function askForBreaking(config: ResolvedCZCubicsConfig, prev?: string) {
  if (config.skipQuestions.includes("breaking")) return;
  return input({
    message: promptMessage(
      "breaking",
      QUESTION_DEFAULTS.breaking.question,
      config,
    ),
    default: prev,
  });
}
