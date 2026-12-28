import { input } from "@inquirer/prompts";
import type { ResolvedCZCubicsConfig } from "../../config.type";
import promptMessage from "./promptMessage";
import { QUESTION_DEFAULTS } from "../constants";
import wrapAnsi from "wrap-ansi";

export function askForBody(config: ResolvedCZCubicsConfig, prev?: string) {
  if (config.skipQuestions.includes("body")) return;
  return input({
    message: promptMessage("body", QUESTION_DEFAULTS.body.question, config),
    default: prev,
  });
}
