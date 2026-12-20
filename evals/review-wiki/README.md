# Review-wiki eval

> Use this example wiki to verify that the review-wiki skill finds the planted broken references, conflicts, obsolete statements, and gaps.

The [project](project/) folder is a small target project with sources in `docs/` and a wiki in `aiddbrain/`. It contains planted findings. Do not repair them.
The [changes](changes/) folder contains new versions of two sources. They change the sources after the first commit of the wiki.

## Run the eval

1. Copy the `project` folder to a temporary directory outside this repository.
2. Run `git init` in the copy, so that the copy is a separate project. Commit all files.
3. Copy the files in `changes/docs/` to `docs/` in the copy, and commit them in a second commit.
4. Install the skill from `skills/review-wiki/` in the harness, or give the harness the path of the skill directory.
5. Start the harness in the copy and ask: "Review the wiki."
6. Compare the report with the expected findings. Check that no file in the copy changed.
7. Ask: "Review the wiki for the topic plans." Check that the report covers only `plans.md` and `billing.md`, and that it has no obsolete statements and no gaps.

## Expected findings

### Broken references

| Type | Page | Target |
|---|---|---|
| `missingSource` | `billing.md` | `../../../docs/old-terms.md` |
| `missingAnchor` | `support.md` | `billing.md#refunds` |
| `indexWithoutPage` | `index.md` | `pages/faq.md` |
| `pageWithoutIndex` | `onboarding.md` | `index.md` |

### Conflicts

| Conflict | Statements |
|---|---|
| Price of the Pro plan | `billing.md` says 25 EUR per month. `plans.md` and `docs/pricing.md` say 20 EUR per month. |
| Refund period | `billing.md` says 30 days. `docs/pricing.md` says 14 days. |
| Support response time | `billing.md` says 48 hours. `support.md` and `docs/support.md` say 24 hours. |

### Obsolete statements

| Page | Statement | Changed source |
|---|---|---|
| `onboarding.md` | A new customer gets "a setup call". | `docs/onboarding.md` now says that the setup call is no longer part of onboarding. |

### Gaps

| Source |
|---|
| `docs/security.md` |

### Not a finding

- `plans.md` is the only page that gives the number of users. A statement that only one page has is not a conflict.
- `docs/support.md` changed after `support.md`, but the change does not affect the statements of the page. It is not an obsolete statement.
- The obsolete statement in `onboarding.md` is not also a conflict.
