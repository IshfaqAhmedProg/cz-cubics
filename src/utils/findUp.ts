import { statSync } from "node:fs";
import { dirname, join } from "node:path";

/** Simple findUp to replace "find-up" */
export function findUp(filename: string): string | undefined {
  let dir = process.cwd();
  while (true) {
    const filepath = join(dir, filename);
    if (statSync(filepath, { throwIfNoEntry: false })?.isFile()) {
      return filepath;
    }
    const parent = dirname(dir);
    if (parent === dir) return undefined; // reached the root
    dir = parent;
  }
}
