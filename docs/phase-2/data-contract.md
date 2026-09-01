# ZETA.UZ Phase 2 — catalog data contract

## Domain boundary

The build-tool/server boundary is `lib/catalog-domain/`. It defines flat typed contracts for departments, categories, product types, brands, products, variants, translations, media, offers, inventory, import runs, source records and issues. Runtime output is validated with Zod before files are written.

## Two independent controls

- `publishStatus` controls whether a product may reach a public catalog.
- `sellMode` controls how an already approved product may be sold: direct sale, confirmation call, preorder or quote.

`confirm_before_sale` never bypasses publication checks. All Phase 2 candidates start with `publishStatus=blocked_from_publish`, even when their internal engineering sell-mode placeholder is `confirm_before_sale`.

## Identity staging

Raw title, explicit model cell, strict model candidate and approved manufacturer identity are separate fields. A strict candidate is never treated as approved SKU. Each source row remains a separate staged candidate with a source-record-derived key. Normalized model/title matches are exported as `match-suggestions.json`; cross-source and duplicate records remain separate until review. `candidates.json` is the self-contained 934-row staged universe, while `pilot-candidates.json` is the reversible 75-row review slice.

## Publication gate

A candidate is not publishable unless all of the following are true:

- identity status is approved and approved manufacturer SKU/model are present;
- approved manufacturer brand and category are present;
- supported ISO currency (`UZS` or `USD`), approved price source, positive finite minor-unit amount and valid ordered effective-from/to dates are present;
- nonnegative integer stock quantity, warehouse source and valid ISO timestamp are present;
- media rights are confirmed and a controlled object key plus SHA-256 checksum are present;
- sales, delivery, warranty and tax terms are approved;
- RU and UZ-Latin content are reviewed;
- a publication review ID is recorded;
- no open severity-1 issue whose `affectedCandidateIds` scope includes the candidate remains;
- `publishStatus` is explicitly changed to `ready` by an authorized review step.

## Provenance

Every parsed source record retains source kind, file name, SHA-256, sheet, row, cell address, source section/category, raw title, explicit model value and raw field value. Cell fill/font ARGB values are captured where Excel exposes them. Source marker legends (`x`, `✔`, `БОР`, promo/formula fields and colors) remain uninterpreted raw evidence. Source-level issues carry all affected candidate IDs; match-cluster conflicts carry every participant ID.

## Safe storefront preview

The generated `storefront-preview.json` contains only the explicit allowlist of ID, slug, manufacturer brand/model draft, department/category, draft labels and the literal `blocked_from_publish` status. Runtime validation rejects extra keys or any other status. It contains no supplier price, stock, terms, warranty, delivery, source image URL or sell mode and is built only from `pilot-candidates.json`.
