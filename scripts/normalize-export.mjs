import { copyFile, readdir } from "node:fs/promises";
import path from "node:path";

// Some Windows exports write nested route segments as folders, while Next's
// client router prefetches a single dot-separated filename. Preserve both.
const root = path.resolve("out");
const files = await readdir(root, { recursive: true });
const existing = new Set(files);
for (const file of files) {
  if (!file.endsWith(".txt")) continue;
  const parts = file.split(path.sep);
  const segment = parts.findIndex((part) => part.startsWith("__next."));
  if (segment < 0 || segment === parts.length - 1) continue;
  const flat = path.join(
    ...parts.slice(0, segment),
    parts.slice(segment).join("."),
  );
  if (!existing.has(flat))
    await copyFile(path.join(root, file), path.join(root, flat));
}
