import { isUtf8 } from "node:buffer";
import { lstatSync, realpathSync, readFileSync, readdirSync, mkdirSync, writeFileSync, renameSync, unlinkSync, rmdirSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const citation = /(?<!!)\[(?:\\[^\r\n]|[^\\\]\r\n])*\]\(([^)\r\n]+)\)/g;
const nonCitation = /^(?!file:)(?:[a-z][a-z0-9+.-]+:|\/\/|#)/i;

type Decision = {
  topic: string;
  title: string;
  text: string;
};

type PageRevision = { previousBody: string; body: string; replaces?: string[]; removes?: string[] };
type Ingestion = Decision & { revision?: PageRevision };
type SourcedDecision = Ingestion & { source: string; removal: boolean };
type Removal = { source: string; status: string; citedBy: string[] };

type WikiPaths = {
  pages: string;
  index: string;
  metadata: string;
  validate: (path: string) => void;
};

function exists(path: string) {
  return lstatSync(path, { throwIfNoEntry: false });
}

function inside(base: string, path: string) {
  const part = relative(base, path);
  return part !== "" && part !== ".." && !part.startsWith(".." + sep) && !isAbsolute(part);
}

function link(from: string, to: string) {
  return relative(dirname(from), to).split(sep).map(segment =>
    encodeURIComponent(segment).replace(/[()]/g, char => char === "(" ? "%28" : "%29")
  ).join("/");
}

function label(value: string) {
  return value.replace(/[\\[\]]/g, "\\$&");
}

function read(path: string) {
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(readFileSync(path));
}

function object(value: unknown): Record<string, unknown> {
  const isMapping = value !== null && typeof value === "object" && !Array.isArray(value);
  if (!isMapping) {
    throw new Error("Expected a YAML mapping.");
  }
  return value as Record<string, unknown>;
}

function pageMetadata(content: string) {
  const match = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(content);
  const hasFrontmatter = match !== null;
  if (!hasFrontmatter) throw new Error("Missing page frontmatter.");
  const { title, topic } = object(Bun.YAML.parse(match[1]));
  const hasValidTitle = typeof title === "string" && title.trim().length > 0 && !/[\r\n]/.test(title);
  const hasValidTopic = typeof topic === "string" && slug.test(topic);
  const hasValidMetadata = hasValidTitle && hasValidTopic;
  if (!hasValidMetadata) {
    throw new Error("Invalid page title or topic.");
  }
  return { title, topic, bodyStart: match[0].length };
}

function resolveSource(sourcePath: string) {
  const root = realpathSync(process.cwd());
  const requested = resolve(root, sourcePath);
  const isProjectRelative = !isAbsolute(sourcePath) && !/^[a-z]:/i.test(sourcePath) && inside(root, requested);
  if (!isProjectRelative) {
    throw new Error("Use a source path relative to the project root.");
  }
  const source = realpathSync(requested);
  const isProjectDocument = inside(root, source) && lstatSync(source).isFile() && /\.(md|markdown|txt)$/i.test(source);
  if (!isProjectDocument) {
    throw new Error("Use a local Markdown or plain-text source in the project.");
  }
  return { root, source };
}

export function inspect(sourcePath: string) {
  const { root, source } = resolveSource(sourcePath);
  return { root, source, content: read(source) };
}

function validateSourceEncoding(source: string) {
  const hasUtf8Encoding = isUtf8(readFileSync(source));
  if (!hasUtf8Encoding) throw new Error("The source must use UTF-8 encoding.");
}

function replaceFile(path: string, content: string | Buffer) {
  const temp = join(dirname(path), ".ingest-" + crypto.randomUUID());
  try {
    writeFileSync(temp, content, { flag: "wx" });
    renameSync(temp, path);
  } finally {
    const hasTemporaryFile = Boolean(exists(temp));
    if (hasTemporaryFile) unlinkSync(temp);
  }
}

function validateDestination(root: string, data: string, path: string) {
  const isInDataDirectory = path === data || inside(data, path);
  if (!isInDataDirectory) throw new Error("Invalid destination: " + path);

  for (let part = path; part !== root; part = dirname(part)) {
    const isInProject = inside(root, part);
    if (!isInProject) throw new Error("Invalid destination: " + path);

    const isRedirected = Boolean(exists(part)) && relative(part, realpathSync(part)) !== "";
    if (isRedirected) throw new Error("Destination uses a redirected path: " + part);
  }
}

function acquireLock(data: string) {
  const lock = join(data, ".ingest-lock");
  try {
    mkdirSync(lock);
  } catch (error) {
    const isLocked = (error as NodeJS.ErrnoException).code === "EEXIST";
    if (isLocked) throw new Error("An ingestion lock exists for this project.");
    throw error;
  }
  return lock;
}

function readPages(pages: string, validate: (path: string) => void) {
  const entries = new Map<string, ReturnType<typeof pageMetadata>>();
  const hasPagesDirectory = Boolean(exists(pages));
  if (!hasPagesDirectory) return entries;

  for (const name of readdirSync(pages).filter(name => /\.md$/i.test(name))) {
    const path = join(pages, name);
    validate(path);
    const isPageFile = lstatSync(path).isFile();
    if (!isPageFile) throw new Error("Invalid page file: " + path);
    entries.set(name, pageMetadata(read(path)));
  }
  return entries;
}

function pointsToSource(target: string, page: string, source: string) {
  try {
    const decoded = decodeURIComponent(target);
    const isAbsoluteTarget = isAbsolute(decoded) || /^[a-z][a-z0-9+.-]*:/i.test(decoded);
    if (isAbsoluteTarget) return false;
    return relative(source, realpathSync(resolve(dirname(page), decoded))) === "";
  } catch {
    return false;
  }
}

function updatePage({ page, bodyStart }: { page: string; bodyStart: number }, entry: string, source: string) {
  const current = read(page);
  const lines = [...current.slice(bodyStart).matchAll(/[^\r\n]+/g)].filter(line =>
    [...line[0].matchAll(citation)].some(([, target]) => pointsToSource(target, page, source))
  );
  const hasAmbiguousEntries = lines.length > 1;
  if (hasAmbiguousEntries) throw new Error("Clarify which entry to update for this source.");

  const [existingLine] = lines;
  const hasExistingEntry = existingLine !== undefined;
  if (hasExistingEntry) {
    const start = bodyStart + existingLine.index;
    return current.slice(0, start) + entry + current.slice(start + existingLine[0].length);
  }

  const hasWindowsLineEndings = current.includes("\r\n");
  const newline = hasWindowsLineEndings ? "\r\n" : "\n";
  const endsWithNewline = current.endsWith("\n");
  const separator = endsWithNewline ? newline : newline + newline;
  return current + separator + entry + newline;
}

function citedSources(body: string, page: string) {
  const sources = new Set<string>();
  const missing: string[] = [];
  for (const [, target] of body.matchAll(citation)) {
    const isNotCitation = nonCitation.test(target);
    if (isNotCitation) continue;
    const file = target.split("#")[0];
    const path = relative(process.cwd(), resolve(dirname(page), decodeURIComponent(file)));
    const isMissing = inside(process.cwd(), resolve(path)) && !exists(path);
    if (isMissing) missing.push(path.split(sep).join("/"));
    else sources.add(resolveSource(path).source);
  }
  return { sources, missing };
}

function rejectMissing(missing: string[], replaced: string[], message: string) {
  const unreplaced = missing.filter(path => !replaced.includes(path));
  const hasUnreplaced = unreplaced.length > 0;
  if (hasUnreplaced) throw new Error(message + unreplaced.join(", "));
}

function citedPaths(body: string, page: string) {
  return [...body.matchAll(citation)]
    .map(([, target]) => target)
    .filter(target => !nonCitation.test(target))
    .map(target => relative(process.cwd(), resolve(dirname(page), decodeURIComponent(target.split("#")[0]))).split(sep).join("/"));
}

function revisePage(page: string, current: string, input: { revision: PageRevision; source: string; removal: boolean }) {
  const { bodyStart } = pageMetadata(current);
  const previousBody = current.slice(bodyStart);
  const isStale = previousBody !== input.revision.previousBody;
  if (isStale) throw new Error("The topic page has changed. Read it again before revising.");

  const body = input.revision.body.trim();
  const repaired = [...input.revision.replaces ?? [], ...input.revision.removes ?? []];
  const previous = citedSources(previousBody, page);
  rejectMissing(previous.missing, repaired, "The page cites a missing source. List its old path in replaces or removes: ");
  const { sources, missing } = citedSources(body, page);
  rejectMissing(missing, [], "The revision cites a missing source: ");
  const required = previous.sources;
  const needsSelectedSource = !input.removal;
  if (needsSelectedSource) required.add(input.source);
  const keepsSources = [...required].every(source => sources.has(source));
  if (!keepsSources) throw new Error("The revision must cite the selected source and preserve existing sources.");
  return current.slice(0, bodyStart) + "\n" + body + "\n";
}

function checkCitation(page: string, source: string) {
  const href = link(page, source);
  const doesCitationResolve = realpathSync(resolve(dirname(page), decodeURIComponent(href))) === source;
  if (!doesCitationResolve) throw new Error("The citation does not resolve to the source.");
  return href;
}

function preparePage(
  { pages, index, metadata, validate }: WikiPaths,
  entries: ReturnType<typeof readPages>,
  { topic, title, text, source, revision, removal }: SourcedDecision,
) {
  const matches = [...entries].filter(([, page]) => page.topic === topic);
  const [existingPage] = matches;
  const hasExistingPage = existingPage !== undefined;
  const name = hasExistingPage ? existingPage[0] : topic + ".md";
  const page = join(pages, name);
  const hasPageConflict = matches.length > 1 || (!hasExistingPage && Boolean(exists(page)));
  if (hasPageConflict) throw new Error("Conflicting pages for topic: " + topic);

  validate(page);
  const isSourceDestination = [page, index, metadata].some(path => relative(source, path) === "");
  if (isSourceDestination) throw new Error("The source is also an ingestion destination.");

  if (revision) {
    const current = hasExistingPage ? read(page) :
      "---\ntitle: " + JSON.stringify(title) + "\ntopic: " + topic + "\n---\n";
    const needsCitation = !removal;
    if (needsCitation) checkCitation(page, source);
    const content = revisePage(page, current, { revision, source, removal });
    entries.set(name, pageMetadata(content));
    return { page, content };
  }

  const href = checkCitation(page, source);
  const entry = "- " + text.trim() + " [" + label(source.split(sep).at(-1)!) + "](" + href + ")";
  if (hasExistingPage) {
    const bodyStart = existingPage[1].bodyStart;
    return { page, content: updatePage({ page, bodyStart }, entry, source) };
  }

  const content = "---\ntitle: " + JSON.stringify(title) + "\ntopic: " + topic + "\n---\n\n# " + title + "\n\n" + entry + "\n";
  entries.set(name, pageMetadata(content));
  return { page, content };
}

const statuses = ["Draft", "Active", "Closed", "Removed"];

function checkOldPath(sources: Record<string, unknown>, root: string, path: string) {
  const target = resolve(root, path);
  return !isAbsolute(path) && !/^[a-z]:/i.test(path) && inside(root, target) &&
    !exists(target) && Object.hasOwn(sources, path);
}

function replacedRecord(sources: Record<string, unknown>, root: string, replaces: string[]) {
  let record: Record<string, unknown> | undefined;
  for (const path of replaces) {
    const isValid = checkOldPath(sources, root, path);
    if (!isValid) throw new Error("Use the old path of a moved source in replaces: " + path);
    record ??= object(sources[path]);
    delete sources[path];
  }
  return record;
}

function setRecord(sources: Record<string, unknown>, key: string, record: Record<string, unknown>) {
  Object.defineProperty(sources, key, { value: record, enumerable: true, configurable: true, writable: true });
}

function removedRecords(sources: Record<string, unknown>, root: string, change: MetadataChange) {
  const removals: Removal[] = [];
  for (const path of change.revision?.removes ?? []) {
    const isValid = checkOldPath(sources, root, path);
    if (!isValid) throw new Error("Use the path of a deleted source in removes: " + path);
    const record = object(sources[path]);
    const citedBy = change.citedBy(path);
    const isUncited = citedBy.length === 0;
    const status = isUncited ? "Removed" : String(record.status);
    setRecord(sources, path, { ...record, status });
    removals.push({ source: path, status, citedBy });
  }
  return removals;
}

type MetadataChange = { source: string; revision?: PageRevision; removal: boolean; citedBy: (path: string) => string[] };

function prepareMetadata(metadata: string, root: string, change: MetadataChange) {
  const hasMetadata = Boolean(exists(metadata));
  const document = hasMetadata ? object(Bun.YAML.parse(read(metadata))) : { sources: {} };
  const sources = object(document.sources);
  const key = relative(root, change.source).split(sep).join("/");
  const moved = replacedRecord(sources, root, change.revision?.replaces ?? []);
  const removals = removedRecords(sources, root, change);
  const selectedRemoval = removals.find(removal => removal.source === key);
  const isRemoval = change.removal && selectedRemoval !== undefined;
  if (isRemoval) return { status: selectedRemoval.status, citedBy: selectedRemoval.citedBy, removals, content: Bun.YAML.stringify(document) };

  const hasSourceRecord = Object.hasOwn(sources, key);
  const record = hasSourceRecord ? object(sources[key]) : moved ?? { status: "Draft" };
  const hasValidStatus = statuses.includes(String(record.status));
  if (!hasValidStatus) throw new Error("Invalid source status: " + key);

  const needsActivation = record.status === "Draft" || record.status === "Removed";
  const status = needsActivation ? "Active" : String(record.status);
  setRecord(sources, key, { ...record, status });
  return { status, citedBy: undefined, removals, content: Bun.YAML.stringify(document) };
}

function publishChanges(
  changes: { path: string; next: string }[],
  { pages, validate }: Pick<WikiPaths, "pages" | "validate">,
  publish: typeof replaceFile,
) {
  const prepared = changes.map(change => {
    const hasPreviousFile = Boolean(exists(change.path));
    return { ...change, previous: hasPreviousFile ? readFileSync(change.path) : undefined };
  });
  mkdirSync(pages, { recursive: true });

  const applied: typeof prepared = [];
  try {
    for (const change of prepared) {
      validate(change.path);
      publish(change.path, change.next);
      applied.push(change);
    }
  } catch (error) {
    const failed: string[] = [];
    for (const { path, previous } of applied.reverse()) {
      try {
        validate(path);
        const hasPreviousContent = previous !== undefined;
        if (hasPreviousContent) replaceFile(path, previous);
        else unlinkSync(path);
      } catch {
        failed.push(path);
      }
    }
    const hasRecoveryFailures = failed.length > 0;
    if (hasRecoveryFailures) throw new Error(String(error) + ". Recovery failed: " + failed.join(", "));
    throw error;
  }
}

function selectSource(sourcePath: string, revision?: PageRevision) {
  const root = realpathSync(process.cwd());
  const removed = resolve(root, sourcePath);
  const key = relative(root, removed).split(sep).join("/");
  const isRemoval = (revision?.removes ?? []).includes(key) && !exists(removed);
  if (isRemoval) return { root, source: removed, removal: true };
  const { source } = resolveSource(sourcePath);
  validateSourceEncoding(source);
  return { root, source, removal: false };
}

function citingPages(entries: ReturnType<typeof readPages>, pages: string, revised: { page: string; content: string }) {
  return (path: string) => [...entries.keys()].sort().map(name => join(pages, name)).filter(file => {
    const content = file === revised.page ? revised.content : read(file);
    return citedPaths(content.slice(pageMetadata(content).bodyStart), file).includes(path);
  }).map(file => relative(process.cwd(), file).split(sep).join("/"));
}

export function ingest(sourcePath: string, decision: Ingestion, publish = replaceFile) {
  const { root, source, removal } = selectSource(sourcePath, decision.revision);
  const { topic, title, text } = decision;
  const hasValidDecision = slug.test(topic) && Boolean(title.trim()) && Boolean(text.trim()) &&
    !/[\r\n]/.test(title + text);
  if (!hasValidDecision) {
    throw new Error("Provide a topic slug, a title, and one line of decision text.");
  }

  const data = join(root, "aiddbrain");
  const validate = (path: string) => validateDestination(root, data, path);
  validate(data);
  mkdirSync(data, { recursive: true });
  const lock = acquireLock(data);

  try {
    const pages = join(data, "wiki", "pages");
    const index = join(data, "wiki", "index.md");
    const metadata = join(data, "sources.yaml");
    const wiki: WikiPaths = { pages, index, metadata, validate };
    for (const path of [pages, index, metadata]) validate(path);

    const entries = readPages(pages, validate);
    const { page, content } = preparePage(wiki, entries, { ...decision, source, removal });
    const indexContent = "# Wiki index\n\n" + [...entries.keys()].sort().map(file =>
      "- [" + label(entries.get(file)!.title) + "](" + link(index, join(pages, file)) + ")\n"
    ).join("");
    const citedBy = citingPages(entries, pages, { page, content });
    const sourceMetadata = prepareMetadata(metadata, root, { source, revision: decision.revision, removal, citedBy });
    publishChanges([
      { path: page, next: content },
      { path: index, next: indexContent },
      { path: metadata, next: sourceMetadata.content },
    ], wiki, publish);
    const { status, removals } = sourceMetadata;
    return { page, index, source, status, citedBy: sourceMetadata.citedBy, removals };
  } finally {
    rmdirSync(lock);
  }
}

async function runCommand(args: string[]) {
  const [mode, source, topic, title, decision] = args;
  const canInspect = mode === "inspect" && args.length === 2 && Boolean(source);
  if (canInspect) return inspect(source);

  const canIngest = mode === "ingest" && args.length === 5 && args.slice(1).every(Boolean);
  if (canIngest) return ingest(source, { topic, title, text: decision });

  const canRevise = mode === "revise" && args.length === 4 && args.slice(1).every(Boolean);
  if (canRevise) {
    const { previousBody, body, replaces = [], removes = [] } = object(JSON.parse(await Bun.stdin.text()));
    const hasValidBody = typeof previousBody === "string" && typeof body === "string" && Boolean(body.trim());
    const isPathList = (list: unknown): list is string[] => Array.isArray(list) && list.every(path => typeof path === "string" && Boolean(path));
    const hasValidPaths = isPathList(replaces) && isPathList(removes);
    if (!hasValidBody || !hasValidPaths) throw new Error("Provide previousBody and body as JSON strings, and replaces and removes as lists of paths.");
    return ingest(source, { topic, title, text: title, revision: { previousBody, body, replaces, removes } });
  }

  throw new Error("Use inspect <source>, ingest <source> <topic> <title> <decision>, or revise <source> <topic> <title> with JSON on stdin.");
}

const isCliEntryPoint = import.meta.main;
if (isCliEntryPoint) {
  try {
    console.log(JSON.stringify({ ok: true, ...await runCommand(Bun.argv.slice(2)) }));
  } catch (error) {
    const isError = error instanceof Error;
    console.error(JSON.stringify({ ok: false, error: isError ? error.message : String(error) }));
    process.exitCode = 1;
  }
}
