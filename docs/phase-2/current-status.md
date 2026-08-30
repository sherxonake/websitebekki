# ZETA.UZ Phase 2 — current status

Import run: `run-21a5cc0e439159c01c17`

Content hash: `21a5cc0e439159c01c1730f2d7ea341a81525832c3c8dd790139d3a6ef42eb4e`

Pipeline: `phase2-v2.1.0`

Taxonomy: `phase2-taxonomy-v1`

## Result

| Metric | Result |
|---|---:|
| Parsed source records | 934 |
| Separate staged candidates | 934 |
| Internal pilot candidates | 75 |
| Samsung/Toshiba pilot | 30 |
| Cleaning pilot | 45 |
| Sport pilot SKU | 0 |
| Publish-ready | **0** |
| Match-suggestion clusters | 105 |
| Cross-source suggestions | 63 |
| Deterministic JSON files | 8 |

The 75 are a reversible engineering sample, not approved assortment or stock. All are `blocked_from_publish`; none has approved identity, price, stock or terms. Storefront work may use only the redacted preview contract and generic placeholders. Pilot selection contains no two candidates from the same match-suggestion cluster.

## Source records

| Source adapter | Records |
|---|---:|
| Cleaned products | 682 |
| Samsung preferred sheet | 83 |
| Kärcher preferred + alternate evidence | 169 |

## Pilot categories

The pilot spans 12 categories: home vacuums 21, kitchen 11, floor care 9, professional cleaning 6, pressure washers 5, laundry 4, refrigeration 4, TV/video 4, climate 3, cleaning accessories 3, detergents 3 and air treatment 2.

## Open issue queue

The import universe has 11,586 open issue objects: 9,000 severity-1 publication blockers and 2,586 severity-2 review items. Of these, 964 issue objects affect at least one pilot candidate: 695 severity-1 and 269 severity-2. Because source and cluster scopes may cover several products, this represents 1,095 pilot candidate/issue impacts: 797 severity-1 and 298 severity-2. The importer preserves 105 unapproved identity suggestions, including 63 cross-source clusters, 42 same-source duplicate clusters and 99 clusters with conflicting raw commercial values. Every issue and match reference resolves inside the full staged bundle.

## Business facts still required

- approved ISO currency, price/effective-date source and commercial-field legend;
- current Samsung/Kärcher source sheet and named data owner;
- warehouse balances and timestamp;
- manufacturer brand/model/category approval for cleaned content;
- image usage rights and controlled media copies;
- delivery, warranty, tax and sale terms;
- reviewed RU and UZ-Latin copy;
- confirmed sport SKU list and ETA when it arrives.

Technical Phase 2 foundation is ready for rapid storefront UI work. It does not claim production catalog readiness.
