import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { isAbsolute, join, relative, resolve, sep } from "node:path";

type Metadata = { title: string; subject: string; pages: string[] };
type Saved = { explainer: string; title: string; pages: string[] };
type Tag = { name: string; attributes: Map<string, string> };

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const metadataBlock = /<script\b[^>]*\bid\s*=\s*["']aiddbrain-explainer["'][^>]*>([\s\S]*?)<\/script\s*>/i;
const external = /^(?:[a-z][a-z0-9+.-]+:|\/\/)/i;
const loadsCode = /\bfetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|\bimport\s*\(|^\s*import\s[^;]*\bfrom\b|importScripts/m;
const resourceAttributes = new Set(["src", "srcset", "href", "xlink:href", "data", "poster", "action", "background", "formaction"]);

function pathKey(path: string) {
  return sep === "\\" ? path.toLowerCase() : path;
}

function inside(base: string, path: string) {
  const offset = relative(base, path);
  return offset !== "" && offset !== ".." && !offset.startsWith(".." + sep) && !isAbsolute(offset);
}

function local(path: string) {
  const entry = lstatSync(path, { throwIfNoEntry: false });
  return Boolean(entry) && pathKey(realpathSync(path)) === pathKey(path);
}

function projectName(project: string, path: string) {
  return relative(project, path).split(sep).join("/");
}

function decode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return undefined;
  }
}

function entities(value: string) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

function tags(markup: string): Tag[] {
  const result: Tag[] = [];
  for (const [, name, rest = ""] of markup.matchAll(/<([a-zA-Z][\w:-]*)(\s[^>]*)?>/g)) {
    const attributes = new Map<string, string>();
    for (const [, key, double, single, bare] of rest.matchAll(/([^\s"'=<>\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
      attributes.set(key.toLowerCase(), entities(double ?? single ?? bare ?? ""));
    }
    result.push({ name: name.toLowerCase(), attributes });
  }
  return result;
}

function cssLoads(css: string) {
  const urls = [...css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/gi)].map(([, a, b, c]) => (a ?? b ?? c ?? "").trim());
  const embedded = (url: string) => url.startsWith("data:") || url.startsWith("#");
  return /@import\b/i.test(css) || urls.some(url => !embedded(url));
}

function parseMetadata(html: string): Metadata {
  const match = metadataBlock.exec(html);
  const hasBlock = match !== null;
  if (!hasBlock) throw new Error("Missing the aiddbrain-explainer metadata block.");
  let data: unknown;
  try {
    data = JSON.parse(match![1]);
  } catch {
    throw new Error("Invalid JSON in the aiddbrain-explainer metadata block.");
  }
  const value = data as Partial<Metadata> | null;
  const validText = typeof value?.title === "string" && value.title.trim() !== "" && typeof value.subject === "string" && value.subject.trim() !== "";
  const validPages = Array.isArray(value?.pages) && value.pages.length > 0 && value.pages.every(page => typeof page === "string");
  const valid = validText && validPages;
  if (!valid) throw new Error("The metadata block needs a title, a subject, and a non-empty list of pages.");
  return value as Metadata;
}

function tagLinks(tag: Tag) {
  const inlineStyle = tag.attributes.get("style");
  const inlineLoads = inlineStyle !== undefined && cssLoads(inlineStyle);
  if (inlineLoads) throw new Error("A style attribute loads an external resource.");
  const links: string[] = [];
  for (const [key, value] of tag.attributes) {
    const isResource = resourceAttributes.has(key);
    const isLink = tag.name === "a" && (key === "href" || key === "xlink:href");
    const embedded = value.startsWith("#") || value.startsWith("data:");
    if (isLink) links.push(value);
    const loads = isResource && !isLink && !embedded;
    if (loads) throw new Error("The element <" + tag.name + "> loads " + key + "=\"" + value + "\". Embed it in the file.");
  }
  return links;
}

function checkStandalone(html: string) {
  const withoutComments = html.replace(/<!--[\s\S]*?-->/g, "");
  const scripts = [...withoutComments.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)].map(([, code]) => code);
  const styles = [...withoutComments.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)].map(([, css]) => css);
  const markup = withoutComments.replace(/<script\b([^>]*)>[\s\S]*?<\/script\s*>/gi, "<script$1></script>").replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, "");
  const codeLoads = scripts.some(code => loadsCode.test(code));
  if (codeLoads) throw new Error("A script loads an external resource.");
  const styleLoads = styles.some(cssLoads);
  if (styleLoads) throw new Error("A style loads an external resource.");
  return tags(markup).flatMap(tagLinks);
}

function wikiLinks(project: string, links: string[]) {
  const explainers = join(project, "aiddbrain", "explainers");
  const wiki = join(project, "aiddbrain", "wiki", "pages");
  const result = new Set<string>();
  for (const target of links) {
    const isOwn = target === "" || target.startsWith("#") || external.test(target);
    if (isOwn) continue;
    const file = decode(target.split("#")[0]);
    const undecodable = file === undefined;
    if (undecodable) throw new Error("Invalid link: " + target);
    const path = resolve(explainers, file!);
    const toWiki = inside(wiki, path) && /\.md$/i.test(path);
    if (!toWiki) throw new Error("Link only to wiki pages: " + target);
    const exists = local(path) && lstatSync(path).isFile();
    if (!exists) throw new Error("No wiki page for the link " + target + ".");
    result.add(projectName(project, path));
  }
  return result;
}

// The metadata must list each linked wiki page, and the explainer must link to each listed page.
function checkPageList(listed: Set<string>, linked: Set<string>) {
  const missingFromList = [...linked].filter(page => !listed.has(page));
  const unlisted = missingFromList.length > 0;
  if (unlisted) throw new Error("The metadata pages do not list: " + missingFromList.join(", "));
  const notLinked = [...listed].filter(page => !linked.has(page));
  const unlinked = notLinked.length > 0;
  if (unlinked) throw new Error("No link to the listed pages: " + notLinked.join(", "));
}

function explainerFile(data: string, explainer: string) {
  const folder = join(data, "explainers");
  const folderEntry = lstatSync(folder, { throwIfNoEntry: false });
  const validFolder = !folderEntry || (local(folder) && folderEntry.isDirectory());
  if (!validFolder) throw new Error("Expected a local explainers directory: aiddbrain/explainers.");
  mkdirSync(folder, { recursive: true });
  const path = join(folder, explainer + ".html");
  const fileEntry = lstatSync(path, { throwIfNoEntry: false });
  const validFile = !fileEntry || (local(path) && fileEntry.isFile());
  if (!validFile) throw new Error("Expected a local explainer file: " + explainer + ".html");
  return path;
}

export function save(projectPath: string, explainer: string, html: string): Saved {
  const project = realpathSync(projectPath);
  const validSlug = slug.test(explainer);
  if (!validSlug) throw new Error("Use an explainer slug, for example overview.");
  const data = join(project, "aiddbrain");
  const validData = local(data) && lstatSync(data).isDirectory() && local(join(data, "wiki", "pages"));
  if (!validData) throw new Error("Expected a local wiki directory: aiddbrain/wiki/pages.");
  const isDocument = /^\uFEFF?\s*<!DOCTYPE html>/i.test(html) && /<title>[^<]*\S[^<]*<\/title>/i.test(html);
  if (!isDocument) throw new Error("The explainer must start with <!DOCTYPE html> and have a <title>.");
  const metadata = parseMetadata(html);
  const linked = wikiLinks(project, checkStandalone(html));
  const listed = new Set(metadata.pages);
  checkPageList(listed, linked);
  const path = explainerFile(data, explainer);
  writeFileSync(path, html);
  return { explainer: projectName(project, path), title: metadata.title, pages: [...listed].sort() };
}

const directRun = import.meta.main;
if (directRun) {
  try {
    const [command, explainer, ...rest] = Bun.argv.slice(2);
    const valid = command === "save" && explainer !== undefined && rest.length === 0;
    if (!valid) throw new Error("Use explain.ts save <slug> with the HTML on standard input.");
    const html = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(readFileSync(0));
    console.log(JSON.stringify({ ok: true, ...save(process.cwd(), explainer, html) }));
  } catch (error) {
    console.error(JSON.stringify({ error: error instanceof Error ? error.message : String(error) }));
    process.exitCode = 1;
  }
}
