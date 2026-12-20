import { afterEach, beforeEach, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { save } from "./explain";

let root: string;

function write(path: string, value: string) {
  mkdirSync(join(root, path, ".."), { recursive: true });
  writeFileSync(join(root, path), value);
}

function page(topic: string) {
  write("aiddbrain/wiki/pages/" + topic + ".md", "---\ntitle: \"" + topic + "\"\ntopic: " + topic + "\n---\n\n# " + topic + "\n");
}

function wikiSnapshot() {
  const files = readdirSync(join(root, "aiddbrain"), { recursive: true, withFileTypes: true }).filter(entry => entry.isFile());
  return files.filter(entry => !entry.parentPath.includes("explainers"))
    .map(entry => [join(entry.parentPath, entry.name), readFileSync(join(entry.parentPath, entry.name), "utf8")]).sort();
}

const p = (topic: string) => "aiddbrain/wiki/pages/" + topic + ".md";

function explainer(options: { pages?: string[]; body?: string; head?: string; metadata?: string } = {}) {
  const pages = options.pages ?? [p("plans"), p("billing")];
  const metadata = options.metadata ?? JSON.stringify({ title: "Plans", subject: "How plans and billing work", pages });
  const body = options.body ?? '<a href="../wiki/pages/plans.md">Plans</a> <a href="../wiki/pages/billing.md#payments">Billing</a>';
  return [
    "<!DOCTYPE html>",
    "<html lang=\"en\"><head><meta charset=\"utf-8\"><title>Plans</title>",
    "<style>body { background: url(data:image/png;base64,AAAA); } .x { fill: url(#grad); }</style>",
    options.head ?? "",
    "<script type=\"application/json\" id=\"aiddbrain-explainer\">" + metadata + "</script>",
    "</head><body>",
    "<svg><defs><linearGradient id=\"grad\"></linearGradient></defs><use href=\"#grad\"></use></svg>",
    body,
    "<a href=\"#top\">Top</a> <a href=\"https://example.com\">Site</a>",
    "<script>document.querySelector('a').focus();</script>",
    "</body></html>",
  ].join("\n");
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "aiddbrain-explain-"));
  page("plans");
  page("billing");
  write("docs/plans.md", "# Plans\n");
});

afterEach(() => rmSync(root, { force: true, recursive: true }));

test("SC0046 S0006R1 saves a standalone explainer that links to wiki pages and keeps the wiki unchanged", () => {
  const before = wikiSnapshot();
  const html = explainer();
  expect(save(root, "plans", html)).toEqual({
    explainer: "aiddbrain/explainers/plans.html",
    title: "Plans",
    pages: [p("billing"), p("plans")],
  });
  expect(readFileSync(join(root, "aiddbrain/explainers/plans.html"), "utf8")).toBe(html);
  expect(wikiSnapshot()).toEqual(before);
  expect(save(root, "plans", explainer({ pages: [p("plans")], body: '<a href="../wiki/pages/plans.md">Plans</a>' })).pages).toEqual([p("plans")]);
});

test("SC0047 rejects an explainer that loads an external resource", () => {
  const cases = [
    { head: '<link rel="stylesheet" href="https://cdn.example.com/x.css">', error: "loads href" },
    { head: '<script src="https://cdn.example.com/mermaid.js"></script>', error: "loads src" },
    { head: '<script src="local.js"></script>', error: "loads src" },
    { head: "<style>@import url(https://fonts.example.com/roboto.css);</style>", error: "A style loads" },
    { head: "<style>body { background: url('https://example.com/a.png'); }</style>", error: "A style loads" },
    { head: "<script>fetch('https://example.com/data.json');</script>", error: "A script loads" },
    { body: '<a href="../wiki/pages/plans.md">Plans</a> <a href="../wiki/pages/billing.md">Billing</a> <img src="logo.png">', error: "loads src" },
    { body: '<a href="../wiki/pages/plans.md">Plans</a> <a href="../wiki/pages/billing.md">Billing</a> <div style="background:url(http://x/y.png)"></div>', error: "A style attribute loads" },
  ];
  for (const { error, ...options } of cases) {
    expect(() => save(root, "plans", explainer(options))).toThrow(error);
  }
  expect(existsSync(join(root, "aiddbrain/explainers/plans.html"))).toBe(false);
});

test("SC0048 rejects invalid links, a page list that does not match the links, and invalid input", () => {
  const links = '<a href="../wiki/pages/plans.md">Plans</a> <a href="../wiki/pages/billing.md">Billing</a>';
  expect(() => save(root, "plans", explainer({ body: links + ' <a href="../wiki/pages/refunds.md">Refunds</a>' }))).toThrow("No wiki page for the link");
  expect(() => save(root, "plans", explainer({ body: links + ' <a href="../../docs/plans.md">Source</a>' }))).toThrow("Link only to wiki pages");
  expect(() => save(root, "plans", explainer({ pages: [p("plans")] }))).toThrow("The metadata pages do not list: " + p("billing"));
  expect(() => save(root, "plans", explainer({ body: '<a href="../wiki/pages/plans.md">Plans</a>' }))).toThrow("No link to the listed pages: " + p("billing"));
  expect(() => save(root, "plans", explainer({ metadata: "{not json" }))).toThrow("Invalid JSON");
  expect(() => save(root, "plans", explainer({ metadata: JSON.stringify({ title: "Plans", pages: [] }) }))).toThrow("needs a title, a subject");
  expect(() => save(root, "plans", explainer().replace(/<script type="application\/json"[^]*?<\/script>/, ""))).toThrow("Missing the aiddbrain-explainer metadata block");
  expect(() => save(root, "plans", "<html><title>Plans</title></html>")).toThrow("must start with <!DOCTYPE html>");
  expect(() => save(root, "../plans", explainer())).toThrow("Use an explainer slug");
  const outside = mkdtempSync(join(tmpdir(), "aiddbrain-outside-"));
  try {
    symlinkSync(outside, join(root, "aiddbrain", "explainers"), "junction");
    expect(() => save(root, "plans", explainer())).toThrow("Expected a local explainers directory");
  } finally {
    rmSync(outside, { force: true, recursive: true });
  }
  rmSync(join(root, "aiddbrain"), { recursive: true });
  expect(() => save(root, "plans", explainer())).toThrow("Expected a local wiki directory");
});
