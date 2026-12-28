const ANSI_COLORS = {
  reset: 0,
  // Standard Foreground
  black: 30,
  red: 31,
  green: 32,
  yellow: 33,
  blue: 34,
  magenta: 35,
  cyan: 36,
  white: 37,

  // Bright Foreground
  brightBlack: 90,
  brightRed: 91,
  brightGreen: 92,
  brightYellow: 93,
  brightBlue: 94,
  brightMagenta: 95,
  brightCyan: 96,
  brightWhite: 97,

  // Standard Background
  bgBlack: 40,
  bgRed: 41,
  bgGreen: 42,
  bgYellow: 43,
  bgBlue: 44,
  bgMagenta: 45,
  bgCyan: 46,
  bgWhite: 47,

  // Bright Background
  bgBrightBlack: 100,
  bgBrightRed: 101,
  bgBrightGreen: 102,
  bgBrightYellow: 103,
  bgBrightBlue: 104,
  bgBrightMagenta: 105,
  bgBrightCyan: 106,
  bgBrightWhite: 107,
} as const satisfies Record<string, number>;

export type AnsiColorName = keyof typeof ANSI_COLORS;
export type AnsiColorValue = (typeof ANSI_COLORS)[AnsiColorName];
export type ColorCondition = [predicate: boolean, color: AnsiColorName];

/**
 * Wraps a string in the ANSI escape sequence for the given color and resets formatting afterward.
 * @param text - The text to style.
 * @param color - The ANSI color name to apply. Passing `"reset"` returns the text unchanged.
 * @returns The ANSI-formatted string.
 */
function applyAnsiColor(text: string, color: AnsiColorName): string {
  if (color === "reset") {
    return text;
  }
  return `\x1b[${ANSI_COLORS[color]}m${text}\x1b[${ANSI_COLORS.reset}m`;
}

/**
 * Applies an ANSI color directly or selects the color from the first truthy condition.
 * @param text - The text to colorize.
 * @param color - An ANSI color name, or an ordered list of `[condition, color]` tuples.
 * @returns The colorized string, or the original text if no conditions match.
 */
export function colorize(
  text: string,
  color: AnsiColorName | ColorCondition[],
): string {
  if (typeof color === "string") return applyAnsiColor(text, color);
  for (let i = 0; i < color.length; i++) {
    const [p, c] = color[i];
    if (p) {
      return applyAnsiColor(text, c);
    }
  }
  return text;
}
