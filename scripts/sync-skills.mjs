// Copy skills/ to the project-local Codex installation in .agents/skills/.
// Use --check to report differences without changes. The check fails if the copies differ.
import { cpSync, existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const source = join(root, "skills");
const target = join(root, ".agents", "skills");
const checkOnly = process.argv.includes("--check");

function files(directory) {
  const hasDirectory = existsSync(directory);
  if (!hasDirectory) return [];
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => relative(directory, join(entry.parentPath, entry.name)).split("\\").join("/"))
    .sort();
}

function differences() {
  const expected = files(source);
  const actual = new Set(files(target));
  const changed = expected.filter(path => {
    const isMissing = !actual.has(path);
    return isMissing || !readFileSync(join(source, path)).equals(readFileSync(join(target, path)));
  });
  const extra = [...actual].filter(path => !expected.includes(path));
  return [...changed, ...extra];
}

const different = differences();
const isInSync = different.length === 0;
if (checkOnly) {
  if (!isInSync) {
    console.error("The skill copy in .agents/skills differs from skills. Run `bun run sync-skills`.\n" + different.join("\n"));
    process.exit(1);
  }
  console.log("The skill copy in .agents/skills matches skills.");
} else {
  rmSync(target, { recursive: true, force: true });
  cpSync(source, target, { recursive: true });
  console.log(isInSync ? "The skill copy was already current." : "Updated .agents/skills: " + different.length + " files.");
}
