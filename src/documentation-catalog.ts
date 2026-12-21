type ReferenceDocument = {
  title: string;
  path: string;
  summary: string;
  /** The guide serves the file under its base path. Other documents link to GitHub. */
  published?: boolean;
};

type DocumentationGroup = {
  title: string;
  documents: readonly ReferenceDocument[];
};

export const documentationGroups: readonly DocumentationGroup[] = [
  {
    title: 'What the product does',
    documents: [
      {
        title: 'Brief',
        path: 'docs/product/product.brief.md',
        summary: 'Defines the purpose and scope of AIDDbrain. It describes the minimum workflow from source ingestion to an answer that a reader can verify.',
      },
      {
        title: 'Roadmap',
        path: 'ROADMAP.md',
        summary: 'Lists the milestones and their completion checks. It starts with answers from one source and continues with wiki updates, review, and explainers.',
      },
    ],
  },
  {
    title: 'Explainers',
    documents: [
      {
        title: 'Overview',
        path: 'aiddbrain/explainers/overview.html',
        summary: 'Shows the parts of AIDDbrain and how they fit together in one interactive page. Each part links to the wiki page that supports it.',
        published: true,
      },
    ],
  },
  {
    title: 'How the wiki works',
    documents: [
      {
        title: 'Blueprint',
        path: 'docs/programming/programming.blueprint.md',
        summary: 'Describes the architecture, local storage, and Agent Skills. It also states the implementation and distribution rules.',
      },
      {
        title: 'Domain',
        path: 'docs/product/domain.diagram.md',
        summary: 'Shows how sources, topics, pages, citations, the index, and explainers relate. It also lists the information that the wiki must preserve.',
      },
      {
        title: 'Glossary',
        path: 'docs/product/glossary.md',
        summary: 'Defines the terms used in the wiki and its operations. It explains when a source is Draft, Active, Closed, or Removed.',
      },
    ],
  },
  {
    title: 'How to contribute',
    documents: [
      {
        title: 'Playbook',
        path: 'docs/process/process.playbook.md',
        summary: 'Describes how contributors plan, verify, and release a change. It explains how to track changes with Requests, Specs, Features, and verification reports.',
      },
    ],
  },
];
