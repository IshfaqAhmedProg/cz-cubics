import { input } from "@inquirer/prompts";
import type { ResolvedCZCubicsConfig } from "../../config.type";
import promptMessage from "./promptMessage";
import { colorize } from "../colorize";
import { QUESTION_DEFAULTS } from "../constants";
import { ensureCase } from "../ensureCase";

export function askForSubject(config: ResolvedCZCubicsConfig, prev?: string) {
  return input({
    message: promptMessage(
      "subject",
      QUESTION_DEFAULTS.subject.question,
      config,
    ),
    default: prev,
    transformer: (value: string) => {
      const text = value.trim();
      const maxL = config.subjectMaxLength;
      const len = text.length;
      const ls = colorize(`${len}/${maxL}`, [
        [len >= maxL, "red"],
        [len > (80 * maxL) / 100, "yellow"],
      ]);
      return `(${ls}) ${text}`;
    },
    validate: (input: string) => {
      const t = input.trim();
      if (t.length === 0) {
        return "Subject cannot be empty.";
      }
      if (t.length > config.subjectMaxLength) {
        return `Subject must be ${config.subjectMaxLength} characters or fewer (currently ${t.length}).`;
      }
      if (!ensureCase(t, config.subjectCase))
        return `Subject must be  ${config.subjectCase}.`;

      return true;
    },
  });
}
