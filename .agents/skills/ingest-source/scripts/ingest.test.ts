import { afterEach, beforeEach, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { ingest, inspect } from "./ingest";

const originalDirectory = process.cwd();
const source = "docs/Billing policy.md";
const decision = "Customers can cancel an invoice before payment.";
const billingDecision = { topic: "billing", title: "Billing", text: decision };
const page = "aiddbrain/wiki/pages/billing.md";
const index = "aiddbrain/wiki/index.md";
const metadata = "aiddbrain/sources.yaml";
let project: string;

beforeEach(() => {
  project = mkdtempSync(join(tmpdir(), "aiddbrain-ingest-"));
  process.chdir(project);
  mkdirSync("docs");
  writeFileSync(source, decision);
});

afterEach(() => {
  process.chdir(originalDirectory);
  rmSync(project, { recursive: true, force: true });
});

function record(text = decision) {
  return ingest(source, { ...billingDecision, text });
}

test("SC0001 creates a page and updates one entry in place", () => {
  record();
  const unrelated = "- Issue a receipt after payment. [Receipts](../../../docs/receipts.md)";
  writeFileSync(page, readFileSync(page, "utf8") + unrelated + "\n");
  record("Customers can cancel an unpaid invoice.");
  const content = readFileSync(page, "utf8");
  expect(content).toContain("Customers can cancel an unpaid invoice.");
  expect(content.match(/Billing%20policy\.md/g)).toHaveLength(1);
  expect(content).toContain(unrelated);
  expect(readFileSync(source, "utf8")).toBe(decision);
});

test("SC0002 SC0003 S0001R7 resolves the encoded citation and rejects external paths", () => {
  expect(() => ingest("../README.md", billingDecision)).toThrow("relative");
  expect(Bun.file(page).size).toBe(0);
  record();
  const line = readFileSync(page, "utf8").split("\n").find(line => line.includes(decision))!;
  const href = line.match(/\]\(([^)]+)\)/)![1];
  expect(href).toContain("Billing%20policy.md");
  expect(resolve("aiddbrain/wiki/pages", decodeURIComponent(href))).toBe(resolve(source));
});

test("S0001R7 rejects a source that is no longer UTF-8 after inspection", () => {
  expect(inspect(source).content).toBe(decision);
  writeFileSync(source, new Uint8Array([0xff]));
  expect(() => record()).toThrow("UTF-8");
  expect(readFileSync(source)).toEqual(Buffer.from([0xff]));
});

test("S0001R7 rejects a source or destination redirected outside the project", () => {
  mkdirSync("external-fixture");
  const target = resolve(originalDirectory, "docs");
  symlinkSync(target, "docs/redirect", "junction");
  expect(() => ingest("docs/redirect/product/product.brief.md", billingDecision)).toThrow("in the project");
  symlinkSync(target, "aiddbrain", "junction");
  expect(() => record()).toThrow("redirected");
});

test("SC0004 indexes all pages in file name order", () => {
  mkdirSync("aiddbrain/wiki/pages", { recursive: true });
  writeFileSync("aiddbrain/wiki/pages/receipts.md", "---\ntitle: Receipts\ntopic: receipts\n---\n\n# Receipts\n");
  record();
  expect(readFileSync(index, "utf8")).toBe("# Wiki index\n\n- [Billing](pages/billing.md)\n- [Receipts](pages/receipts.md)\n");
});

test("SC0005 activates Draft and preserves Closed records", () => {
  mkdirSync("aiddbrain");
  writeFileSync(metadata, 'sources:\n  "docs/Billing policy.md":\n    status: Draft\n  docs/other.md:\n    status: Closed\n');
  expect(record().status).toBe("Active");
  expect(Bun.YAML.parse(readFileSync(metadata, "utf8"))).toEqual({
    sources: { [source]: { status: "Active" }, "docs/other.md": { status: "Closed" } },
  });
  writeFileSync(metadata, readFileSync(metadata, "utf8").replace("Active", "Closed"));
  expect(record().status).toBe("Closed");
});

test("SC0006 S0001R8 restores the page and preserves the Draft record when publishing the index fails", () => {
  record();
  const oldPage = readFileSync(page);
  const oldIndex = readFileSync(index);
  const oldMetadata = readFileSync(metadata, "utf8").replace("Active", "Draft");
  writeFileSync(metadata, oldMetadata);
  expect(() => ingest(source, { ...billingDecision, text: "Revised decision." }, (path, content) => {
    const isIndexWrite = path === resolve(index);
    if (isIndexWrite) throw new Error("Index write failed.");
    writeFileSync(path, content);
  })).toThrow("Index write failed.");
  expect(readFileSync(page)).toEqual(oldPage);
  expect(readFileSync(index)).toEqual(oldIndex);
  expect(readFileSync(metadata, "utf8")).toBe(oldMetadata);
});

const moved = "docs/policies/Billing policy.md";
const oldLink = "../../../docs/Billing%20policy.md";
const newLink = "../../../docs/policies/Billing%20policy.md";

function pageBody() {
  const content = readFileSync(page, "utf8");
  return content.slice(/^---\r?\n[\s\S]*?\r?\n---\r?\n/.exec(content)![0].length);
}

function moveSource() {
  record();
  mkdirSync("docs/policies");
  renameSync(source, moved);
  const previousBody = pageBody();
  return { previousBody, body: previousBody.replace(oldLink, newLink) };
}

function revise(path: string, revision: { previousBody: string; body: string; replaces?: string[] }) {
  return ingest(path, { ...billingDecision, revision });
}

function snapshot() {
  return [readFileSync(page, "utf8"), readFileSync(index, "utf8"), readFileSync(metadata, "utf8")];
}

test("SC0029 moves the citation and the register record to the new source path", () => {
  const revision = moveSource();
  const result = revise(moved, { ...revision, replaces: [source] });
  expect(result.status).toBe("Active");
  expect(readFileSync(page, "utf8")).toContain(newLink);
  expect(readFileSync(page, "utf8")).not.toContain(oldLink);
  expect(Bun.YAML.parse(readFileSync(metadata, "utf8"))).toEqual({ sources: { [moved]: { status: "Active" } } });
});

test("SC0030 S0001R6 rejects a missing cited source that the revision does not replace", () => {
  const revision = moveSource();
  const before = snapshot();
  expect(() => revise(moved, revision)).toThrow(source);
  expect(() => revise(moved, { ...revision, body: revision.previousBody })).toThrow(source);
  expect(snapshot()).toEqual(before);
});

test("S0001R6 rejects a dropped existing source and a stale page", () => {
  record();
  writeFileSync("docs/receipts.md", "Issue a receipt after payment.");
  ingest("docs/receipts.md", { ...billingDecision, text: "Issue a receipt after payment." });
  const previousBody = pageBody();
  const before = snapshot();
  const withoutReceipts = previousBody.split("\n").filter(line => !line.includes("receipts.md")).join("\n");
  expect(() => revise(source, { previousBody, body: withoutReceipts })).toThrow("preserve existing sources");
  expect(() => revise(source, { previousBody: previousBody + "x", body: previousBody })).toThrow("has changed");
  expect(snapshot()).toEqual(before);
});

test("S0001R9 rejects an existing, outside, or unregistered replaced path", () => {
  const revision = moveSource();
  writeFileSync("docs/other.md", "Other");
  const before = snapshot();
  expect(() => revise(moved, { ...revision, replaces: [source, "docs/other.md"] })).toThrow("replaces");
  expect(() => revise(moved, { ...revision, replaces: [source, "../outside.md"] })).toThrow("replaces");
  expect(() => revise(moved, { ...revision, replaces: [source, "docs/unknown.md"] })).toThrow("replaces");
  expect(snapshot()).toEqual(before);
});

test("SC0031 keeps external links and anchors and cites a source with an anchor", () => {
  record();
  const previousBody = pageBody();
  const links = "\nSee the [AIDDbook guide](https://aiddlabs.github.io/AIDDbook/), [mail](mailto:team@example.invalid), [shared](//example.invalid/x), and [the top](#billing).\n";
  const withLinks = previousBody + links;
  revise(source, { previousBody, body: withLinks });
  const anchored = pageBody() + "\n- Cancel before payment. [Cancellation rule](../../../docs/Billing%20policy.md#cancel)\n";
  revise(source, { previousBody: pageBody(), body: anchored });
  expect(readFileSync(page, "utf8")).toContain("https://aiddlabs.github.io/AIDDbook/");
  expect(readFileSync(page, "utf8")).toContain("Billing%20policy.md#cancel");
  expect(Bun.YAML.parse(readFileSync(metadata, "utf8"))).toEqual({ sources: { [source]: { status: "Active" } } });
});

test("S0001R6 rejects a local file link that looks like an external link", () => {
  record();
  const previousBody = pageBody();
  const before = snapshot();
  for (const target of ["C:/outside.md", "file:///C:/outside.md", "FILE:///tmp/outside.md"]) {
    expect(() => revise(source, { previousBody, body: previousBody + "\n[Outside](" + target + ")\n" })).toThrow();
  }
  expect(snapshot()).toEqual(before);
});

const refunds = { topic: "refunds", title: "Refunds", text: "Refund a cancelled invoice." };
const refundsPage = "aiddbrain/wiki/pages/refunds.md";

function bodyOf(path: string) {
  const content = readFileSync(path, "utf8");
  return content.slice(/^---\r?\n[\s\S]*?\r?\n---\r?\n/.exec(content)![0].length);
}

function withoutCitations(body: string) {
  return body.split("\n").filter(line => !line.includes("Billing%20policy.md")).join("\n");
}

function deleteCitedSource() {
  record();
  ingest(source, refunds);
  rmSync(source);
}

test("SC0033 sets Removed only after the last page drops the deleted source", () => {
  deleteCitedSource();
  const first = bodyOf(page);
  const firstResult = ingest(source, { ...billingDecision, revision: { previousBody: first, body: withoutCitations(first), removes: [source] } });
  expect(firstResult.status).toBe("Active");
  expect(firstResult.citedBy).toEqual([refundsPage]);
  const second = bodyOf(refundsPage);
  const secondResult = ingest(source, { ...refunds, revision: { previousBody: second, body: withoutCitations(second), removes: [source] } });
  expect(secondResult.status).toBe("Removed");
  expect(secondResult.citedBy).toEqual([]);
  expect(Bun.YAML.parse(readFileSync(metadata, "utf8"))).toEqual({ sources: { [source]: { status: "Removed" } } });
  expect(readFileSync(page, "utf8") + readFileSync(refundsPage, "utf8")).not.toContain("Billing%20policy.md");
});

test("SC0034 activates a removed source when its file returns", () => {
  mkdirSync("aiddbrain");
  writeFileSync(metadata, JSON.stringify({ sources: { [source]: { status: "Removed" } } }));
  expect(record().status).toBe("Active");
});

test("S0001R6 S0001R9 rejects invalid removals without file changes", () => {
  deleteCitedSource();
  writeFileSync("docs/other.md", "Other");
  const previousBody = bodyOf(page);
  const before = snapshot();
  const removal = (body: string, removes: string[]) => ingest(source, { ...billingDecision, revision: { previousBody, body, removes } });
  expect(() => removal(previousBody, [source])).toThrow("missing source");
  expect(() => removal(withoutCitations(previousBody), [source, "docs/other.md"])).toThrow("removes");
  expect(() => removal(withoutCitations(previousBody), [source, "docs/unknown.md"])).toThrow("removes");
  expect(() => removal(withoutCitations(previousBody), [])).toThrow();
  expect(snapshot()).toEqual(before);
});
