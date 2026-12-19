import { readFileSync, realpathSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

type Markdown = { links: string[]; anchors: Set<string> };

function repositoryPath(root: string, candidate: string) {
  const path = realpathSync(candidate);
  const offset = relative(root, path);
  const outside = isAbsolute(offset) || offset === ".." || offset.startsWith(".." + sep);
  if (outside) throw new Error("Path is outside the repository.");
  return path;
}

async function readMarkdown(path: string): Promise<Markdown> {
  const links: string[] = [];
  const anchors = new Set<string>();
  const html = Bun.markdown.html(readFileSync(path, "utf8"), { headings: { ids: true } });
  await new HTMLRewriter()
    .on("a[href]", {
      element(element) {
        const href = element.getAttribute("href");
        const hasHref = href !== null;
        if (hasHref) links.push(href);
      },
    })
    .on("[id], a[name]", {
      element(element) {
        const anchor = element.getAttribute("id") ?? element.getAttribute("name");
        const hasAnchor = anchor !== null && anchor !== "";
        if (hasAnchor) anchors.add(anchor);
      },
    })
    .transform(new Response(html)).text();
  return { links, anchors };
}

async function verifyLink(root: string, document: string, href: string) {
  const external = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href);
  if (external) return;

  const url = new URL(href, pathToFileURL(document));
  const target = repositoryPath(root, fileURLToPath(url));
  const markdownAnchor = url.hash !== "" && /\.m(?:d|arkdown)$/i.test(target);
  if (markdownAnchor) {
    const { anchors } = await readMarkdown(target);
    const anchorMissing = !anchors.has(decodeURIComponent(url.hash.slice(1)));
    if (anchorMissing) throw new Error("Markdown anchor does not exist.");
  }
}

const root = realpathSync(process.cwd());
const documents = ["AGENTS.md", "CHANGELOG.md", "ISSUELOG.md", "README.md", "ROADMAP.md", "aiddbrain/wiki/index.md"];
for (const pattern of ["docs/**/*.md", "aiddbrain/wiki/pages/**/*.md"]) {
  for (const page of new Bun.Glob(pattern).scanSync({ cwd: root })) {
    documents.push(page);
  }
}

const errors: string[] = [];
for (const name of documents.sort()) {
  const document = repositoryPath(root, resolve(root, name));
  const { links } = await readMarkdown(document);
  for (const href of links) {
    try {
      await verifyLink(root, document, href);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      errors.push(`${name} → ${href}: ${message}`);
    }
  }
}

const failed = errors.length > 0;
if (failed) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Verified internal links in ${documents.length} Markdown files.`);
}
