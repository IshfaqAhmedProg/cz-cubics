import { getVisualWidth, sliceByVisualWidth } from "./getVisualWidth";

interface BoxOptions {
  padding?: number;
  maxWidth?: number;
  overflow?: "wrap" | "truncate";
}

// Strip ANSI escape codes so colored text doesn't break width calculations
const stripAnsi = (str: string): string =>
  str.replace(/\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])/g, "");

// Wrap or truncate a single line to fit within maxInnerWidth
function fitLine(
  line: string,
  maxInnerWidth: number,
  mode: "wrap" | "truncate",
): string[] {
  // 1. Check visual width instead of .length
  if (getVisualWidth(line) <= maxInnerWidth) return [line];

  const plain = stripAnsi(line);

  if (mode === "truncate") {
    return [
      maxInnerWidth > 1
        ? sliceByVisualWidth(plain, maxInnerWidth - 1) + "…"
        : "…",
    ];
  }

  // 2. Word-wrap using visual width
  const wrapped: string[] = [];
  let current = "";
  let currentWidth = 0;

  for (const word of plain.split(" ")) {
    const wordWidth = getVisualWidth(word);

    if (wordWidth > maxInnerWidth) {
      if (current) {
        wrapped.push(current);
        current = "";
        currentWidth = 0;
      }
      // Hard-break long words/URLs by visual columns
      let chunk = "";
      let chunkWidth = 0;
      const segmenter = new Intl.Segmenter();
      for (const { segment } of segmenter.segment(word)) {
        const segWidth = getVisualWidth(segment);
        if (chunkWidth + segWidth > maxInnerWidth && chunk) {
          wrapped.push(chunk);
          chunk = "";
          chunkWidth = 0;
        }
        chunk += segment;
        chunkWidth += segWidth;
      }
      if (chunk) {
        current = chunk;
        currentWidth = chunkWidth;
      }
    } else if (!current) {
      current = word;
      currentWidth = wordWidth;
    } else if (currentWidth + 1 + wordWidth <= maxInnerWidth) {
      current += " " + word;
      currentWidth += 1 + wordWidth;
    } else {
      wrapped.push(current);
      current = word;
      currentWidth = wordWidth;
    }
  }

  if (current) wrapped.push(current);
  return wrapped;
}
export function drawBox(text: string, options: BoxOptions = {}): string {
  const padding = options.padding ?? 1;
  const overflow = options.overflow ?? "wrap";

  // 1. Detect terminal width (fallback to 80 if piped/non-TTY)
  const terminalCols = process.stdout.columns || 80;
  const maxBoxWidth = Math.min(options.maxWidth ?? terminalCols, terminalCols);

  // 2. Subtract 2 for left/right borders ('│') and padding on both sides
  const maxInnerWidth = Math.max(1, maxBoxWidth - 2 - padding * 2);

  // 3. Process lines with overflow protection
  const fittedLines = text
    .split("\n")
    .flatMap((line) => fitLine(line, maxInnerWidth, overflow));

  // 4. Size box to the longest fitted line
  const contentWidth = Math.max(...fittedLines.map((l) => getVisualWidth(l)));
  const innerBoxWidth = contentWidth + padding * 2;
  const padStr = " ".repeat(padding);

  const top = `┌${"─".repeat(innerBoxWidth)}┐`;
  const bottom = `└${"─".repeat(innerBoxWidth)}┘`;
  const body = fittedLines.map((line) => {
    const rightSpace = " ".repeat(contentWidth - getVisualWidth(line));
    return `│${padStr}${line}${rightSpace}${padStr}│`;
  });

  return [top, ...body, bottom].join("\n");
}
