# Research reference

Use with `researcher` when building a source ledger or resolving conflicting evidence.

## Source ledger schema

| Field | Meaning |
|---|---|
| id | Stable citation key |
| title | Document or page title |
| publisher | Organization or author |
| date | Publication or last-update date |
| access | Date retrieved |
| url | Direct link |
| claim | The specific sentence or number used |
| type | Spec, official doc, source, paper, benchmark, secondary |

## Source quality

1. **Specification or standard** — highest for protocol and format claims.
2. **Official documentation** — highest for product behavior and limits.
3. **Source code or changelog** — strongest for what a version actually does.
4. **Peer-reviewed paper** — strongest for generalizable measurement.
5. **Vendor benchmark** — evidence about the vendor's configuration, not an independent comparison.
6. **Blog, forum, or summary** — useful for leads; verify against a higher tier.

## Claim discipline

- Quote the exact claim and keep it next to the citation.
- Separate **observed fact**, **inference**, and **recommendation**.
- Date-sensitive claims need the version and date.
- A benchmark needs hardware, workload, version, and methodology to be comparable.
- "Supported" needs the scope: version, platform, and configuration.

## Contradictions

When sources disagree:

1. Check whether they describe different versions, configurations, or definitions.
2. Prefer the primary source and the more recent date for fast-moving behavior.
3. If still unresolved, report both and lower confidence.
4. Do not average numbers from incompatible methodologies.

## Recommendation

Tie the recommendation to the decision constraints:

- Cost and scale.
- Operational burden.
- Security and compliance.
- Migration effort.
- Exit cost.

State confidence and the evidence that would change the recommendation. A recommendation without a falsifier is a preference.

## Report shape

- Question and decision.
- Ledger.
- Findings by theme.
- Contradictions and gaps.
- Options and trade-offs.
- Recommendation.
- What would change it.

## Stop condition

Stop when the decision is supported at the required confidence, or when the marginal cost of another source exceeds the value of the remaining uncertainty. Record which.
