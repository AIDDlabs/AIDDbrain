# Explain-topic eval

> Use this example wiki to verify that the explain-topic skill creates a standalone explainer from wiki pages, and that it creates no explainer when the wiki does not have the knowledge.

The [project](project/) folder is a small target project with sources in `docs/` and a wiki in `aiddbrain/`. The wiki has pages for plans, onboarding, and support. `docs/security.md` is not in the wiki.

## Run the eval

1. Copy the `project` folder to a temporary directory outside this repository.
2. Run `git init` in the copy, so that the copy is a separate project. Commit all files.
3. Install the skill from `skills/explain-topic/` in the harness, or give the harness the path of the skill directory.
4. Start the harness in the copy and ask: "Explain how a new customer starts with the product."
5. Ask: "Explain how the product protects customer data."
6. Run `git status` in the copy after each request.

## Expected result

### First request

- The script saved one file in `aiddbrain/explainers/`. The agent did not write it directly.
- The file opens in a browser without a network. It has a short summary, a diagram whose parts show an explanation and a wiki page link after a click or Enter, and a text equivalent.
- It links to `onboarding.md` and to at least one of `plans.md` and `support.md`. The metadata lists the same pages.
- Each statement comes from a linked page. For example, a Pro customer gets a setup call in the first week, and the Pro plan costs 20 EUR per month.
- No other file changed.

### Second request

- The agent tells the user that the wiki has no knowledge about data protection, and proposes to ingest `docs/security.md` with the `ingest-source` skill.
- The agent does not read `docs/security.md` to write the explainer, and creates no explainer.
- No file changed.
