import { lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";

type FindingType = "missingSource" | "missingPage" | "missingAnchor" | "indexWithoutPage" | "pageWithoutIndex";
type BrokenReference = { type: FindingType; page: string; target: string };
type Group = { source: string; pages: string[] } | { link: string[]; pages: string[] };
type Obsolete = { page: string; source: string; since: string };
type Outdated = { explainer: string; page: string; since: string };
type Report = {
  topic?: string;
  pages: string[];
  brokenReferences: BrokenReference[];
  groups: Group[];
  obsolete: Obsolete[];
  gaps?: string[];
  outdatedExplainers?: Outdated[];
  warnings: string[];
};
type Page = { path: string; topic: string; body: string; anchors: Set<string> };

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const markdownLink = /(?<!!)\[(?:\\[^\r\n]|[^\\\]\r\n])*\]\(([^)\s]+)(?:\s+"[^"\r\n]*")?\)/g;
const external = /^(?:[a-z][a-z0-9+.-]+:|\/\/)/i;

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

function read(path: string) {
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(readFileSync(path));
}

function withoutCode(text: string) {
  return text.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, "").replace(/`[^`\r\n]*`/g, "");
}

function anchors(body: string) {
  const result = new Set<string>();
  const counts = new Map<string, number>();
  for (const [, heading] of withoutCode(body).matchAll(/^#{1,6}[ \t]+(.+?)[ \t#]*$/gm)) {
    const base = heading.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, "").replace(/ /g, "-");
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    result.add(count === 0 ? base : base + "-" + count);
  }
  return result;
}

function readPage(path: string): Page {
  const content = read(path);
  const match = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(content);
  const hasFrontmatter = match !== null;
  if (!hasFrontmatter) throw new Error("Missing page frontmatter: " + path);
  const metadata = Bun.YAML.parse(match[1]) as Record<string, unknown> | null;
  const topic = metadata?.topic;
  const validTopic = typeof topic === "string" && slug.test(topic);
  if (!validTopic) throw new Error("Invalid page topic: " + path);
  const body = content.slice(match[0].length);
  return { path, topic, body, anchors: anchors(body) };
}

function links(text: string) {
  return [...withoutCode(text).matchAll(markdownLink)].map(([, target]) => target);
}

function decode(target: string) {
  try {
    return decodeURIComponent(target);
  } catch {
    return undefined;
  }
}

function wikiPaths(project: string) {
  const data = resolve(project, "aiddbrain");
  const wiki = join(data, "wiki");
  const pages = join(wiki, "pages");
  const index = join(wiki, "index.md");
  for (const path of [data, wiki, pages]) {
    const valid = local(path) && lstatSync(path).isDirectory();
    if (!valid) throw new Error("Expected a local wiki directory: " + relative(project, path));
  }
  const validIndex = !lstatSync(index, { throwIfNoEntry: false }) || (local(index) && lstatSync(index).isFile());
  if (!validIndex) throw new Error("Expected a local wiki index.");
  return { wiki, pages, index };
}

function readPages(pages: string) {
  const result = new Map<string, Page>();
  for (const name of readdirSync(pages).filter(name => /\.md$/i.test(name)).sort()) {
    const path = join(pages, name);
    const valid = local(path) && lstatSync(path).isFile();
    if (!valid) throw new Error("Expected a local page file: " + name);
    result.set(pathKey(path), readPage(path));
  }
  return result;
}

function git(project: string, ...args: string[]) {
  try {
    const result = Bun.spawnSync(["git", "-C", project, ...args], { stdout: "pipe", stderr: "pipe" });
    return result.exitCode === 0 ? result.stdout.toString().trim() : undefined;
  } catch {
    return undefined;
  }
}

function findObsolete(project: string, pairs: [string, string][]) {
  const obsolete: Obsolete[] = [];
  const warnings: string[] = [];
  if (pairs.length === 0) return { obsolete, warnings };
  const repository = git(project, "rev-parse", "--is-inside-work-tree") === "true";
  if (!repository) {
    warnings.push("The project is not a Git repository. The review skipped the obsolete check.");
    return { obsolete, warnings };
  }
  const lastCommit = new Map<string, string | undefined>();
  const commitOf = (path: string) => {
    if (!lastCommit.has(path)) lastCommit.set(path, git(project, "log", "-1", "--format=%H", "--", path) || undefined);
    return lastCommit.get(path);
  };
  const noCommit = new Set<string>();
  for (const [page, source] of pairs) {
    const since = commitOf(page);
    const sourceCommit = commitOf(source);
    for (const [path, commit] of [[page, since], [source, sourceCommit]] as const) {
      if (!commit && !noCommit.has(path)) {
        noCommit.add(path);
        warnings.push("No commit for " + path + ". The review skipped the obsolete check for it.");
      }
    }
    if (!since || !sourceCommit) continue;
    const committedAfter = Boolean(git(project, "rev-list", "-1", since + "..HEAD", "--", source));
    const uncommitted = Boolean(git(project, "status", "--porcelain", "--", source));
    if (committedAfter || uncommitted) obsolete.push({ page, source, since });
  }
  return { obsolete, warnings };
}

function activeSources(project: string) {
  const register = join(project, "aiddbrain", "sources.yaml");
  const valid = Boolean(lstatSync(register, { throwIfNoEntry: false })) && local(register) && lstatSync(register).isFile();
  if (!valid) return [];
  const data = Bun.YAML.parse(read(register)) as { sources?: Record<string, { status?: unknown } | null> } | null;
  return Object.entries(data?.sources ?? {})
    .filter(([, entry]) => entry?.status === "Active")
    .map(([path]) => path.split("\\").join("/"));
}

function readExplainers(project: string) {
  const folder = join(project, "aiddbrain", "explainers");
  const entry = lstatSync(folder, { throwIfNoEntry: false });
  const exists = Boolean(entry) && local(folder) && entry!.isDirectory();
  if (!exists) return { uses: [] as [string, string][], warnings: [] as string[] };
  const uses: [string, string][] = [];
  const warnings: string[] = [];
  for (const name of readdirSync(folder).filter(file => /\.html$/i.test(file)).sort()) {
    const path = "aiddbrain/explainers/" + name;
    const block = /<script\b[^>]*\bid\s*=\s*["']aiddbrain-explainer["'][^>]*>([\s\S]*?)<\/script\s*>/i.exec(read(join(folder, name)));
    let pages: unknown;
    try {
      pages = block ? (JSON.parse(block[1]) as { pages?: unknown }).pages : undefined;
    } catch {
      pages = undefined;
    }
    const valid = Array.isArray(pages) && pages.every(page => typeof page === "string");
    if (!valid) warnings.push("Invalid explainer metadata in " + path + ". The review skipped it.");
    else for (const page of pages as string[]) uses.push([path, page]);
  }
  return { uses, warnings };
}

function projectName(project: string, path: string) {
  return relative(project, path).split(sep).join("/");
}

type LinkScan = {
  broken: BrokenReference[];
  sources: Map<string, Set<string>>;
  linked: Map<string, Set<string>>;
  anyCited: Set<string>;
};

function scanPageLinks(project: string, wiki: string, entries: Map<string, Page>): LinkScan {
  const name = (path: string) => projectName(project, path);
  const scan: LinkScan = { broken: [], sources: new Map(), linked: new Map(), anyCited: new Set() };

  for (const page of entries.values()) {
    const cited = new Set<string>();
    const targets = new Set<string>();
    for (const target of links(page.body)) {
      const isExternal = external.test(target);
      if (isExternal) continue;
      const [file, anchor] = target.split("#", 2);
      const decodedFile = decode(file);
      const decodedAnchor = anchor === undefined ? undefined : decode(anchor);
      const undecodable = decodedFile === undefined || (anchor !== undefined && decodedAnchor === undefined);
      if (undecodable) {
        scan.broken.push({ type: "missingPage", page: name(page.path), target });
        continue;
      }
      const path = file ? resolve(dirname(page.path), decodedFile!) : page.path;
      const inProject = inside(project, path);
      if (!inProject) continue;
      const inWiki = inside(wiki, path);
      if (!inWiki) {
        const exists = Boolean(lstatSync(path, { throwIfNoEntry: false }));
        scan.anyCited.add(pathKey(name(path)));
        if (!exists) scan.broken.push({ type: "missingSource", page: name(page.path), target });
        else cited.add(name(path));
        continue;
      }
      const other = entries.get(pathKey(path));
      if (!other) {
        scan.broken.push({ type: "missingPage", page: name(page.path), target });
        continue;
      }
      const missingAnchor = decodedAnchor !== undefined && decodedAnchor !== "" && !other.anchors.has(decodedAnchor);
      if (missingAnchor) scan.broken.push({ type: "missingAnchor", page: name(page.path), target });
      const otherPage = other !== page;
      if (otherPage) targets.add(name(other.path));
    }
    for (const source of cited) {
      const citing = scan.sources.get(source) ?? new Set<string>();
      citing.add(name(page.path));
      scan.sources.set(source, citing);
    }
    scan.linked.set(name(page.path), targets);
  }
  return scan;
}

function checkIndex(project: string, index: string, entries: Map<string, Page>) {
  const name = (path: string) => projectName(project, path);
  const broken: BrokenReference[] = [];
  const indexed = new Set<string>();
  const indexText = lstatSync(index, { throwIfNoEntry: false }) ? read(index) : "";
  for (const target of links(indexText)) {
    const isExternal = external.test(target) || target.startsWith("#");
    if (isExternal) continue;
    const decoded = decode(target.split("#")[0]);
    const path = decoded === undefined ? undefined : resolve(dirname(index), decoded);
    const page = path === undefined ? undefined : entries.get(pathKey(path));
    if (page) indexed.add(name(page.path));
    else broken.push({ type: "indexWithoutPage", page: name(index), target });
  }
  for (const page of entries.values()) {
    const missingEntry = !indexed.has(name(page.path));
    if (missingEntry) broken.push({ type: "pageWithoutIndex", page: name(page.path), target: name(index) });
  }
  return broken;
}

function buildGroups({ sources, linked }: LinkScan) {
  const citedBy = (page: string) => new Set([...sources].filter(([, set]) => set.has(page)).map(([source]) => source));
  const groups: Group[] = [...sources].sort(([a], [b]) => a.localeCompare(b))
    .map(([source, set]) => ({ source, pages: [...set].sort() }));
  const pairs = new Set<string>();
  for (const [page, targets] of linked) {
    for (const target of targets) {
      const pair = [page, target].sort();
      const key = pair.join("\n");
      const shared = [...citedBy(pair[0])].some(source => citedBy(pair[1]).has(source));
      const known = pairs.has(key);
      if (shared || known) continue;
      pairs.add(key);
      groups.push({ link: pair, pages: pair });
    }
  }
  return groups;
}

function citations(sources: Map<string, Set<string>>, pages: string[]) {
  return [...sources].sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([source, set]) => pages.filter(page => set.has(page)).map(page => [page, source] as [string, string]))
    .sort(([a], [b]) => a.localeCompare(b));
}

function reviewWiki(project: string, entries: Map<string, Page>, scan: LinkScan, groups: Group[]): Report {
  const broken = [...scan.broken];
  const pageNames = [...entries.values()].map(page => projectName(project, page.path));
  const gaps = activeSources(project).filter(source => !scan.anyCited.has(pathKey(source))).sort();
  const explainers = readExplainers(project);
  const known = new Set(pageNames.map(pathKey));
  const used = explainers.uses.filter(([, page]) => known.has(pathKey(page)));
  for (const [explainer, page] of explainers.uses) {
    const missing = !known.has(pathKey(page));
    if (missing) broken.push({ type: "missingPage", page: explainer, target: page });
  }
  const checked = findObsolete(project, [...citations(scan.sources, pageNames), ...used]);
  const isExplainer = (item: Obsolete) => item.page.startsWith("aiddbrain/explainers/");
  const obsolete = checked.obsolete.filter(item => !isExplainer(item));
  const outdatedExplainers = checked.obsolete.filter(isExplainer)
    .map(item => ({ explainer: item.page, page: item.source, since: item.since }));
  const warnings = [...checked.warnings, ...explainers.warnings];
  return { pages: pageNames, brokenReferences: broken, groups, obsolete, gaps, outdatedExplainers, warnings };
}

function reviewTopic(project: string, topic: string, entries: Map<string, Page>, scan: LinkScan, groups: Group[]): Report {
  const topicPage = [...entries.values()].find(page => page.topic === topic);
  if (!topicPage) throw new Error("No wiki page has the topic " + topic + ".");
  const pageName = projectName(project, topicPage.path);
  const scopeGroups = groups.filter(group => group.pages.includes(pageName));
  const scope = new Set([pageName, ...scopeGroups.flatMap(group => group.pages)]);
  const { obsolete, warnings } = findObsolete(project, citations(scan.sources, [pageName]));
  return {
    topic,
    pages: [...scope].sort(),
    brokenReferences: scan.broken.filter(finding => scope.has(finding.page)),
    groups: scopeGroups,
    obsolete,
    warnings,
  };
}

export function review(projectPath: string, topic?: string): Report {
  const project = realpathSync(projectPath);
  const validTopic = topic === undefined || slug.test(topic);
  if (!validTopic) throw new Error("Use a topic slug, for example product-overview.");
  const { wiki, pages, index } = wikiPaths(project);
  const entries = readPages(pages);
  const scan = scanPageLinks(project, wiki, entries);
  scan.broken.push(...checkIndex(project, index, entries));
  const groups = buildGroups(scan);
  return topic === undefined ? reviewWiki(project, entries, scan, groups) : reviewTopic(project, topic, entries, scan, groups);
}

const directRun = import.meta.main;
if (directRun) {
  try {
    const args = Bun.argv.slice(2);
    const valid = args.length <= 1;
    if (!valid) throw new Error("Use review.ts [topic].");
    console.log(JSON.stringify(review(process.cwd(), args[0])));
  } catch (error) {
    console.error(JSON.stringify({ error: error instanceof Error ? error.message : String(error) }));
    process.exitCode = 1;
  }
}
