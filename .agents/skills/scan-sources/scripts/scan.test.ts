import { afterEach, beforeEach, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { scan } from "./scan";

let root: string;

function write(path: string, value: string) {
  writeFileSync(join(root, path), value);
}

function git(...args: string[]) {
  return execFileSync("git", args, { cwd: root, stdio: "pipe" });
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "aiddbrain-scan-"));
  git("init");
  mkdirSync(join(root, "docs/Further reading"), { recursive: true });
  mkdirSync(join(root, "aiddbrain"));
  write("docs/Active note.md", "old\n");
  write("docs/stable.txt", "same\n");
  write("docs/closed.md", "old\n");
  git("add", "docs");
  git("-c", "user.name=Scan test", "-c", "user.email=scan@example.invalid", "commit", "-m", "baseline");
});

afterEach(() => rmSync(root, { force: true, recursive: true }));

test("SC0015 SC0016 SC0020 S0003R3 previews new, draft, changed, and active documents without a baseline", () => {
  const registry = JSON.stringify({ sources: {
    "docs/Active note.md": { status: "Active" },
    "docs/stable.txt": { status: "Active" },
    "docs/closed.md": { status: "Closed" },
    "docs/draft.md": { status: "Draft" },
    "docs/no-baseline.md": { status: "Active" },
  } });
  write("aiddbrain/sources.yaml", registry);
  write("docs/Active note.md", "new\n");
  write("docs/stable.txt", "same\r\n");
  write("docs/closed.md", "changed but closed\n");
  write("docs/draft.md", "draft\n");
  write("docs/new.markdown", "new\n");
  write("docs/no-baseline.md", "active\n");
  write("docs/Further reading/skip.md", "nested\n");
  write("docs/skip.ts", "code\n");
  symlinkSync(tmpdir(), join(root, "docs/outside.txt"), "junction");
  const before = git("status", "--porcelain");
  expect(scan(root, { folder: "docs", baseline: "HEAD" })).toEqual({
    newSources: ["docs/draft.md", "docs/new.markdown"],
    changedSources: ["docs/Active note.md"],
    withoutBaseline: ["docs/no-baseline.md"],
    missingSources: [],
  });
  expect(git("status", "--porcelain")).toEqual(before);
  expect(readFileSync(join(root, "aiddbrain/sources.yaml"), "utf8")).toBe(registry);
  expect(readFileSync(join(root, "docs/Active note.md"), "utf8")).toBe("new\n");
});

test("SC0028 S0003R3 reports registered Active and Closed sources that no longer exist", () => {
  const registry = JSON.stringify({ sources: {
    "docs/Moved Active.md": { status: "Active" },
    "docs/moved-closed.md": { status: "Closed" },
    "docs/stable.txt": { status: "Active" },
    "docs/Further reading/nested.md": { status: "Active" },
    "other/elsewhere.md": { status: "Active" },
  } });
  write("aiddbrain/sources.yaml", registry);
  const before = git("status", "--porcelain");
  expect(scan(root, { folder: "docs", baseline: "HEAD" })).toEqual({
    newSources: ["docs/Active note.md", "docs/closed.md"],
    changedSources: [],
    withoutBaseline: [],
    missingSources: ["docs/Moved Active.md", "docs/moved-closed.md"],
  });
  expect(git("status", "--porcelain")).toEqual(before);
  expect(readFileSync(join(root, "aiddbrain/sources.yaml"), "utf8")).toBe(registry);
});

test("SC0032 skips a removed source and lists it as new when its file returns", () => {
  write("aiddbrain/sources.yaml", JSON.stringify({ sources: { "docs/gone.md": { status: "Removed" } } }));
  const empty = { newSources: ["docs/Active note.md", "docs/closed.md", "docs/stable.txt"], changedSources: [], withoutBaseline: [], missingSources: [] };
  expect(scan(root, { folder: "docs", baseline: "HEAD" })).toEqual(empty);
  write("docs/gone.md", "back\n");
  expect(scan(root, { folder: "docs", baseline: "HEAD" }).newSources).toEqual(["docs/Active note.md", "docs/closed.md", "docs/gone.md", "docs/stable.txt"]);
});

test("SC0018 rejects unsafe folders, invalid refs, and invalid source registers", () => {
  symlinkSync(tmpdir(), join(root, "outside"), "junction");
  expect(() => scan(root, { folder: "outside", baseline: "HEAD" })).toThrow("local project folder");
  expect(() => scan(root, { folder: "..", baseline: "HEAD" })).toThrow("relative to the project root");
  expect(() => scan(root, { folder: "aiddbrain", baseline: "HEAD" })).toThrow("project data");
  expect(() => scan(root, { folder: "docs", baseline: "--help" })).toThrow("valid local Git commit");
  write("aiddbrain/sources.yaml", "sources: {docs/closed.md: {status: invalid}}\n");
  expect(() => scan(root, { folder: "docs", baseline: "HEAD" })).toThrow("Invalid status");
});
