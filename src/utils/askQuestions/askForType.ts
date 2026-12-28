import { search } from "@inquirer/prompts";
import type {
  CZCubicsCommitType,
  ResolvedCZCubicsConfig,
} from "../../config.type";
import promptMessage from "./promptMessage";
import Fuse from "fuse.js";
import { QUESTION_DEFAULTS } from "../constants";

export function askForType(config: ResolvedCZCubicsConfig) {
  return search({
    message: promptMessage("type", QUESTION_DEFAULTS.type.question, config),
    source: (term) => {
      const maxNameLength = config.types.reduce(
        (maxLength, type) => Math.max(maxLength, type.name.length),
        0,
      );
      function renderEmoji({ emoji = "" }: CZCubicsCommitType): string {
        return emoji ? `${emoji} ` : "";
      }
      const choices = config.types.map((choice) => ({
        name: `${renderEmoji(choice)} ${choice.name.padEnd(maxNameLength)} ${choice.description}`,
        value: {
          name: choice.name,
          emoji: renderEmoji(choice),
        },
      }));
      const typeFuzzy = new Fuse(choices, {
        shouldSort: true,
        threshold: 0.4,
        location: 0,
        distance: 100,
        minMatchCharLength: 1,
        keys: ["name"],
      });
      return term
        ? typeFuzzy.search(term).map((result) => result.item)
        : choices;
    },
  });
}
