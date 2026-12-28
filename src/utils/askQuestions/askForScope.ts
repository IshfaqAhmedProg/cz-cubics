import { input, search } from "@inquirer/prompts";
import type { ResolvedCZCubicsConfig } from "../../config.type";
import promptMessage from "./promptMessage";
import Fuse from "fuse.js";
import { QUESTION_DEFAULTS } from "../constants";

export function askForScope(config: ResolvedCZCubicsConfig, prev?: string) {
  if (config.skipQuestions.includes("scope")) return;
  const scopeMessage = promptMessage(
    "scope",
    QUESTION_DEFAULTS.scope.question,
    config,
  );
  return config.scopes
    ? search({
        message: scopeMessage,
        source: (term) => {
          const scopeChoices = (config.scopes || []).map((scope) =>
            typeof scope === "string" ? { name: scope, value: scope } : scope,
          );
          const scopeFuzzy = new Fuse(scopeChoices, {
            shouldSort: true,
            threshold: 0.4,
            location: 0,
            distance: 100,
            minMatchCharLength: 1,
            keys: ["name"],
          });
          const allScopeChoices = [
            { name: "[none]", value: "" },
            ...scopeChoices,
          ];
          if (!term) return allScopeChoices;
          const results = scopeFuzzy.search(term).map((result) => result.item);
          return [...results, { name: `${term} (custom)`, value: term }];
        },
      })
    : input({ message: scopeMessage, default: prev });
}
