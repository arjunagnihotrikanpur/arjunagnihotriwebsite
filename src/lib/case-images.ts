import fs from "node:fs";
import path from "node:path";

const EXTENSIONS = ["png", "jpg", "jpeg", "webp", "avif"];

/**
 * Finds the screenshots you put in public/portfolio, named <imageBase>-1.<ext>
 * and <imageBase>-2.<ext>. Any common image extension works. Runs at build time,
 * so a missing file simply means no picture is shown (never a broken image).
 */
export function getCaseImages(imageBase?: string): string[] {
  if (!imageBase) return [];
  const dir = path.join(process.cwd(), "public", "portfolio");
  const found: string[] = [];
  for (const n of [1, 2, 3, 4]) {
    for (const ext of EXTENSIONS) {
      const file = `${imageBase}-${n}.${ext}`;
      try {
        if (fs.existsSync(path.join(dir, file))) {
          found.push(`/portfolio/${file}`);
          break;
        }
      } catch {
        /* ignore */
      }
    }
  }
  return found;
}
