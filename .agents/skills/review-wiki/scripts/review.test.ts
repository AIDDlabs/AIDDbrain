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
  const files = readdirSync(root, { recursive: true, withFileTypes: true }).filter(entry => entry.isFile());
  return files.map(entry => [join(entry.parentPath, entry.name), readFileSync(join(entry.parentPath, entry.name), "utf8")]).sort();
}

const p = (topic: string) => "aiddbrain/wiki/pages/" + topic + ".md";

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
