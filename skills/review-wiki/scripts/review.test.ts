import { afterEach, beforeEach, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { review } from "./review";

let root: string;

function write(path: string, value: string) {
  mkdirSync(join(root, path, ".."), { recursive: true });
  writeFileSync(join(root, path), value);
}

function page(topic: string, body: string) {
  write("aiddbrain/wiki/pages/" + topic + ".md", "---\ntitle: \"" + topic + "\"\ntopic: " + topic + "\n---\n\n" + body);
}

function index(...topics: string[]) {
  write("aiddbrain/wiki/index.md", "# Wiki index\n\n" + topics.map(topic => "- [" + topic + "](pages/" + topic + ".md)\n").join(""));
}

function snapshot() {
  const files = readdirSync(root, { recursive: true, withFileTypes: true }).filter(entry => entry.isFile() && !join(entry.parentPath, entry.name).split(/[\\/]/).includes(".git"));
  return files.map(entry => [join(entry.parentPath, entry.name), readFileSync(join(entry.parentPath, entry.name), "utf8")]).sort();
}

const p = (topic: string) => "aiddbrain/wiki/pages/" + topic + ".md";
const noGit = "The project is not a Git repository. The review skipped the obsolete check.";

function git(...args: string[]) {
  const result = Bun.spawnSync(["git", "-c", "user.name=Test", "-c", "user.email=test@example.com", ...args], { cwd: root, stderr: "pipe" });
  if (result.exitCode !== 0) throw new Error(result.stderr.toString());
  return result.stdout.toString().trim();
}

function commit(message: string) {
  git("add", "-A");
  git("commit", "-q", "-m", message);
  return git("rev-parse", "HEAD");
}

function register(entries: Record<string, string>) {
  write("aiddbrain/sources.yaml", "sources:\n" + Object.entries(entries).map(([path, status]) => "  " + path + ":\n    status: " + status + "\n").join(""));
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "aiddbrain-review-"));
  write("docs/Pricing policy.md", "# Pricing\n");
  write("docs/plans.md", "# Plans\n");
  write("docs/team.md", "# Team\n");
});

afterEach(() => rmSync(root, { force: true, recursive: true }));

test("SC0035 S0005R1 reports broken references and keeps the wiki and sources unchanged", () => {
  page("billing", [
    "# Billing",
    "",
    "## Current plans",
    "",
    "See [pricing](../../../docs/Pricing%20policy.md) and [old notes](../../../docs/old-notes.md).",
    "Read [plans](plans.md#current-plans), [the summary](#current-plans), and [refunds](refunds.md).",
    "Read [the missing part](plans.md#archive) and [this part](#missing).",
    "Keep [the site](https://example.com/docs/x.md) and `[code](../../../docs/code.md)`.",
    "",
  ].join("\n"));
  page("plans", "# Plans\n\n## Current plans\n\nSee [plans](../../../docs/plans.md).\n");
  page("orphan", "# Orphan\n\nSee [team](../../../docs/team.md).\n");
  index("billing", "plans", "gone");
  const before = snapshot();
  expect(review(root).brokenReferences).toEqual([
    { type: "missingSource", page: p("billing"), target: "../../../docs/old-notes.md" },
    { type: "missingPage", page: p("billing"), target: "refunds.md" },
    { type: "missingAnchor", page: p("billing"), target: "plans.md#archive" },
    { type: "missingAnchor", page: p("billing"), target: "#missing" },
    { type: "indexWithoutPage", page: "aiddbrain/wiki/index.md", target: "pages/gone.md" },
    { type: "pageWithoutIndex", page: p("orphan"), target: "aiddbrain/wiki/index.md" },
  ]);
  expect(snapshot()).toEqual(before);
});

test("SC0036 groups pages by cited source and by linked pairs without a shared source", () => {
  page("billing", "# Billing\n\nSee [pricing](../../../docs/Pricing%20policy.md) and [plans](../../../docs/plans.md).\nRead [plans](plans.md) and [team](team.md).\n");
  page("plans", "# Plans\n\nSee [plans](../../../docs/plans.md). Read [billing](billing.md).\n");
  page("team", "# Team\n\nSee [team](../../../docs/team.md).\n");
  page("support", "# Support\n\nSee [team](../../../docs/team.md).\n");
  index("billing", "plans", "support", "team");
  expect(review(root)).toEqual({
    pages: [p("billing"), p("plans"), p("support"), p("team")],
    brokenReferences: [],
    groups: [
      { source: "docs/plans.md", pages: [p("billing"), p("plans")] },
      { source: "docs/Pricing policy.md", pages: [p("billing")] },
      { source: "docs/team.md", pages: [p("support"), p("team")] },
      { link: [p("billing"), p("team")], pages: [p("billing"), p("team")] },
    ],
    obsolete: [],
    gaps: [],
    outdatedExplainers: [],
    warnings: [noGit],
  });
});

test("SC0037 limits a review to a topic page and the groups that contain it", () => {
  page("billing", "# Billing\n\nSee [plans](../../../docs/plans.md). Read [team](team.md).\n");
  page("plans", "# Plans\n\nSee [plans](../../../docs/plans.md) and [old](../../../docs/old.md).\n");
  page("team", "# Team\n\nSee [team](../../../docs/team.md).\n");
  page("support", "# Support\n\nSee [team](../../../docs/team.md) and [gone](../../../docs/gone.md).\n");
  index("billing", "plans", "support", "team");
  expect(review(root, "plans")).toEqual({
    topic: "plans",
    pages: [p("billing"), p("plans")],
    brokenReferences: [{ type: "missingSource", page: p("plans"), target: "../../../docs/old.md" }],
    groups: [{ source: "docs/plans.md", pages: [p("billing"), p("plans")] }],
    obsolete: [],
    warnings: [noGit],
  });
  expect(review(root, "billing").pages).toEqual([p("billing"), p("plans"), p("team")]);
});

test("SC0038 rejects an unknown topic, an invalid topic, an invalid page, and a wiki outside the project", () => {
  page("plans", "# Plans\n");
  index("plans");
  expect(() => review(root, "billing")).toThrow("No wiki page has the topic billing");
  expect(() => review(root, "../plans")).toThrow("Use a topic slug");
  write("aiddbrain/wiki/pages/broken.md", "# No frontmatter\n");
  expect(() => review(root)).toThrow("Missing page frontmatter");
  rmSync(join(root, "aiddbrain"), { recursive: true });
  expect(() => review(root)).toThrow("Expected a local wiki directory");
  const outside = mkdtempSync(join(tmpdir(), "aiddbrain-outside-"));
  try {
    symlinkSync(outside, join(root, "aiddbrain"), "junction");
    expect(() => review(root)).toThrow("Expected a local wiki directory");
  } finally {
    rmSync(outside, { force: true, recursive: true });
  }
});

test("SC0043 S0005R1 reports pages that cite a source changed after the last commit of the page", () => {
  page("billing", "# Billing\n\nSee [pricing](../../../docs/Pricing%20policy.md) and [plans](../../../docs/plans.md).\n");
  page("plans", "# Plans\n\nSee [plans](../../../docs/plans.md).\n");
  page("team", "# Team\n\nSee [team](../../../docs/team.md).\n");
  index("billing", "plans", "team");
  git("init", "-q");
  const first = commit("first");
  write("docs/plans.md", "# Plans\n\nThe Pro plan changed.\n");
  commit("change plans");
  page("plans", "# Plans\n\nThe Pro plan changed. See [plans](../../../docs/plans.md).\n");
  const revised = commit("revise plans page");
  write("docs/Pricing policy.md", "# Pricing\n\nNot committed.\n");
  const before = snapshot();
  const result = review(root);
  expect(result.obsolete).toEqual([
    { page: p("billing"), source: "docs/plans.md", since: first },
    { page: p("billing"), source: "docs/Pricing policy.md", since: first },
  ]);
  expect(result.warnings).toEqual([]);
  expect(revised).not.toBe(first);
  expect(review(root, "plans").obsolete).toEqual([]);
  expect(review(root, "billing").obsolete).toHaveLength(2);
  expect(snapshot()).toEqual(before);
});

test("SC0044 reports active sources that no page cites in a full review only", () => {
  page("plans", "# Plans\n\nSee [plans](../../../docs/plans.md) and [moved](../../../docs/moved.md).\n");
  index("plans");
  register({ "docs/plans.md": "Active", "docs/team.md": "Active", "docs/old.md": "Closed", "docs/gone.md": "Removed", "docs/new.md": "Active", "docs/moved.md": "Active" });
  expect(review(root).gaps).toEqual(["docs/new.md", "docs/team.md"]);
  expect(review(root, "plans")).not.toHaveProperty("gaps");
});

test("SC0045 skips the obsolete check with a warning without Git or without a commit", () => {
  page("plans", "# Plans\n\nSee [plans](../../../docs/plans.md) and [team](../../../docs/team.md).\n");
  index("plans");
  expect(review(root)).toMatchObject({ obsolete: [], warnings: [noGit] });
  git("init", "-q");
  git("add", "aiddbrain", "docs/plans.md");
  git("commit", "-q", "-m", "first");
  expect(review(root)).toMatchObject({
    obsolete: [],
    warnings: ["No commit for docs/team.md. The review skipped the obsolete check for it."],
  });
});

function explainer(name: string, pages: string[]) {
  write("aiddbrain/explainers/" + name + ".html", "<!DOCTYPE html><title>" + name + "</title><script type=\"application/json\" id=\"aiddbrain-explainer\">" + JSON.stringify({ title: name, subject: name, pages }) + "</script>");
}

test("SC0050 S0005R1 reports explainers that use a changed or missing page in a full review only", () => {
  page("plans", "# Plans\n\nSee [plans](../../../docs/plans.md).\n");
  page("team", "# Team\n\nSee [team](../../../docs/team.md).\n");
  index("plans", "team");
  explainer("overview", [p("plans"), p("team")]);
  explainer("old", [p("gone")]);
  write("aiddbrain/explainers/broken.html", "<!DOCTYPE html><title>Broken</title>");
  git("init", "-q");
  const first = commit("first");
  page("plans", "# Plans\n\nChanged. See [plans](../../../docs/plans.md).\n");
  commit("change plans page");
  const before = snapshot();
  const result = review(root);
  expect(result.outdatedExplainers).toEqual([{ explainer: "aiddbrain/explainers/overview.html", page: p("plans"), since: first }]);
  expect(result.obsolete).toEqual([]);
  expect(result.brokenReferences).toEqual([{ type: "missingPage", page: "aiddbrain/explainers/old.html", target: p("gone") }]);
  expect(result.warnings).toEqual(["Invalid explainer metadata in aiddbrain/explainers/broken.html. The review skipped it."]);
  expect(review(root, "plans")).not.toHaveProperty("outdatedExplainers");
  expect(snapshot()).toEqual(before);
});
