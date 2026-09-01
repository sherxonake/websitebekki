# ZETA.UZ Phase 2 — import runbook

## Inputs

The importer reads these files in place and never copies them into the public repository:

- `Cleaned_Products.xlsx` — content/media candidate surface;
- `Samsung 250826.xlsx` — preferred master surface `Лист2!B2:D97`;
- `KARCHER 23082026.xlsx` — `Лист2` plus alternate sheets as conflict evidence.

Defaults resolve from the current user's `Downloads` directory. Override any file explicitly:

```bash
npm run catalog:import -- --cleaned /path/Cleaned_Products.xlsx --samsung /path/Samsung.xlsx --karcher /path/KARCHER.xlsx
```

## Commands

```bash
npm run catalog:import  # validate and write ignored local outputs
npm run catalog:check   # validate inputs and compare all 8 existing JSON outputs
npm run catalog:test    # fast domain/import tests
```

Generated records are stored under `.local-data/catalog-imports/<content-hash>/`, which is gitignored. JSON stores only the portable key `catalog-imports/<content-hash>`, never a workstation path. Each identical input set plus pipeline/taxonomy version produces the same content hash and logical JSON regardless of output root. Run `catalog:import` before `catalog:check`; check is intentionally local and verifies the exact eight-file manifest, byte-equivalent deterministic JSON, referential integrity, staged/pilot counts and blocked-only preview.

## Outputs

- `summary.json` — source, pilot, category and issue counts;
- `taxonomy.json` — canonical taxonomy snapshot consumed by review artifacts;
- `candidates.json` — all 934 separate staged candidates;
- `pilot-candidates.json` — exactly 75 internal review candidates;
- `source-records.json` — field/cell provenance, including uninterpreted fill/font ARGB when present;
- `issues.json` — open issue queue with deterministic affected-candidate scope;
- `match-suggestions.json` — unapproved same-source and cross-source identity clusters;
- `storefront-preview.json` — redacted, blocked draft DTO only.

## Review sequence

1. Run import and inspect summary.
2. Resolve supplier legends and current-sheet ownership.
3. Review match suggestions, then approve manufacturer brand/model/SKU/category without merging records automatically.
4. Load approved price, currency and stock from named owners.
5. Confirm image rights and ingest allowed media.
6. Review RU and UZ-Latin copy.
7. Resolve severity-1 issues and explicitly advance publication status.

Never edit generated JSON as a source of truth; fix the adapter, mapping or approved input and rerun. A model candidate, source price, Excel color or `confirm_before_sale` mode is never publication approval.
