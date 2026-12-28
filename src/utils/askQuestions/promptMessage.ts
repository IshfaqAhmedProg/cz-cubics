import type { ResolvedCZCubicsConfig } from "../../config.type";

export default function promptMessage(
  key: keyof NonNullable<ResolvedCZCubicsConfig["questions"]>,
  fallback: string,
  config: ResolvedCZCubicsConfig,
) {
  return config.questions?.[key] ?? fallback;
}
