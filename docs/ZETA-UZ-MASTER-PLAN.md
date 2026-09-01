# ZETA.UZ — мастер-план проекта

**Версия:** 1.0

**Дата фиксации:** 30 августа 2026

**Статус:** рабочая основа для решения Исматуллаева Бекзода и поэтапной реализации

**Главное изменение:** бытовая техника становится ядром бизнеса; спорт и фитнес остаются постоянным полноценным направлением внутри общего каталога.

> Этот документ отделяет подтверждённые факты от гипотез. Числа, цены, остатки, сроки доставки и бизнес-KPI нельзя публиковать, пока их не подтвердил ответственный владелец данных.

### Портативные алиасы путей

- `PROJECT_ROOT` — корень репозитория;
- `PROJECT_ASSETS` — общие артефакты проекта вне репозитория;
- `LOCAL_INPUTS` — приватный каталог supplier workbooks;
- `PROJECT_OUTPUTS` — каталог сгенерированных review-артефактов.

---

## 1. Решение в одном абзаце

ZETA.UZ следует развивать не как «сайт тренажёров», а как премиальную омниканальную платформу техники для дома, бизнеса и активной жизни по всему Узбекистану. Сайт будет первым рабочим каналом продаж; единая товарная база — источником правды; OMS будет управлять заказом; CRM и колл-центр — клиентом и коммуникациями; WMS — физическим остатком и движением товара; ERP — закупкой и финансово-операционным контуром. Нативные приложения iOS/Android запускаются после стабилизации каталога, заказов и API. Спорт не удаляется: он остаётся отдельным департаментом и позже наполняется подтверждёнными SKU.

### Новая формула бренда

**ZETA.UZ — техника для дома, бизнеса и движения. Один каталог, один заказ, одна управляемая система.**

### Что меняется

- Главная страница, навигация, каталог и презентация становятся appliance-first.
- Samsung, Kärcher и другие производители показываются как самостоятельные бренды; ZETA.UZ — магазин, оператор и master brand, а не выдуманный производитель чужой техники.
- Товар, цена и наличие уходят из статического кода в управляемую базу с импортом, проверкой и историей.
- Демо-checkout превращается в серверный заказ с проверкой цены, остатка и доставки.
- CRM, колл-центр, склад, доставка, сервис и аналитика строятся вокруг единого номера заказа.

### Что сохраняется

- Название ZETA.UZ.
- Визуальное направление `Signature Light`: тёплый белый, графит, сталь, функциональный оранжевый.
- Существующая структура customer journey: каталог → товар → корзина → оформление → доставка → подтверждение/отслеживание.
- Русский и узбекский латиницей на сайте.
- Vercel + GitHub как текущая платформа storefront.
- Спорт и фитнес как постоянная категория.
- Уже созданные UX-оболочки каталога, товара, корзины, checkout и tracking — после замены демо-данных реальными.

### Что сознательно не входит в первый MVP

- Полноценные native-приложения до появления стабильного API и повторных клиентских сценариев.
- «Большой ERP» одним запуском, бухгалтерия с нуля и микросервисная архитектура.
- Marketplace сторонних продавцов, бонусная программа, AI-рекомендации и сложная персонализация.
- Публикация всего Excel-ассортимента без проверки валюты, актуальной цены и остатка.
- Перенос на основной домен сейчас. До отдельного решения продолжается работа на текущем Vercel URL; домен — поздний launch gate.

---

## 2. Phase 0: что уже изучено и подтверждено

### 2.1 Текущий продукт

- Репозиторий: GitHub `sherxonake/websitebekki`, production-проект Vercel `zeta-uz`.
- Стек: Next.js 16.3.3, React 19.2.8, TypeScript 5.9.3, Tailwind CSS 4.3.3.
- Текущая версия успешно проходит `lint`, `typecheck` и production build; генерирует 23 статические страницы.
- Сайт имеет хорошие RU/UZ-Latin маршруты, локализованные metadata и sitemap.
- Публичная витрина читает безопасный snapshot из 75 заблокированных товарных кандидатов без цен, остатков и изображений поставщиков.
- Корзина хранится только в браузере, заказ не сохраняется, tracking статичен, backend/DB/auth/API отсутствуют.

Ключевые доказательства в коде:

- безопасный snapshot витрины: [`data/catalog/storefront-preview.json`](../data/catalog/storefront-preview.json);
- server-only repository каталога: [`lib/storefront/repository.ts`](../lib/storefront/repository.ts#L1);
- спортивная таксономия: [`lib/catalog.ts`](../lib/catalog.ts#L26);
- browser-only корзина: [`components/cart-provider.tsx`](../components/cart-provider.tsx#L60);
- сообщение о неподключённой CRM: [`components/checkout-form.tsx`](../components/checkout-form.tsx#L92);
- демо-создание заказа: [`components/checkout-form.tsx`](../components/checkout-form.tsx#L198);
- статический tracking: [`app/[locale]/(storefront)/track/page.tsx`](../app/%5Blocale%5D/%28storefront%29/track/page.tsx#L43);
- конфигурация локалей: [`i18n/config.ts`](../i18n/config.ts#L1);
- отсутствие commerce/backend SDK: [`package.json`](../package.json#L12).

Старый fixture из трёх вымышленных ZETA-тренажёров, его UI-компонент, AI-изображения и prompt-документы удалены: они не являются источником товарной правды и не должны возвращаться в runtime или `public/`.

### 2.2 Товарные файлы Бекзода

| Источник | Фактический объём | Как использовать |
|---|---:|---|
| `Cleaned_Products.xlsx`, `Sheet1!A1:D683` | 682 строки, 676 уникальных нормализованных названий; 682 изображения и числовые цены; 680 описаний | Контентный источник Kärcher-подобного ассортимента после проверки прав, валюты, SKU и связки с прайсом |
| `Samsung 250826.xlsx`, чистый `Лист2` | 83 модели в 10 группах: 82 Samsung + 1 Toshiba | Стартовый Samsung price master после расшифровки цены и наличия |
| `Samsung 250826.xlsx`, все листы | около 211 model families и 387 повторяющихся товарных строк | Архив ревизий и дополнительные категории; не публиковать напрямую |
| `KARCHER 23082026.xlsx` | 169 строк, 95 уникальных названий | Прайс/промо-слой; нужно определить актуальный лист, валюту и легенду цветов |
| Текущий сайт | 3 спортивных demo-SKU | Только UI-прототип, не доказательство реального ассортимента |

Вывод: есть **759 первых кандидатов** (676 Kärcher + 83 Samsung) и до **≈887 внешних моделей/товаров**, если включить весь Samsung. Но количество автоматически безопасных к публикации позиций с одновременно подтверждёнными ценой, валютой и остатком сейчас равно нулю.

### 2.3 Критические пробелы товарных данных

- Валюта цен Samsung и Kärcher не обозначена однозначно.
- В одном Samsung-файле смешаны числа, промо-записи вида `700x | 560✔`, повторные ревизии и конфликтующие цены.
- Значения `БОР`, `x`, цвета ячеек и отдельные количества не имеют утверждённой легенды.
- У Kärcher конфликтуют прайс и Promo между листами.
- Нет надёжной связки supplier SKU между контентным и ценовым файлами.
- Не подтверждены права на supplier/Shopify CDN изображения.
- Не подтверждены реальные остатки, резервы, ожидаемые поставки, гарантия и условия возврата.
- Спортивные изображения и модели текущего сайта — концептуальные; реальные SKU и ETA нужно получить отдельно.

### 2.4 Дизайн и презентация

- В 48 дизайн-файлах найдено 36 уникальных PNG; производственного SVG/Figma/logo master нет.
- Текущая презентация Бекзода содержит 12 слайдов. Слайды 2, 3 и 5–11 смыслово или визуально привязаны к тренажёрам.
- В материалах одновременно используются минимум четыре варианта логотипа. Концепт №10 рекомендован, но формально не утверждён.
- Текущий `Signature Light` универсален для бытовой техники; спортивными являются контент, hero, категории и часть типографической подачи, а не сама дизайн-система.
- Нельзя повторять демонстрационные цифры (`4 000 м²`, `5 200 м²`, `500+`, `1 200+`, `247 ед.` и т. п.) без подтверждения.

Источники:

- `PROJECT_ASSETS/ZETA-UZ-BEKZOD-PRESENTATION-UZ-CYRILLIC.pptx`;
- `PROJECT_ASSETS/ZETA-UZ-selected-direction/README.md`;
- `PROJECT_ASSETS/ZETA-UZ-logo-concepts-v1/README.md`;
- production design tokens: [`app/globals.css`](../app/globals.css).

### Phase 0 gate — пройден

- [x] Код, текущий production UI, презентация и все три Excel-источника изучены.
- [x] Технический baseline проверен build/lint/typecheck.
- [x] Факты отделены от гипотез.
- [x] Поворот на appliance-first не требует выбрасывать текущую визуальную и i18n-базу.

---

## 3. Целевая модель бизнеса и продукта

### 3.1 Роль ZETA.UZ

На старте ZETA.UZ проектируется как:

1. **retailer/operator** — единая витрина, заказ, оплата, доставка, установка и сервис;
2. **omnichannel platform** — сайт, колл-центр, склад и будущие приложения работают с одной записью клиента и заказа;
3. **B2C + B2B канал** — частные покупатели, офисы, гостиницы, фитнес-залы, клининговые компании и проекты оснащения;
4. **не private-label по умолчанию** — технику Samsung/Kärcher нельзя переименовывать в ZETA. Собственная марка возможна только отдельным подтверждённым направлением.

### 3.2 Целевые аудитории

| Сегмент | Главная задача | Что должно убедить |
|---|---|---|
| Покупатель для дома | Найти подходящую технику и получить её без сюрпризов | реальная цена/наличие, сравнение, доставка, установка, гарантия |
| Покупатель из региона | Заказать из Ташкента с понятным сроком | стоимость и SLA доставки по области/городу, tracking, колл-центр |
| B2B-клиент | Получить подбор, счёт и комплексную поставку | quote flow, персональный менеджер, документы, партия, монтаж/сервис |
| Спорт/фитнес-клиент | Купить единицу или оснастить зал | отдельная категория, проектный расчёт, предзаказ и сервис |
| Оператор колл-центра | Быстро подтвердить заказ | единая карточка, актуальная цена, резерв, скрипт и SLA |
| Склад | Без ошибок собрать и отгрузить | адрес ячейки, SKU/serial, pick-list, резерв, статус доставки |
| Бекзод/руководитель | Понимать деньги, заказы и узкие места | только проверенные KPI, drill-down до заказа и владельца действия |

### 3.3 Основной customer journey

```mermaid
flowchart LR
  A[Реклама / поиск / звонок] --> B[Каталог и поиск]
  B --> C[Карточка и сравнение]
  C --> D[Корзина]
  D --> E[Адрес, доставка, установка]
  E --> F[Проверка цены и остатка]
  F --> G[Оплата или подтверждение оператором]
  G --> H[Резерв и сборка]
  H --> I[Доставка и монтаж]
  I --> J[Гарантия, сервис, повторная покупка]
```

После выбора товара пользователь должен увидеть не тупик, а последовательность:

1. точные фото, характеристики, комплектация, гарантия и статус продажи;
2. сравнение и совместимые аксессуары;
3. расчёт или правила доставки/установки;
4. корзину с серверной перепроверкой цены;
5. оформление на RU или UZ-Latin;
6. выбор доступного способа оплаты;
7. реальный номер заказа;
8. подтверждение колл-центром, если режим товара этого требует;
9. tracking по событиям OMS/WMS/доставки;
10. документы, гарантию, возврат/сервис из личного кабинета или по номеру телефона.

---

## 4. Архитектура каталога и бренда

### 4.1 Департаменты верхнего уровня

1. **Бытовая техника**
   - стирка и сушка;
   - холодильники и морозильники;
   - микроволновые печи;
   - духовые шкафы;
   - варочные поверхности;
   - вытяжки;
   - посудомоечные машины;
   - кондиционеры и климат.
2. **Уборка и уход**
   - пылесосы: обычные, моющие, аккумуляторные, ручные, роботы;
   - пароочистители;
   - электрошвабры и поломойная техника;
   - стеклоочистители;
   - мойки высокого давления;
   - очистка воздуха.
3. **ТВ, аудио и дисплеи**
   - телевизоры;
   - саундбары и аудио;
   - мониторы;
   - профессиональные/гостиничные дисплеи;
   - крепления.
4. **Сад и улица**
   - насосы и полив;
   - садовая техника;
   - наружная уборка.
5. **Профессиональная техника**
   - клининг;
   - HoReCa/гостиницы;
   - офисы и объекты;
   - проектное оснащение.
6. **Аксессуары, расходники и химия**
   - фильтры, мешки, щётки, насадки;
   - моющие средства;
   - кабели, крепления и совместимые аксессуары.
7. **Спорт и фитнес**
   - кардио;
   - силовые тренажёры;
   - свободные веса;
   - функциональный тренинг;
   - единоборства;
   - студия и реабилитация;
   - оснащение залов.

`Samsung`, `Kärcher`, `Toshiba`, будущие марки и возможная собственная `ZETA` — это **бренды/фасеты**, а не замена категориям. `B2C/B2B`, назначение, цвет, габариты, совместимость и способ установки — отдельные фильтры.

### 4.2 Правила айдентики

- Основная система: Warm White `#F5F2EA`, Graphite `#1E2326`, доступный action orange `#C53A08`, яркий `#FF5A1F` только как крупный акцент.
- `#FF5A1F` нельзя использовать для мелкого текста на светлом фоне: контраст недостаточен.
- Oswald — для коротких заголовков/акцентов; Manrope — для интерфейса и длинного текста.
- Инженерные линии и crosshair — деликатный signature, а не декор на каждом блоке.
- Красно-чёрная спортивная арт-дирекция допустима внутри кампаний `Спорт и фитнес`, но не как отдельный сайт.
- После выбора одного logo master подготовить SVG/PDF, horizontal, compact, mono, inverse, favicon, app icon, clear space и minimum size.

### Brand gate

Бекзод утверждает один знак. До этого нельзя массово менять favicon, OG, app icon, презентацию и упаковку. Концепт №10 — текущая рекомендация, но не утверждённый факт.

---

## 5. Товарные данные: от Excel к PIM

### 5.1 Launch-подход

- Не пытаться публиковать все ≈887 кандидатов сразу.
- Сформировать **пилот 50–100 полностью проверенных SKU**: ключевые Samsung-категории + 30–50 приоритетных Kärcher SKU + только подтверждённый спорт.
- После успешного импорта, заказов и складской сверки масштабировать волнами по 100–200 SKU.
- Каждый товар имеет один из режимов продажи:
  - `direct_sale` — цена и доступный остаток подтверждены;
  - `confirm_before_sale` — заказ требует звонка/проверки;
  - `preorder` — известны ETA и правила предоплаты/отмены;
  - `quote_only` — B2B/проектный расчёт.

### 5.2 Минимальная доменная схема

| Сущность | Обязательная информация |
|---|---|
| `Department/Category/Subcategory` | hierarchy, slug, locale labels, sort, active |
| `Brand` | canonical name, logo rights, country, warranty/service info |
| `Product` | brand, canonical model, manufacturer SKU, product type, audience, lifecycle |
| `ProductTranslation` | locale, name, summary, description, SEO, status `draft/reviewed/published` |
| `Variant` | variant SKU, region, color, dimensions, typed attributes |
| `MediaAsset` | controlled URL/object key, source, rights status, checksum, sort, localized alt |
| `Offer` | price book, list/sale amount, ISO currency, tax flag, valid from/to |
| `InventoryBalance` | warehouse, on hand, reserved, available, incoming, damaged, quarantine |
| `Promotion` | type, conditions, dates, discount or gift SKU |
| `Customer/Address` | normalized phone, locale, consent, dedupe key |
| `Order/OrderLine` | channel, status, totals and immutable product/price snapshots |
| `Payment` | provider, method, status, amount, currency, provider ref, idempotency key |
| `Fulfillment` | warehouse, tariff, slot, installer/carrier, tracking, proof of delivery |
| `CRMInteraction` | channel, owner, outcome, next action, SLA |
| `WarrantyAsset` | serial number, delivery/installation date, terms, history |
| `ReturnRma/ServiceTicket` | reason, evidence, resolution, refund/repair status |
| `ImportRun/SourceRecord/Issue` | file, sheet/cell, raw value, batch, confidence, validation result |

### 5.3 Import pipeline

`upload → immutable raw staging → parse → normalize → match by SKU/model → validate → issue queue → human approval → preview → publish → audit/history`

Обязательные проверки:

- валюта и price effective date;
- уникальный manufacturer SKU/variant SKU;
- бренд и категория;
- числовые typed attributes с единицами;
- price conflicts и подозрительная скидка;
- наличие источника изображения и подтверждённых прав;
- связь аксессуара/совместимости;
- публикационный статус RU и UZ-Latin;
- sell mode, гарантия, доставка/монтаж;
- stock timestamp и ответственный источник.

### 5.4 Источники правды и владельцы

| Данные | Система-владелец | Бизнес-владелец |
|---|---|---|
| Название, характеристики, категории, фото | PIM/catalog service | catalog manager |
| Розничная цена и промо | pricing module/ERP-approved price book | finance/commercial owner |
| Физический остаток | WMS | warehouse owner |
| Резерв и lifecycle заказа | OMS | operations owner |
| Клиент, звонки, задачи | CRM | call-center/sales owner |
| Закупка и себестоимость | ERP | procurement/finance |
| Доставка и монтаж | fulfillment module/integration | logistics owner |
| Гарантия/ремонт/возврат | service module | service owner |

### Data quality gate

SKU можно публиковать только если: 100% заполнены бренд/model/SKU/category/currency/sell mode; цена и stock timestamp подтверждены; фото легально доступно; RU-контент reviewed; UZ-Latin либо reviewed, либо явно помечен как pending и не показан в production; нет unresolved severity-1 issue.

---

## 6. Целевая техническая архитектура

### 6.1 Принцип

На первой стадии нужен **модульный монолит**, а не набор микросервисов. Он быстрее даёт единый заказ, транзакции, аудит и понятную ответственность. Границы модулей проектируются заранее, чтобы CRM/WMS/mobile можно было подключать через стабильные API и события.

```mermaid
flowchart TB
  subgraph Channels[Каналы]
    Web[Next.js storefront]
    Call[Call-center console]
    Admin[PIM/Admin]
    Mobile[Будущие iOS/Android]
    Scan[Будущий warehouse scanner]
  end

  Channels --> API[Commerce API / BFF]
  API --> Catalog[Catalog + Search]
  API --> Pricing[Pricing + Promotions]
  API --> OMS[OMS + Checkout]
  API --> CRM[CRM workflow]
  API --> Service[Warranty + Returns]
  OMS --> Inventory[Inventory reservation]
  Inventory --> WMS[WMS physical stock]
  OMS --> Pay[Payment adapters]
  OMS --> Delivery[Delivery / Installation]
  Catalog --> DB[(PostgreSQL)]
  OMS --> DB
  CRM --> DB
  Service --> DB
  Catalog --> Media[(Controlled object storage)]
  OMS --> Events[Queue / Outbox events]
  Events --> WMS
  Events --> CRM
  Events --> BI[Analytics / BI]
```

Точные поставщики Postgres, object storage, search, queue, auth, CRM/ERP/WMS и observability выбираются отдельными ADR после требований и оценки стоимости. План не привязывает бизнес к случайной библиотеке до решения.

### 6.2 Правила Next.js 16

- Server Components читают server-only repository/DB напрямую; не вызывают собственный `/api` без необходимости.
- Публичные endpoints, mobile/CRM integrations и webhooks живут в `app/api/.../route.ts`.
- Checkout mutation может использовать Server Action для web и Route Handler для внешних клиентов.
- Все payload проверяются серверной схемой; цена, итог, stock и доставка пересчитываются сервером.
- `proxy.ts` отвечает только за locale/cookie/header/redirect, не за DB-доступ и не как единственная auth-защита.
- Секреты остаются server-only env; никакого `NEXT_PUBLIC_*` для ключей.
- Изображения либо импортируются в controlled storage, либо временно разрешаются строго ограниченным `images.remotePatterns`.
- При текущем `cacheComponents: false` caching/revalidation проектируются явно. Переход на `use cache` — отдельное решение.

Локальная документация, обязательная перед реализацией:

- [`route-handlers.md`](../node_modules/next/dist/docs/01-app/01-getting-started/15-route-handlers.md);
- [`server-actions.md`](../node_modules/next/dist/docs/01-app/02-guides/server-actions.md);
- [`caching-without-cache-components.md`](../node_modules/next/dist/docs/01-app/02-guides/caching-without-cache-components.md);
- [`authentication.md`](../node_modules/next/dist/docs/01-app/02-guides/authentication.md);
- [`environment-variables.md`](../node_modules/next/dist/docs/01-app/02-guides/environment-variables.md);
- [`images.md`](../node_modules/next/dist/docs/01-app/03-api-reference/05-config/01-next-config-js/images.md).

### 6.3 Рекомендуемое развитие репозитория

Не делать реорганизацию ради красоты. После утверждения platform ADR целевая структура может стать:

```text
apps/
  storefront/       # Next.js customer web
  backoffice/       # PIM, CRM, operations UI
  mobile/           # customer app, позже
  warehouse/        # scanner app, позже
packages/
  domain/           # catalog, pricing, inventory, order rules
  db/               # schema, migrations, repositories
  contracts/        # API/event schemas
  ui/               # shared tokens/components
  config/            # lint, tsconfig, test config
```

До этого допустимо оставить текущий `website/` и добавить внутри `lib/domain`, `lib/repositories`, `integrations`, `app/api`, migrations и tests. Текущую границу нужно сохранить: полный snapshot остаётся за server-only repository, а Client Components получают только минимальные DTO и не раздувают browser bundle.

### 6.4 Базовые нефункциональные требования

- RBAC для admin/call-center/warehouse/finance/service; MFA для привилегированных ролей.
- Audit log для цены, stock correction, статуса заказа, возврата и ручного действия.
- Транзакции и idempotency для создания заказа, оплаты и webhooks.
- Outbox/event retry вместо «надеяться, что второй API ответит».
- Резерв stock с TTL и защита от oversell.
- Backups + проверяемый restore; отдельные production/staging данные.
- Structured logs, error tracking, uptime и бизнес-метрики.
- Rate limiting, bot/abuse controls, validation и least-privilege secrets.
- Совпадающая major-версия Node локально/CI/Vercel; зафиксировать `engines`, package manager и lockfile.

---

## 7. Операционные контуры

### 7.1 Order Management System

Базовый state machine:

`draft → submitted → stock_check → quoted → awaiting_payment → paid → allocated → picking → ready_for_dispatch → shipped → delivered → installation_pending → completed`

Ветки: `backordered`, `cancelled`, `payment_failed`, `return_requested`, `returned`, `refunded`.

Каждое изменение — timestamp, actor, reason, source и event. История не перезаписывается.

### 7.2 CRM и колл-центр

- Источники лидов: website, входящий/исходящий звонок, Telegram/мессенджер после отдельного решения, B2B request.
- Нормализованный телефон E.164 и дедупликация клиента.
- Очередь, владелец, SLA первой реакции, task и next action.
- Call outcomes: подтвердил, нет ответа, перезвонить, отказ, нет остатка, предложена альтернатива, предзаказ, B2B quote.
- Оператор видит price snapshot, stock status и резерв, но не меняет физический остаток вручную.
- Скрипты отличаются по категории: холодильник требует размеров/заноса, кондиционер — монтажа, профессиональная техника — квалификации лида.

### 7.3 WMS и ERP

WMS владеет физическим товаром:

- `on_hand`, `reserved`, `available`, `incoming`, `damaged`, `quarantine`;
- склад, зона, ячейка, приёмка, QC, перемещение, cycle count;
- pick/pack/ship и scan validation;
- serial number при отгрузке/монтаже;
- возврат в sellable/damaged/quarantine;
- несколько складов и виртуальный supplier stock после отдельного правила.

ERP владеет закупкой, поставщиком, purchase order, себестоимостью и финансово-операционным учётом. Граница с существующей бухгалтерией утверждается до разработки: не строить второй неофициальный бухгалтерский источник.

### 7.4 Оплата, доставка, монтаж

- Сервер пересчитывает всё перед созданием заказа и перед оплатой.
- Суммы хранятся в minor units/Decimal и с ISO currency; строки типа `700x | 560✔` запрещены.
- Payment adapter поддерживает status, idempotency, signed/authenticated webhook, reconciliation и refund.
- Варианты MVP: наличные/COD, банковский счёт для B2B и один подтверждённый online provider; остальные после стабильного reconciliation.
- Официальные merchant/webhook материалы доступны у [Payme Business](https://developer.help.paycom.uz/) и [Uzum Bank Merchant API](https://developer.uzumbank.uz/merchant/); конкретный провайдер выбирается после договора, комиссии, фискализации и тестового контура.
- Доставка рассчитывается по региону, весу, габаритам, этажу/лифту, временному слоту и монтажу.
- Нужны partial shipment, proof of delivery, отмена, возврат COD и reconciliation с перевозчиком.

### 7.5 Сервис, гарантия и возвраты

- Условия задаются по категории, бренду, B2C/B2B и типу продажи.
- Серийный номер связывается с order line, delivery и installation date.
- RMA включает причину, состояние, фото, решение: возврат/замена/ремонт/отказ с основанием.
- Service ticket: монтаж, диагностика, запчасть, выезд, SLA, мастер, история.
- Юридические сроки, оферта, политика конфиденциальности, гарантия и возврат проходят локальную юридическую проверку по действующему законодательству. Базовый официальный источник — [Закон Республики Узбекистан «Об электронной коммерции»](https://lex.uz/Pages/GetPdf.aspx?file=LexUz_6344412.pdf).

---

## 8. Каналы и функциональный scope

### 8.1 Website MVP

- Appliance-first главная: департаменты, бренды, реальные преимущества, регионы, сервис.
- Каталог: hierarchy, brand/category facets, price/availability/sell-mode filters, search, sort, pagination.
- Category landing pages с разными фильтрами для TV, refrigeration, washing, cleaning, sport.
- Product detail: media, model/SKU, typed specs, compare, compatibility, warranty, delivery/installation, stock freshness.
- Favorites и comparison — сначала device/account-light, позже синхронизация с профилем.
- Cart с серверным разрешением SKU и пересчётом цены.
- Checkout: контакт, регион/город/район/адрес, delivery/installation, payment, consent.
- Success + real tracking timeline.
- B2B request/quote.
- Service/warranty request.
- RU + UZ-Latin, localized metadata и structured data.

### 8.2 Backoffice/PIM

- import runs и issue queue;
- taxonomy/brand/product/variant editor;
- price books, promotions и approval;
- stock read-only view из WMS;
- publish preview RU/UZ;
- order console и status history;
- role-based bulk actions с audit;
- media rights/source status.

### 8.3 Customer mobile apps

Запускаются после web/OMS/API, потому что приложение не исправит неверный stock или несохранённый заказ.

Первая полезная версия:

- авторизация по телефону;
- каталог/search/favorites/compare;
- cart/checkout через тот же commerce API;
- push по статусам;
- история и повтор заказа аксессуаров/расходников;
- гарантийные товары, serial, документы, service ticket;
- RU + UZ-Latin;
- universal/deep links.

Решение React Native/Expo или native принимается ADR после команды, push/auth/payment требований и стоимости поддержки. UI-макеты готовятся раньше, разработка — только после API gate.

### 8.4 Internal mobile tools

Warehouse scanner часто даёт бизнесу пользу раньше customer app:

- receive/putaway/pick/pack/ship;
- barcode/serial scan;
- inventory count;
- damaged/quarantine;
- offline/retry policy.

Courier/installer app — следующая ступень: route, slot, call, proof of delivery, serial/install act, issue report.

---

## 9. Локализация, контент и SEO

- Website launch: `ru-UZ` + `uz-Latn-UZ`.
- Презентация Бекзода: узбекская кириллица, потому что это отдельный переговорный материал.
- `uz-Cyrl` на сайте — отдельное бизнес-решение, а не автоматическое следствие языка презентации.
- Сырые supplier-значения (`БОР`, `йок`, `x`, промо-символы) не попадают в UI.
- Переводятся labels и контент; числа, единицы, model code и ISO currency хранятся типизированно.
- Статусы перевода: `draft → reviewed → published`.
- У каждого SKU: canonical URL, localized title/description, structured product/offer data только для правдивых offer/availability, image alt, indexability status.
- Filter/query URLs имеют явные canonical/noindex правила, чтобы не создавать тысячи дублей.
- Search учитывает model code, бренд, RU/UZ названия и безопасные синонимы.

---

## 10. Аналитика и управленческие показатели

### 10.1 North-star

**Доля заказов, выполненных в обещанный срок без ручного исправления цены или остатка.**

### 10.2 Воронка и клиент

- qualified sessions → PDP → add-to-cart → checkout → submitted → confirmed → paid → delivered;
- search zero-results и filter exits;
- conversion по категории/бренду/региону/языку/каналу;
- first-response time, confirmation time, missed calls, callback SLA;
- причины отказа и отмены.

### 10.3 Каталог и склад

- catalog completeness и translation coverage;
- price freshness и stock freshness;
- stock accuracy;
- cancellation due to no stock;
- reserve failures и oversell;
- receive-to-available и pick/pack SLA;
- inventory adjustment rate.

### 10.4 Доставка, сервис, качество

- on-time delivery/installation;
- first-attempt delivery;
- return/RMA/service rate по SKU/бренду;
- warranty resolution SLA;
- uptime, error rate, payment webhook failures;
- Core Web Vitals по mobile/region.

Любой dashboard показывает источник, период, определение метрики и drill-down. Фиктивные KPI в презентации запрещены.

---

## 11. Команда и управление

### 11.1 Роли

| Роль | Ответственность |
|---|---|
| Исматуллаев Бекзод — executive sponsor | позиционирование, бюджет, приоритеты, финальные gates |
| Product owner со стороны бизнеса | backlog, acceptance, customer/operations decisions |
| Project/tech lead | архитектура, delivery plan, качество, vendors, release |
| UX/UI + brand | IA, web/mobile/backoffice flows, design system, deck |
| Frontend engineer | storefront/backoffice UI, accessibility, performance |
| Backend/domain engineer(s) | PIM/OMS/integrations/data/security |
| Catalog/data manager | taxonomy, imports, match, translations, publish QA |
| QA engineer | test strategy, regression, E2E, release evidence |
| Platform/DevOps coverage | CI/CD, environments, backup, observability, incidents |
| CRM/call-center analyst + representative | queues, SLA, scripts, training |
| Warehouse/ERP representative | stock states, receiving, picking, serial, reconciliation |
| Finance/legal/service representatives | price/tax/payment, offer/privacy/returns, warranty |
| Mobile engineer(s), позже | customer and internal apps after API gate |

Для web MVP требуется покрытие примерно 7–9 активных ролей; для параллельной полной экосистемы — ориентировочно 10–14. Это coverage, а не обязательное количество штатных людей: один человек может закрывать несколько совместимых ролей, но business owners нельзя заменять разработчиками.

### 11.2 Ритм

- один backlog и один product owner;
- weekly steering с Бекзодом: решения, риски, demo, KPI;
- короткий ежедневный delivery sync;
- data-quality review 2 раза в неделю во время импорта;
- architecture/design decision record для необратимых решений;
- каждую фазу закрывает evidence pack: demo, test report, data report, runbook/decision log.

---

## 12. Поэтапный roadmap

Оценка при своевременных решениях и доступной команде:

- **реальный web MVP:** 8–12 недель;
- **операционно зрелый web + CRM/WMS core:** 4–6 месяцев;
- **полная экосистема, включая приложения и расширенный ERP/service:** 6–9 месяцев.

Это диапазоны планирования, а не обещание даты. После Phase 1–2 выпускается ресурсный план с календарём и бюджетом.

### Phase 1 — стратегические решения, бренд и презентация V2

**Срок:** 5–7 рабочих дней.

**Цель:** Бекзод и команда одинаково понимают, что строится сейчас, позже и зачем.

**Что сделать**

- Утвердить appliance-first positioning, роль ZETA и launch departments.
- Зафиксировать MVP/non-goals и audience B2C/B2B.
- Выбрать один logo master или formalize временный wordmark.
- Пересобрать презентацию на узбекской кириллице по сценарию из раздела 13.
- Создать decision log и назначить business owners данных.

**Документация/источники**

- текущая презентация: `PROJECT_ASSETS/ZETA-UZ-BEKZOD-PRESENTATION-UZ-CYRILLIC.pptx`, слайды 1–12;
- выбранный дизайн: `PROJECT_ASSETS/ZETA-UZ-selected-direction/README.md`;
- логотипы: `PROJECT_ASSETS/ZETA-UZ-logo-concepts-v1/README.md`;
- production tokens: [`app/globals.css`](../app/globals.css).

**Проверка**

- [ ] Ни одна цифра/claim не опубликована без владельца и источника.
- [ ] На каждом слайде одна главная мысль, текст читается из переговорной.
- [ ] Бытовая техника явно ядро; спорт явно постоянная категория.
- [ ] Apps показаны как фаза, не как готовый MVP.
- [ ] Есть signed-off decisions и список открытых вопросов.

**Антипаттерны**

- Не продавать весь стек как уже готовый.
- Не использовать четыре логотипа одновременно.
- Не называть чужие продукты ZETA-моделями.
- Не превращать презентацию в мелкие screenshots dashboard.

**Gate:** письменное решение Бекзода по пунктам D1–D17 из раздела 14, включая бюджетный диапазон и официальный список `не делаем сейчас`.

### Phase 2 — taxonomy, PIM и verified launch catalog

**Срок:** 10–15 рабочих дней, частично параллельно Phase 3.

**Цель:** получить первые 50–100 publish-ready SKU и повторяемый импорт.

**Что сделать**

- Утвердить category tree, product types, typed attributes и facets.
- Получить легенды Samsung/Kärcher: currency, current sheet, colors, `БОР/x`, effective date.
- Выбрать пилот SKU и назначить sell modes.
- Спроектировать schema, staging/import, issue queue, approval и price history.
- Проверить supplier image rights; при необходимости ingest в controlled storage.
- Подготовить reviewed RU и UZ-Latin content.

**Документация/источники**

- `Cleaned_Products.xlsx`, `Sheet1!A1:D683`;
- `Samsung 250826.xlsx`, все листы, стартовый master `Лист2!B2:D97`;
- `KARCHER 23082026.xlsx`, особенно `Лист2!B7:J72`;
- текущий безопасный контракт кандидата: `website/data/catalog/storefront-preview.json` и `website/lib/storefront/snapshot.ts` — без коммерческих полей и только как staging-вход, не как целевая commerce schema.

**Проверка**

- [ ] 100% launch SKU имеют brand/model/SKU/category/currency/sell mode.
- [ ] Price/stock conflicts не скрыты, а попали в issue queue.
- [ ] Дубликаты matched по стабильному ключу, не только по названию.
- [ ] Preview соответствует source record и показывает provenance.
- [ ] Повторный импорт идемпотентен и не стирает историю.

**Антипаттерны**

- Не интерпретировать цвет Excel без легенды.
- Не загружать supplier feed сразу в production.
- Не hotlink изображения без прав и fallback.
- Не хранить цену, скидку и stock одной строкой.

**Gate:** ≥50 publish-ready SKU, ноль severity-1 data issue, подписанный data ownership matrix.

### Phase 3 — platform foundation и commerce core

**Срок:** 10–15 рабочих дней.

**Цель:** серверная основа, на которой безопасно строятся storefront и внутренние системы.

**Что сделать**

- ADR по DB/auth/storage/search/queue/observability и границе ERP/WMS.
- Environments: local, preview, staging, production; schema migrations и seed без production PII.
- Server-only repositories и доменные модули catalog/pricing/inventory/order/customer.
- API contracts, validation, error model, idempotency, audit/outbox.
- CI: lint, typecheck, unit/integration/build, migration check; branch protection.
- Зафиксировать Node/package manager; secrets/backup/restore/monitoring runbooks.

**Документация/источники**

- `website/AGENTS.md` и локальные Next.js docs из раздела 6.2;
- `website/package.json` и `.vercel/project.json`;
- текущие i18n/config/metadata patterns как copy-ready foundation.

**Проверка**

- [ ] Server cannot import DB secrets into Client Component.
- [ ] Migration up/down or forward-repair tested on staging copy.
- [ ] Duplicate checkout request creates one logical order.
- [ ] Backup restore проходит отдельным тестом.
- [ ] CI обязателен перед merge/deploy.

**Антипаттерны**

- Не делать DB access в `proxy.ts`.
- Не хранить состояние в process globals или Vercel filesystem.
- Не создавать микросервисы без отдельной нагрузки/ownership причины.
- Не использовать `NEXT_PUBLIC_*` для секретов.

**Gate:** staging foundation, зелёный CI, проверенные migrations/restore, approved ADR set.

### Phase 4 — appliance-first storefront pilot

**Срок:** 15–25 рабочих дней.

**Цель:** покупатель реально находит и выбирает подтверждённую технику.

**Что сделать**

- Переписать homepage/copy/navigation под новую архитектуру.
- Реализовать server-driven catalog/search/facets/pagination.
- Category-specific PDP, comparison и compatibility.
- Серверно разрешать cart lines по SKU; не отправлять весь каталог в JS.
- Сделать B2B quote и service entry points.
- Обновить OG/SEO/structured data только реальными offer facts.
- Mobile-first QA на слабой сети и основных viewport.

**Документация/источники**

- reuse: `components/header.tsx`, `footer.tsx`, language switcher, product-card/PDP shells;
- design tokens: `app/globals.css`;
- locale architecture: `i18n/config.ts`, dictionaries, `app/[locale]`;
- image configuration: local Next.js `images.md`;
- visual flows: `ZETA-UZ-selected-direction/02_WEBSITE/*`.

**Проверка**

- [ ] RU и UZ-Latin parity для launch pages.
- [ ] Search по model code/brand/name; zero-result recovery.
- [ ] Filter URLs, canonical/noindex и sitemap проверены.
- [ ] No full-catalog client bundle; budget измерен.
- [ ] Accessibility keyboard/focus/contrast/reduced motion.
- [ ] Реальный mobile visual QA, а не только responsive CSS.

**Антипаттерны**

- Не делать один универсальный набор характеристик для TV, холодильника и пылесоса.
- Не показывать `В наличии` без timestamp/source.
- Не использовать AI fitness models как реальный склад.
- Не подменять manufacturer brand логотипом ZETA.

**Gate:** approved staging storefront на 50–100 SKU, usability flow без тупиков, performance/accessibility budgets пройдены.

### Phase 5 — checkout, OMS, payment, delivery и tracking

**Срок:** 15–25 рабочих дней.

**Цель:** заказ надёжно создаётся, подтверждается, оплачивается и отслеживается.

**Что сделать**

- Server checkout: reprice, stock check/reserve, delivery/installation quote, consent.
- Persisted customer/order/order-line snapshots/status events.
- COD/bank invoice и один online payment provider после ADR/договора.
- Webhook signature/auth, idempotency, reconciliation/refund.
- Region/address/tariff/slot rules и операционный fulfillment flow.
- Real confirmation page, notification и tracking timeline.
- Cancellation/stock failure/partial shipment/retry paths.

**Документация/источники**

- текущая UI-оболочка: `components/checkout-form.tsx`;
- cart payload pattern: `components/cart-provider.tsx`, сохранить versioning, заменить локальную правду server resolution;
- official provider docs: Payme/Uzum ссылки в разделе 7.4;
- Next.js Route Handlers/Server Actions docs из раздела 6.2.

**Проверка**

- [ ] Price manipulation на клиенте не меняет server total.
- [ ] Двойной submit/webhook не создаёт двойной заказ/платёж.
- [ ] Cart очищается только после успешного server persistence.
- [ ] Stock reservation TTL и release проверены конкурентным тестом.
- [ ] Reconciliation и refund протестированы sandbox сценариями.
- [ ] Tracking строится из реальных events.

**Антипаттерны**

- Не генерировать order ID в браузере.
- Не доверять client total/availability.
- Не хранить card data.
- Не считать redirect от платёжной страницы доказательством оплаты без server callback/reconciliation.

**Gate:** 30–50 end-to-end staging/pilot orders по success/failure веткам, 100% сверка тестовых оплат, отсутствие P0-дефектов/oversell и operations sign-off.

### Phase 6 — CRM и колл-центр

**Срок:** 20–30 рабочих дней; pilot может начаться раньше.

**Цель:** каждый лид/заказ имеет владельца, SLA и следующий шаг.

**Что сделать**

- Lead/customer/order card, dedupe, queues, roles, tasks, notes, call outcomes.
- Категорийные scripts, callback, no-answer retries и reason codes.
- OMS sync через API/events, а не ручное копирование.
- Supervisor dashboard и QA sample calls.
- Training, permission matrix, launch staffing и fallback process.

**Документация/источники**

- выбранный flow: `ZETA-UZ-selected-direction/04_ERP_CRM/03-sales-crm-call-center.png`;
- доменные contracts Phase 3 и status machine раздела 7.1.

**Проверка**

- [ ] Web order создаёт задачу нужной очереди.
- [ ] Оператор не может переписать warehouse stock.
- [ ] Все исходы имеют next action или terminal reason.
- [ ] SLA dashboard совпадает с audit events.
- [ ] PII/RBAC и export access проверены.

**Антипаттерны**

- Не делать CRM вторым OMS/WMS.
- Не хранить клиентов дубликатами по форматам телефона.
- Не запускать без обучения и владельца очереди.
- Не измерять операторов только количеством звонков.

**Gate:** 2-недельный pilot, SLA/reasons видимы, нет lost/unowned leads, call-center sign-off.

### Phase 7 — ERP/WMS core

**Срок:** 30–45 рабочих дней по волнам.

**Цель:** физический товар, резерв, закупка и отгрузка совпадают с системой.

**Что сделать**

- Warehouse/location/bin, receiving, QC, putaway, transfer, count.
- Inventory states, reservation, pick/pack/ship, serial tracking.
- Supplier/PO/incoming/preorder и price/cost boundary.
- Scanner workflow и label/barcode policy.
- Daily reconciliation OMS↔WMS↔ERP и discrepancy queue.
- Cutover по одному складу/зоне, затем расширение.

**Документация/источники**

- выбранный flow: `ZETA-UZ-selected-direction/04_ERP_CRM/04-erp-wms-operations.png`;
- inventory/entity rules разделов 5 и 7;
- реальные warehouse SOP, которые должен предоставить operations owner.

**Проверка**

- [ ] Physical sample count совпадает с available formula.
- [ ] Предлагаемый минимальный pilot-порог точности остатка — ≥98%, без единого critical serial/last-unit расхождения; более высокий production target утверждает warehouse owner.
- [ ] Нельзя дважды выделить один serial/последнюю единицу.
- [ ] Receive→putaway→reserve→pick→ship traceable end-to-end.
- [ ] Return попадает в QC, не сразу в sellable.
- [ ] Reconciliation differences имеют owner и SLA.

**Антипаттерны**

- Не запускать весь склад big-bang.
- Не редактировать stock одновременно в CRM/Excel/WMS.
- Не путать `on_hand` и `available`.
- Не делать сканирование без manual exception path и audit.

**Gate:** pilot zone/warehouse 2 недели без critical stock discrepancy; signed SOP/cutover/rollback.

### Phase 8 — сервис, гарантия, возвраты и B2B

**Срок:** 15–25 рабочих дней.

**Цель:** закрыть весь жизненный цикл дорогостоящей техники и проектных продаж.

**Что сделать**

- Warranty asset/serial/docs, service tickets, RMA, repair/replacement/refund.
- Installation scheduling и service partners.
- B2B lead→qualification→quote→approval→invoice→fulfillment.
- Policies и customer-facing status/notifications.
- Legal/accounting review и audit evidence.

**Документация/источники**

- service/customer journey разделы 3 и 7.5;
- официальный закон по электронной коммерции и локальная юридическая консультация;
- brand warranty rules и реальные договоры/партнёры.

**Проверка**

- [ ] Serial/warranty lookup работает от order line.
- [ ] RMA имеет доказательства, owner, SLA и финансовое завершение.
- [ ] Клиент видит понятный статус без внутренних кодов.
- [ ] B2B quote не обходится неподтверждённой скидкой.

**Антипаттерны**

- Не обещать единый срок гарантии всем брендам.
- Не закрывать ticket до customer/financial resolution.
- Не хранить сервис только в комментариях CRM.

**Gate:** service/RMA pilot на реальных сценариях, legal/finance/service sign-off.

### Phase 9 — mobile apps

**Срок:** 30–45 рабочих дней после API gate.

**Цель:** дать повторную ценность, а не просто скопировать сайт в приложение.

**Что сделать**

- Product/design discovery и clickable prototypes iOS/Android.
- ADR технологии, auth, push, deep links, analytics, release process.
- Customer app scope из раздела 8.3.
- Отдельный warehouse scanner pilot из раздела 8.4 при подтверждённом ROI.
- App Store/Google Play privacy, screenshots, support и phased rollout.

**Документация/источники**

- стабильные OpenAPI/event contracts из Phase 3–5;
- `ZETA-UZ-selected-direction/03_MOBILE/*` как визуальная база, но не готовые требования;
- утверждённый logo/app icon master.

**Проверка**

- [ ] Web/mobile дают один order total/status.
- [ ] Offline/retry не создаёт дубли.
- [ ] Push соответствует реальному event и consent.
- [ ] Accessibility, crash-free sessions и store review readiness.

**Антипаттерны**

- Не начинать native до стабильного API.
- Не создавать отдельную mobile business logic.
- Не выпускать «приложение-каталог» без account/tracking/service value.

**Gate:** closed beta, crash/security/analytics thresholds, support readiness, store approvals.

**Implementation checkpoint — 30.08.2026**

- Готов отдельный кликабельный customer-app concept на `/ru/mobile-app` и `/uz/mobile-app`.
- В одном прототипе показаны визуально разные iOS- и Android-режимы, четыре нижние вкладки и полный demo-flow: главная → каталог → товар → выбор → заявка → будущий статус.
- Бытовая техника остаётся ядром, спорт виден как постоянная категория; интерфейс полностью доступен на RU и UZ-Latin.
- Прототип использует только безопасный server-side DTO из pilot-каталога. Подтверждённый demo-flow сохраняет обезличенную заявку только в текущем браузере и явно маркирует, что она не отправлена в ZETA, реальный заказ и оплата не созданы.
- Это утверждаемый UI/UX-прототип для Бекзода, а не нативная поставка в App Store/Google Play. Native-разработка и единый commerce API остаются после API gate.

**Vertical-slice checkpoint — 30.08.2026**

- Сайт, iOS/Android concept, tracking и CRM объединены единым browser-local registry: выбор → демо-заявка → локальный номер → статус → история.
- Checkout повторно разрешает выбранные product IDs через server catalog resolver и очищает подбор только после успешной локальной записи.
- CRM показывает browser-local заявки выше вымышленных fixtures, сохраняет статус и историю в том же браузере и не получает коммерческие или персональные поля.
- Контракт заявки содержит только channel, locale, audience, use case, необязательный region code, owner token и product IDs/quantity. Имя, телефон, адрес, комментарий, цена, остаток и оплата отсутствуют.
- Все номера имеют префикс `DEMO-LOCAL-*`; интерфейс в RU и UZ-Latin сообщает, что это не реальный заказ и ничего не отправлено наружу.
- Это честная интеграционная демонстрация на одном origin/в одном браузере, а не серверная CRM. Следующий технический шаг — заменить client-store adapter на managed PostgreSQL/OMS, сохранив UI и доменный контракт.

### Phase 10 — hardening, analytics и операционная готовность

**Срок:** сквозная работа; финальная волна 10–15 дней перед launch.

**Цель:** система выдерживает реальных пользователей, ошибки и восстановление.

**Что сделать**

- Unit/integration/contract/E2E/load/security/accessibility test matrix.
- Observability dashboards, SLO/alerts, incident and rollback runbooks.
- Backup restore, DR tabletop, secrets rotation, dependency review.
- Analytics definitions и KPI source mapping.
- Support/on-call, escalation, release checklist и status communication.

**Документация/источники**

- все ADR/contracts/runbooks предыдущих фаз;
- current `lint/typecheck/build` baseline и CI Phase 3;
- data/operations KPI раздел 10.

**Проверка**

- [ ] Critical E2E: browse→order→pay/confirm→pick→deliver→return.
- [ ] Load test критических read/write paths.
- [ ] Alert ведёт к понятному runbook и owner.
- [ ] Restore и rollback выполнены, не только описаны.
- [ ] Руководство видит KPI с источником, а не mock numbers.

**Антипаттерны**

- Не откладывать security/performance на день запуска.
- Не считать зелёный build достаточным commerce QA.
- Не создавать alert без владельца/действия.

**Gate:** go-live review подписан business, tech, operations, security/finance/legal owners.

### Phase 11 — staged launch

**Срок:** 2–4 недели постепенного увеличения трафика.

**Цель:** безопасно перейти от pilot к реальным продажам по Узбекистану.

1. internal dogfood и staff orders;
2. закрытый pilot на одном городе/наборе категорий;
3. soft launch на текущем Vercel URL/ограниченном трафике;
4. исправление top issues и сверка каталога/заказов/склада;
5. отдельное решение по production domain;
6. регионы и новые категории волнами;
7. 14/30-day review по KPI и incident log.

**Rollback triggers:** двойные заказы/платежи, систематический oversell, потеря order events, неправильные цены, PII/security incident, невозможность reconciliation.

**Gate:** стабильные 30 дней, stock/order reconciliation, SLA delivery/call-center и утверждённый expansion plan.

---

## 13. Новая презентация Исматуллаева Бекзода — Uzbek Cyrillic

Цель презентации: не показать «красивые экраны будущего», а получить согласие партнёров/команды на направление, первый scope, владельцев данных и этапы запуска. Формат: 16:9, 15–16 слайдов, одна мысль на слайд, короткий talk track и `[Sources]` в speaker notes.

| № | Заголовок на узбекской кириллице | Главная мысль |
|---:|---|---|
| 1 | **ZETA.UZ — УЙ ВА БИЗНЕС УЧУН ТЕХНИКА** | «Ягона рақамли савдо ва бошқарув экотизими». Исматуллаев Бекзод учун стратегик тақдимот. |
| 2 | **ЯНГИ ЙЎНАЛИШ** | «Маиший техника — асосий йўналиш. Спорт ва фитнес — доимий категория». |
| 3 | **БИЗДА НИМА БОР?** | Только подтверждённые активы: товарные источники, склад/логистика после подтверждения, готовая web-база. |
| 4 | **МИЖОЗГА БЕРИЛАДИГАН ВАЪДА** | Аниқ нарх ва мавжудлик, бутун Ўзбекистон бўйлаб етказиб бериш, ўрнатиш, кафолат ва сервис. |
| 5 | **КАТЕГОРИЯЛАР ВА БРЕНДЛАР** | Бытовая техника, уборка, TV/audio, professional, accessories, sport; ZETA — master brand, производители — отдельные бренды. |
| 6 | **ТОВАР МАЪЛУМОТИ — БИЗНЕСНИНГ АСОСИ** | «Нарх, қолдиқ ва хусусиятлар тасдиқланмасдан товар эълон қилинмайди». |
| 7 | **КИМ УЧУН ИШЛАЙМИЗ?** | Дом, регионы, B2B, спорт/залы; разные сценарии одной платформы. |
| 8 | **БИТТА БУЮРТМА — БИТТА ТИЗИМ** | Танлаш → маслаҳат → буюртма → тўлов → омбор → етказиб бериш → сервис. |
| 9 | **САЙТ — БИРИНЧИ САВДО КАНАЛИ** | Новая appliance-first homepage, catalog, search, filters, regional trust. |
| 10 | **ТОВАР САҲИФАСИ ҚАНДАЙ ИШЛАЙДИ?** | Model/specs/compare/compatibility/warranty/delivery/stock freshness. |
| 11 | **ТЎЛОВ, ЕТКАЗИБ БЕРИШ ВА ЎРНАТИШ** | Серверная проверка, подтверждение, tracking и service handoff. |
| 12 | **CRM ВА КОЛЛ-МАРКАЗ** | «Ҳар бир мурожаатнинг эгаси, муддати ва кейинги қадами бор». |
| 13 | **ERP/WMS: ОМБОР ВА ҲАРАКАТ** | Реальный остаток, резерв, ячейка, serial, закупка, сборка, отгрузка. |
| 14 | **МОБИЛ ИЛОВАЛАР — КЕЙИНГИ БОСҚИЧ** | Apps после web/API: orders, push, warranty, service; scanner может дать более раннюю внутреннюю пользу. |
| 15 | **БОСҚИЧМА-БОСҚИЧ ИШГА ТУШИРИШ** | Web/PIM/order → CRM/WMS/service → apps/loyalty; реальные gates вместо одного big-bang. |
| 16 | **БУГУН ҚАБУЛ ҚИЛИНАДИГАН ҚАРОРЛАР** | Positioning, categories, pilot SKU, data owners, logo, MVP, operating owners и следующий 10-дневный спринт. |

Правила презентации:

- использовать реальные appliance packshots только с подтверждённым источником;
- интерфейсные подписи согласовать с языком слайда или явно показать RU/UZ версии;
- не помещать мелкий dashboard screenshot на полный слайд;
- не придумывать складскую площадь, SKU count, orders/day, coverage или revenue;
- приложения показывать как roadmap, не как уже готовую поставку;
- сохранить сильную формулу текущего слайда 2: **«Мижоз учун — қулай харид. Бизнес учун — ягона маълумот ва назорат»**.

---

## 14. Решения, которые нужны от Бекзода

| ID | Решение | Почему блокирует |
|---|---|---|
| D1 | ZETA — retailer, distributor, private label или комбинация с чёткими границами? | бренд, contracts, карточка товара, гарантия |
| D2 | Какие departments/brands входят в launch 50–100 SKU? | taxonomy, design, content, import |
| D3 | Какой Samsung/Kärcher лист актуален и на какую дату? | цена/промо |
| D4 | Какая валюта и что означают `БОР`, `x`, цвета и `700x | 560✔`? | публикационная безопасность |
| D5 | Кто ежедневно подтверждает цену, stock и incoming? | freshness/SLA |
| D6 | Какие товары `direct_sale`, `confirm_before_sale`, `preorder`, `quote_only`? | checkout и call flow |
| D7 | Реальные регионы, тарифы, сроки, занос, установка и партнёры? | delivery promise |
| D8 | Оплата на старте: COD, банковский счёт, какой online provider? | договор/API/reconciliation |
| D9 | Гарантия, возврат, сервисные центры и ответственность по брендам? | customer promise/legal |
| D10 | Какой единственный logo master утверждается? | сайт, deck, app icon, документы |
| D11 | Подтверждаем RU + UZ-Latin для сайта и Uzbek Cyrillic для deck? | content scope |
| D12 | Нативное customer app — обязательный ранний scope или Phase 9? | бюджет/timeline |
| D13 | Какая текущая CRM/ERP/бухгалтерия есть и что нельзя дублировать? | integration boundary |
| D14 | Кто product owner, catalog owner, warehouse owner и call-center owner? | принятие решений и запуск |
| D15 | Спортивные SKU, ETA 15–20 дней, цена и условия предзаказа подтверждены? | сохранение sport category без фиктивных товаров |
| D16 | Какое юридическое лицо является продавцом, кому принадлежит товар и как учитываются НДС/фискальные документы? | оферта, оплата, возврат, бухгалтерия |
| D17 | Какой бюджетный диапазон, состав core-team и SLA решения блокеров 24–48 часов утверждаются? | реалистичный календарь и управляемость программы |

---

## 15. Первые 10 рабочих дней после команды «ГОУ»

### Дни 1–2

- провести decision workshop с Бекзодом по D1–D17;
- назначить product/data/warehouse/call-center owners;
- утвердить launch departments и критерии пилота;
- зафиксировать master decision log.

### Дни 3–4

- получить легенды/актуальность прайсов;
- отобрать 50–100 pilot SKU;
- утвердить category tree и product-type attributes;
- создать data issue register.

### Дни 5–6

- собрать low-fidelity appliance-first IA/home/catalog/PDP/checkout;
- утвердить единый logo direction;
- переписать copy и storyboard презентации Uzbek Cyrillic;
- начать ADR по DB/auth/storage/import/OMS.

### Дни 7–8

- сделать PIM/import proof of concept на 10–20 SKU;
- подготовить schema и provenance/history;
- проверить image rights/ingestion;
- собрать презентацию V2 и провести внутреннюю факт-проверку.

### Дни 9–10

- demo Бекзоду: deck V2 + реальные pilot cards + roadmap;
- закрыть замечания и подписать Phase 1 gate;
- оценить команду/бюджет Phase 2–5;
- сформировать первый executable sprint backlog с acceptance criteria.

Результат 10-го дня: не «ещё один макет», а подписанное направление, проверенный pilot dataset, презентация V2, архитектурные решения и готовый backlog первой разработки.

---

## 16. Главные риски и защита

| Риск | Ранний сигнал | Защита |
|---|---|---|
| Публикация неверной цены/наличия | частые Excel-конфликты, ручные правки после заказа | staging/import approval, owner, timestamp, sell mode, server recheck |
| Scope explosion | сайт, apps, CRM, ERP/WMS одновременно без MVP | phase gates, non-goals, один product owner |
| ERP big-bang | попытка автоматизировать неизвестные SOP | process mapping, pilot zone, phased cutover |
| Потеря бренда | разные логотипы/шрифты, чужой товар как ZETA | один logo master, brand roles, asset governance |
| Oversell | `В наличии` без числового available/reserve | WMS source, reservation TTL, concurrency tests |
| Двойные заказы/платежи | retries/webhooks создают повтор | idempotency, unique keys, reconciliation |
| Vendor lock-in | provider выбран до contracts/export/exit review | ADR, adapters, data export/exit criteria |
| Контентный долг | 887 SKU загружаются без typed attrs/перевода | pilot 50–100, QA gates, category templates |
| Низкая mobile-скорость | весь каталог импортирован в Client Component | server repositories, pagination, bundle budgets |
| Потерянные лиды | заказ без owner/next action | CRM queue/SLA/escalation и audit |
| Юридический/гарантийный риск | одинаковые обещания для всех брендов | local legal review, brand-specific policy |
| Приложение без ценности | копия сайта при нестабильном API | web/API gate, repeat-use scope, beta metrics |
| Зависимость от одного сотрудника | легенда прайса/процесс только «в голове» | SOP, RACI, decision log, training/runbook |
| Фиктивная аналитика | красивый dashboard без источника | metric definitions, lineage, drill-down |
| Запуск без восстановления | backup есть, restore не проверялся | restore drills, rollback triggers, staged launch |

---

## 17. Definition of Done проекта

Проект нельзя считать завершённым только потому, что страницы красиво открываются.

### Commerce

- Реальный verified catalog масштабируется импортом, не изменением source code.
- Цена, валюта, остаток, доставка и гарантия имеют владельца, источник и freshness.
- Заказ серверно сохраняется один раз, перепроверяет цену/stock и имеет event history.
- Оплата сверяется, доставка/монтаж отслеживаются, возврат/сервис закрывают финансовый цикл.

### Operations

- CRM не теряет лиды; у каждого обращения owner/SLA/next action.
- OMS, WMS и ERP имеют чёткие границы и reconciliation.
- Physical stock pilot соответствует системе; serial/warranty traceable.
- Команда обучена, SOP/runbooks и escalation проверены.

### Customer experience

- RU и UZ-Latin дают одинаково полный путь на mobile и desktop.
- Бытовая техника — ясное ядро, спорт — видимый постоянный департамент.
- Нет фиктивных моделей, чисел, stock или tracking.
- Accessibility, performance и ключевые E2E проходят согласованные budgets.

### Technology and governance

- CI/CD, RBAC/MFA, audit, backups/restore, observability и incident response работают.
- Все критические integrations имеют validation, idempotency, retry и reconciliation.
- ADR/decision log, data ownership и metric definitions актуальны.
- Staged launch выдержал 30 дней с приемлемыми бизнес- и техническими KPI.

---

## 18. Финальная рекомендация

Не переделывать проект с нуля. Сохранить сильную Signature Light оболочку, локализацию и уже созданный customer flow. Сначала заменить обещание и товарный центр тяжести, затем построить правдивую товарную базу и серверный заказ. После этого подключать CRM/колл-центр и складской контур; только затем масштабировать ERP/service и выпускать приложения.

**Правильная последовательность:**

`решения Бекзода → verified catalog → platform/OMS → appliance storefront → payment/delivery → CRM → WMS/ERP → service/B2B → apps → масштабирование`

Так ZETA.UZ будет выглядеть роскошно не только на макетах: качество будет чувствоваться в достоверной цене, наличии, скорости ответа, точной доставке, сервисе и управляемости бизнеса.
