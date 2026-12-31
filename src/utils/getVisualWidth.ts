const segmenter = new Intl.Segmenter();

export function getVisualWidth(str: string): number {
  const plain = str.replace(/\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])/g, "");
  let width = 0;

  for (const { segment } of segmenter.segment(plain)) {
    // Match emojis, pictographs, and East Asian full-width characters
    if (
      /\p{Extended_Pictographic}|[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE10-\uFE6F\uFF00-\uFF60\uFFE0-\uFFE6]/u.test(
        segment,
      )
    ) {
      width += 2;
    } else {
      width += 1;
    }
  }
  return width;
}

// Helper to slice a string by visual column width without splitting emojis
export function sliceByVisualWidth(str: string, maxCols: number): string {
  let width = 0;
  let result = "";
  for (const { segment } of segmenter.segment(str)) {
    const segWidth = getVisualWidth(segment);
    if (width + segWidth > maxCols) break;
    result += segment;
    width += segWidth;
  }
  return result;
}
