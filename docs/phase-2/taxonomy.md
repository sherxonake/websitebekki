# ZETA.UZ Phase 2 — taxonomy v1

Status: working foundation, approved for implementation on 2026-08-30. Product facts remain subject to business review.

## Departments

| Stable ID | RU | UZ-Latin | Launch scope |
|---|---|---|---|
| `dept-appliances` | Бытовая техника | Maishiy texnika | Samsung/Toshiba pilot |
| `dept-cleaning-care` | Уборка и уход | Tozalash va parvarish | Kärcher/cleaning pilot |
| `dept-sport-fitness` | Спорт и фитнес | Sport va fitnes | Category only; zero confirmed sport SKU |

## Launch categories

- Appliances: laundry, refrigeration, TV/video, kitchen appliances and climate.
- Cleaning: home vacuums, professional cleaning, pressure washers, floor care, air treatment, accessories and detergents.
- Sport: cardio, strength and free weights remain permanent navigation categories without imported products.

Stable IDs, slugs, localized labels, product types, attribute definitions and facets live in `lib/catalog-domain/taxonomy.ts`. Every import exports the same canonical snapshot as `taxonomy.json`; review artifacts must consume that snapshot rather than retyping IDs. Launch attributes cover dimensions, weight, power, capacity, load, screen diagonal, energy class, pressure and cleaning area. Attributes remain empty until their source values and units are reviewed.

## Classification rule

Preferred supplier category headers win. Kärcher section headings and category headings are retained separately, so `Профессиональная продукция` and `Аксессуары` cannot degrade to the column label `Наименование`. Where a cleaned content source has no category column, the importer applies deterministic name-based mapping and keeps the result as a draft. Category approval is separate from product publication.
