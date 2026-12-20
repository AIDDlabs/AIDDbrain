# AIDDbrain roadmap

> See which goals the team plans to meet for AIDDbrain.

Milestone 1, answer a question from one source, has verified Specs: [S0001](docs/programming/specs/S0001.ingest-source.spec.md) and [S0002](docs/programming/specs/S0002.answer-from-wiki.spec.md).
A user completes the [MVP workflow](docs/product/product.brief.md#minimum-viable-product) and verifies the answer against the original document.

## Now

### Keep the wiki current

- Capability: A scan finds new sources and changes to active sources and ingests them. The scan skips closed sources and reports missing sources. A revision repairs the citations to a moved source and retires a deleted source. See [S0001](docs/programming/specs/S0001.ingest-source.spec.md) and [S0003](docs/programming/specs/S0003.scan-sources.spec.md).
- Success measure: A scan finds a change to an active source. After ingestion, the wiki reflects the change. After a source moves or the project deletes it, no wiki page has a broken citation, and the source register keeps its record.

## Next

### Review the wiki

Evaluate a review that identifies conflicting statements and broken references and points the user to the affected pages. The first review is in [S0005](docs/programming/specs/S0005.review-wiki.spec.md). A trial on the AIDDbrain wiki evaluates it.

## Later

### Explain a topic

Investigate explainers that use wiki knowledge and that a user opens from the Explorer.
