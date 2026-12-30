import { stat } from "node:fs/promises";
import { join } from "node:path";

export default async function hasPassport() {
  const path = join(
    process.env.GITHUB_WORKSPACE || process.cwd(),
    ".github",
    "copilot-instructions.md"
  );

  try {
    return (await stat(path)).isFile();
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") {
      return false;
    }
    throw error;
  }
}