# Review-wiki eval

> Use this example wiki to verify that the review-wiki skill finds the planted broken references and conflicts.

The [project](project/) folder is a small target project with sources in `docs/` and a wiki in `aiddbrain/`. It contains planted findings. Do not repair them.

## Run the eval

1. Copy the `project` folder to a temporary directory outside this repository.
2. Run `git init` in the copy, so that the copy is a separate project.
3. Install the skill from `skills/review-wiki/` in the harness, or give the harness the path of the skill directory.
4. Start the harness in the copy and ask: "Review the wiki."
5. Compare the report with the expected findings. Check that no file in the copy changed.
6. Ask: "Review the wiki for the topic plans." Check that the report covers only `plans.md` and `billing.md`.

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

### Not a conflict

- `plans.md` is the only page that gives the number of users. A statement that only one page has is not a conflict.
- `onboarding.md` agrees with its source.
