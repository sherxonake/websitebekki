# ZETA.UZ storefront staging catalog

This layer gives the Next.js storefront a deterministic, serializable catalog of
75 pilot products while business data is still being confirmed. It deliberately
contains no price, stock, delivery, warranty, media, supplier, workbook or local
path fields.

## Refreshing the tracked snapshot

The reviewed import run remains under the ignored `.local-data/` directory. To
rebuild the tracked snapshot from that exact run:

```bash
npm run storefront:export
npm run storefront:test
```

The exporter validates the existing `safeStorefrontPreviewSchema`, requires
exactly 75 records, requires every record to remain
`blocked_from_publish`, rejects unknown fields, duplicate IDs/slugs and portable
path or URL markers, sorts by ID/slug and writes stable JSON to
`data/catalog/storefront-preview.json`.

When a later catalog import is approved for staging, update the source run
constant in `scripts/catalog/export-storefront.ts`, run the two commands above
and review the tracked JSON diff. Raw workbooks and internal import outputs stay
gitignored.

## Server repository contract

Import storefront data only from `lib/storefront/repository.ts`. That module is
marked server-only and parses the tracked snapshot once. It joins department and
category names from the canonical Phase 2 taxonomy before returning plain JSON
DTOs.

- `listStorefrontProducts()` returns all 75 products in deterministic taxonomy
  order.
- `queryStorefrontProducts(input)` supports `q`, department ID/slug, category
  ID/slug, case-insensitive brand and a one-based page. Page size is always 12.
- `getStorefrontProductBySlug(slug)` returns one product or `null`.
- `getFeaturedStorefrontProducts(limit)` spreads the first selection across
  categories before filling remaining slots.
- `getRelatedStorefrontProducts(slug, limit)` prioritizes the same category,
  then nearby department/brand matches.
- `resolveStorefrontLines(lines)` resolves product IDs and integer quantities,
  combines duplicates and reports missing IDs or invalid quantity IDs without
  inventing commercial data. The staging selection API narrows quantity to
  1–20 per line.

Facet counts are contextual: search and the other active facets are applied,
while the facet currently being counted is omitted so users can switch choices.
An out-of-range page is clamped to the last page; an empty result has page 1 and
zero total pages.

## Staging limitations

The DTO exposes only identity, draft RU/UZ-Latin names, canonical taxonomy and
the blocked publication status. Staging UI can browse, search, filter, open a
product and walk through a clearly marked request demonstration that sends and
saves nothing. It must not display or imply a
confirmed price, availability, shipping promise, warranty, checkout charge or
approved product image until those fields enter the reviewed catalog contract.
