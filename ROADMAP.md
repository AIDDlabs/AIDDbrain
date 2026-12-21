# AIDDbrain roadmap

> See which goals the team plans to meet for AIDDbrain.

> [!NOTE]
> Horizons show confidence, not dates. In each horizon, goal 1 has the highest priority.

Milestone 1, answer a question from one source, has verified Specs: [S0001](docs/programming/specs/S0001.ingest-source.spec.md) and [S0002](docs/programming/specs/S0002.answer-from-wiki.spec.md).
A user completes the [MVP workflow](docs/product/product.brief.md#minimum-viable-product) and verifies the answer against the original document.

## Now

### 1. Keep the wiki current

![Status: in progress](https://img.shields.io/badge/status-in_progress-blue) ![Confidence: high](https://img.shields.io/badge/confidence-high-brightgreen)

- Capability: A scan finds new sources and changes to active sources and ingests them. The scan skips closed sources and reports missing sources. A revision repairs the citations to a moved source and retires a deleted source. See [S0001](docs/programming/specs/S0001.ingest-source.spec.md) and [S0003](docs/programming/specs/S0003.scan-sources.spec.md).
- Success measure: A scan finds a change to an active source. After ingestion, the wiki reflects the change. After a source moves or the project deletes it, no wiki page has a broken citation, and the source register keeps its record.

### 2. Explain a topic

![Status: in progress](https://img.shields.io/badge/status-in_progress-blue) ![Confidence: medium](https://img.shields.io/badge/confidence-medium-yellow)

- Capability: A user asks for an explainer of a subject or of the whole project. The agent creates a standalone HTML file from wiki pages, with a diagram and a link to the page behind each part. The review reports the explainer when one of its pages changes. See [S0006](docs/programming/specs/S0006.explain-topic.spec.md).
- Success measure: The project owner opens the Overview without a network, understands the parts of the project and how they fit together, and follows each link to its wiki page.

### 3. Review the wiki

![Status: in progress](https://img.shields.io/badge/status-in_progress-blue) ![Confidence: high](https://img.shields.io/badge/confidence-high-brightgreen)

- Capability: A review finds broken references, conflicting statements, obsolete statements, gaps, and outdated explainers, and points the user to the affected pages. It does not change the wiki. See [S0005](docs/programming/specs/S0005.review-wiki.spec.md).
- Success measure: A review of the AIDDbrain wiki finds each problem that a source change causes, and the user repairs it with `ingest-source`.

## Next

No goal is in this horizon yet.

## Later

### 1. Explore the wiki

![Status: idea](https://img.shields.io/badge/status-idea-lightgrey) ![Confidence: low](https://img.shields.io/badge/confidence-low-orange)

Investigate an Explorer that shows the wiki pages and the explainers, with the Overview as its home page.
