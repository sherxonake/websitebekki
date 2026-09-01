# ZETA.UZ — Phase 1 decision log

**Версия:** 1.2
**Назначение:** фиксация рабочего направления D1–D17 и ограниченного технического gate для старта Phase 2 без преждевременного закрытия полного business/production gate Phase 1.
**Статус документа:** рекомендуемые варианты D1–D17 **утверждены заказчиком как рабочая основа Phase 2**; обязательные бизнес-, юридические, финансовые и операционные подтверждения, фактический бюджет и поимённая operating team остаются открытыми.

## 1. Рекомендуемая рамка Phase 1

ZETA.UZ проектируется как appliance-first омниканальная платформа: бытовая техника — основной коммерческий департамент; спорт и фитнес — постоянный самостоятельный департамент. Целевой рабочий диапазон первой волны — 50–100 SKU, но точный объём и подписанный launch-список ещё не выбраны. Публиковаться могут только SKU, для которых подтверждены модель, категория, валюта, актуальная цена, режим продажи, источник остатка, гарантия и права на изображения.

Товарные файлы дают 759 первых кандидатов: 676 нормализованных Kärcher-позиций из `Cleaned_Products.xlsx` и 83 строки Samsung/Toshiba из стартового листа `Лист2`. Если включать все найденные в Samsung-книге model-family codes, верхняя граница кандидатов составляет приблизительно 887. Это кандидаты для проверки, а не доказанный складской остаток. Автоматически publish-ready позиций до подтверждения цены, валюты и stock — 0.

### 1.1. Снимок утверждения рабочей основы

- **Evidence ID:** `CHAT-APPROVAL-2026-08-30-D1-D17`.
- **Дата:** 2026-08-30.
- **Канал:** рабочий чат проекта.
- **Утвердивший:** заказчик проекта; персональная подпись конкретного business owner этим сообщением не заменяется.
- **Сообщение:** «Утверждаем рекомендуемые варианты D1–D17 как рабочую основу. Неподтверждённые цены, остатки и условия не публикуем. Гоу Phase 2.»
- **Объём решения:** рекомендуемые варианты D1–D17 приняты как направление проектирования и разрешение начать Phase 2.
- **Не входит в решение:** финальное юридическое, vendor-, finance- или owner-утверждение фактов, договоров и production launch.
- **Инвариант публикации:** неподтверждённые цена и валюта, остаток, условия и тарифы доставки/установки, гарантия/возврат, продавец и налоговый/фискальный контур, права на изображения, договор с платёжным провайдером и иные операционные или юридические факты **не публикуются и не используются для `direct_sale`**.
- **Разделение статусов:** `publishStatus` управляет правом карточки и её фактов появляться во внешнем канале, а `sellMode` управляет сценарием продажи уже допустимого к публикации offer. Значение `quote_only`, `preorder` или `confirm_before_sale` само по себе не переводит непроверенный SKU в publishable; при отсутствии обязательного evidence применяется fail-closed `publishStatus=blocked` независимо от `sellMode`.

## 2. MVP

Phase 2–5 должны дать web MVP со следующим минимальным контуром:

- RU и UZ-Latin storefront с appliance-first главной страницей;
- проверенный каталог 50–100 SKU: поиск, категории, фильтры, PDP, сравнение и совместимость там, где это подтверждено;
- серверная корзина и checkout с повторной проверкой цены и остатка;
- сохранённый заказ, реальные статусы и уникальный серверный номер;
- COD и/или банковский счёт; один online-провайдер только после D8 и договора;
- правила доставки/установки только для подтверждённых регионов и сценариев;
- операторское подтверждение для `confirm_before_sale`;
- backoffice/PIM: импорт, provenance, issue queue, approval и history;
- базовые RBAC, audit, мониторинг, backup/restore и обязательный CI.

## 3. Не делаем сейчас

- Не публикуем все ≈887 кандидатов одной загрузкой.
- Не обещаем остаток, срок доставки, гарантию или скидку без владельца и timestamp.
- Не переименовываем Samsung, Kärcher, Toshiba и другие производительские товары в модели ZETA.
- Не запускаем native iOS/Android до стабильных commerce API и реальных повторных сценариев.
- Не строим расширенный ERP, финансы, бухгалтерию и WMS big-bang до границ D13.
- Не делаем marketplace, loyalty, AI-рекомендации, сложную персонализацию и multi-vendor settlement в MVP.
- Не храним банковские карты и не доверяем сумме, цене или наличию из браузера.
- Не используем неподтверждённые демонстрационные цифры из старых макетов как KPI или бизнес-факт.

## 4. Решения D1–D17

### D1 — Роль ZETA в продаже

- **Recommended default:** ZETA — retailer/operator и мастер-бренд канала; производители сохраняют собственные бренды. Distributor/private label добавляются только по отдельному договору и SKU-маркировке.
- **Варианты:** retailer/operator; официальный distributor; private label; комбинация с документированными границами.
- **Владелец:** Исматуллаев Бекзод + юридический/коммерческий владелец.
- **Evidence/source:** master plan §§3.1, 4.1; supplier-книги Samsung/Kärcher; текущая презентация, слайд 11.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** ZETA — retailer/operator и мастер-бренд канала; производители сохраняют собственные бренды. Distributor/private label добавляются только по отдельному договору и SKU-маркировке.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** письменная формулировка роли ZETA и матрица «бренд → продавец → гарантия → договор» минимум для launch-брендов.

### D2 — Launch-департаменты и 50–100 SKU

- **Recommended default:** основная волна — бытовая техника, уборка и уход; спорт остаётся видимым департаментом, но публикуется только с подтверждёнными SKU. TV/audio и professional включаются точечно по качеству данных.
- **Варианты:** узкий 50-SKU pilot; сбалансированный 75-SKU pilot; расширенный 100-SKU pilot.
- **Владелец:** Бекзод + product owner + catalog owner.
- **Evidence/source:** master plan §§4.1, 5.1; `Cleaned_Products.xlsx`; `Samsung 250826.xlsx`; `KARCHER 23082026.xlsx`.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** основная волна — бытовая техника, уборка и уход; спорт остаётся видимым департаментом, но публикуется только с подтверждёнными SKU. TV/audio и professional включаются точечно по качеству данных.
- **Открытое подрешение:** точный размер пилота (50, 75 или 100) и подписанный список launch SKU/брендов не утверждены. Для проверки schema/import в Phase 2 допустима обратимая внутренняя выборка из 75 кандидатов; это implementation assumption, а не утверждённое количество публикации или ассортимент.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** подписанный список manufacturer SKU с department/category/sell mode и ответственным за каждую строку.

### D3 — Актуальные Samsung/Kärcher листы и дата

- **Recommended default:** считать все листы staging-источниками; ни один не становится master до письменного указания владельца прайса с effective date.
- **Варианты:** `Лист2` как текущий master; Promo как текущий master; отдельный новый согласованный export.
- **Владелец:** commercial/pricing owner со стороны Бекзода.
- **Evidence/source:** конфликтующие ревизии и значения в `Samsung 250826.xlsx` и `KARCHER 23082026.xlsx`.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** считать все листы staging-источниками; ни один не становится master до письменного указания владельца прайса с effective date.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** по каждой книге указаны sheet, диапазон, effective date, версия файла и имя утвердившего.

### D4 — Валюта и легенда исходных файлов

- **Recommended default:** не интерпретировать значения автоматически; получить письменную легенду для currency, `БОР`, `x`, цветов и записей вида `700x | 560✔`.
- **Варианты:** UZS price book; USD price book с правилом курса; смешанная валюта на уровне Offer.
- **Владелец:** pricing owner + finance owner.
- **Evidence/source:** master plan §2.3; исходные Excel-книги.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** не интерпретировать значения автоматически; получить письменную легенду для currency, `БОР`, `x`, цветов и записей вида `700x | 560✔`.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** утверждённый data dictionary с примерами для каждого маркера и формулой отображаемой цены.

### D5 — Ежедневный владелец цены и остатка

- **Recommended default:** pricing owner утверждает price book; warehouse owner — физический stock; OMS рассчитывает reservation/available; catalog owner контролирует публикацию.
- **Варианты:** ручное ежедневное подтверждение; системный feed; гибрид с exception queue.
- **Владелец:** Бекзод назначает pricing, warehouse и catalog owners.
- **Evidence/source:** master plan §§5.4, 7.1, 7.3.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** pricing owner утверждает price book; warehouse owner — физический stock; OMS рассчитывает reservation/available; catalog owner контролирует публикацию.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** имена, backup-владельцы, частота обновления, escalation SLA и источник timestamp записаны в operating matrix.

### D6 — Режимы продажи

- **Recommended default:** `direct_sale` только при подтверждённых цене и available stock; остальные товары распределяются в `confirm_before_sale`, `preorder` или `quote_only`.
- **Варианты:** только confirm-before-sale на pilot; смешанный режим; direct-sale для ограниченного fast-moving списка.
- **Владелец:** commercial owner + operations owner.
- **Evidence/source:** master plan §5.1.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** `direct_sale` только при подтверждённых цене и available stock; остальные товары распределяются в `confirm_before_sale`, `preorder` или `quote_only`.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** каждый pilot SKU имеет ровно один sell mode и правила отмены/предоплаты/подтверждения.

### D7 — География и доставка/установка

- **Recommended default:** показывать «по Узбекистану» как направление обслуживания, но конкретный срок/тариф — только после таблицы регионов, партнёров и услуг; неподтверждённые адреса переводить в операторский расчёт.
- **Варианты:** Ташкент-first; ограниченный список областей; вся республика с тарифными зонами.
- **Владелец:** logistics owner + service/installation owner.
- **Evidence/source:** master plan §§3.3, 7.4; заявленное бизнес-направление заказчика.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** показывать «по Узбекистану» как направление обслуживания, но конкретный срок/тариф — только после таблицы регионов, партнёров и услуг; неподтверждённые адреса переводить в операторский расчёт.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** таблица region/city/tariff/ETA/занос/установка/carrier с датой действия и exception path.

### D8 — Способы оплаты

- **Recommended default:** MVP начинает с COD и/или банковского счёта; подключается один online provider после договора, security review, webhook/idempotency и reconciliation тестов.
- **Варианты:** Payme; Uzum Bank; Click после discovery; другой contracted provider.
- **Владелец:** finance owner + legal owner + tech lead.
- **Evidence/source:** официальная документация Payme Business и Uzum Bank Merchant; master plan §7.4.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** MVP начинает с COD и/или банковского счёта; подключается один online provider после договора, security review, webhook/idempotency и reconciliation тестов.
- **Открытое подрешение:** конкретный стартовый метод (COD, банковский счёт или их комбинация), online provider и момент его включения не выбраны; до подтверждения UI и checkout не должны заявлять конкретный доступный способ оплаты.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** выбран провайдер, подписан договор, определены комиссии/фискализация/refund/reconciliation и назначен financial owner.

### D9 — Гарантия, возврат и сервис

- **Recommended default:** условия хранятся по бренду/товару; единый срок для всех брендов не обещается. Service ticket и warranty asset связаны с order line/serial.
- **Варианты:** собственный сервис; авторизованные центры брендов; гибрид.
- **Владелец:** service owner + legal owner.
- **Evidence/source:** master plan §§7.5, 8.3; договоры и правила производителей — ожидаются.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** условия хранятся по бренду/товару; единый срок для всех брендов не обещается. Service ticket и warranty asset связаны с order line/serial.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** для launch-брендов есть подписанная policy: срок, исключения, сервисный маршрут, возврат/refund owner.

### D10 — Единственный logo master

- **Recommended default:** до formal approval использовать текущий чистый wordmark ZETA.UZ из презентации как временный знак; концепт №10 остаётся рекомендацией, не утверждённым фактом.
- **Варианты:** концепт №10; концепт №1; концепт №7; новый доработанный master.
- **Владелец:** Бекзод.
- **Evidence/source:** `ZETA-UZ-logo-concepts-v1/README.md`; текущая презентация, слайды 1 и 11.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** до formal approval использовать текущий чистый wordmark ZETA.UZ из презентации как временный знак; концепт №10 остаётся рекомендацией, не утверждённым фактом.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** один подписанный знак и production-набор SVG/PDF/mono/inverse/favicon/app icon с clear-space правилами.

### D11 — Языки

- **Recommended default:** сайт и приложения — RU + UZ-Latin с равным функциональным scope; презентация для команды Бекзода — Uzbek Cyrillic.
- **Варианты:** RU-first с ограниченным UZ до review; полная parity к pilot; добавить английский позже.
- **Владелец:** product owner + content owner.
- **Evidence/source:** текущая i18n-архитектура `website/i18n/*`, `website/app/[locale]`; master plan §9.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** сайт и приложения — RU + UZ-Latin с равным функциональным scope; презентация для команды Бекзода — Uzbek Cyrillic.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** утверждены locale policy, редакторы, glossary и gate, запрещающий machine-only production copy.

### D12 — Срок customer apps

- **Recommended default:** native customer apps — Phase 9 после стабильных web/API/OMS; до этого mobile web. Internal scanner можно пилотировать раньше, если WMS подтверждает ROI.
- **Варианты:** Phase 9; параллельный prototype без production; ранний native MVP с увеличением бюджета/риска.
- **Владелец:** Бекзод + product owner + tech lead.
- **Evidence/source:** master plan §§8.3–8.4, Phase 9.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** native customer apps — Phase 9 после стабильных web/API/OMS; до этого mobile web. Internal scanner можно пилотировать раньше, если WMS подтверждает ROI.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** roadmap отмечает apps как phase, содержит входной API gate, отдельный бюджет и measurable value.

### D13 — Границы CRM/ERP/бухгалтерии

- **Recommended default:** сначала inventory существующих систем и процессов; ZETA не дублирует бухгалтерский ledger. Commerce core владеет заказом, CRM — взаимодействиями, WMS — физическим stock, ERP/бухгалтерия — закупкой/финансами по утверждённой границе.
- **Варианты:** интеграция с существующим стеком; замена отдельных модулей; зелёное поле при доказанном отсутствии систем.
- **Владелец:** finance/operations owner + tech lead.
- **Evidence/source:** master plan §§5.4, 6.1, 7.2–7.3.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** сначала inventory существующих систем и процессов; ZETA не дублирует бухгалтерский ledger. Commerce core владеет заказом, CRM — взаимодействиями, WMS — физическим stock, ERP/бухгалтерия — закупкой/финансами по утверждённой границе.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** current-state system map, system-of-record matrix, API/file boundaries и список «не заменяем».

### D14 — Владельцы программы

- **Recommended default:** Бекзод — executive sponsor и временный владелец рабочих решений для старта Phase 2; отдельно назначаются полномочный day-to-day product owner/delegate, production signatory, catalog, pricing, warehouse, call-center, logistics, service и finance/legal owners. Tech lead отвечает за architecture/delivery, но не утверждает бизнес-факты.
- **Варианты:** Бекзод как product owner; назначенный полномочный delegate; steering group с одним final decider.
- **Владелец:** Бекзод.
- **Evidence/source:** master plan §11.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** Бекзод — executive sponsor и временный владелец рабочих решений для старта Phase 2; функциональные владельцы и day-to-day управление назначаются отдельно, а tech lead не подменяет подпись business owner.
- **Открытое подрешение:** не назначены по имени day-to-day product owner/delegate, production signatory, функциональные owners и их заместители; это блокирует утверждение бизнес-фактов и production launch, но не ограниченную техническую работу Phase 2.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** RACI с именами, заместителями, зонами подписи и cadence.

### D15 — Спортивные SKU и ETA

- **Recommended default:** спорт остаётся постоянным департаментом; безопасное текущее состояние — только category landing без отдельных товарных обещаний. `quote_only` или `preorder` разрешаются для конкретного offer лишь после письменного подтверждения SKU, цены, валюты, ETA и соответствующих условий; фиктивное «в наличии» запрещено.
- **Варианты:** подтверждённый preorder; quote-only; временно только category landing.
- **Владелец:** sport commercial owner + warehouse/procurement owner.
- **Evidence/source:** текущий сайт содержит 3 demo-SKU; ранее сообщённый ETA 15–20 дней не подтверждён документом.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** спорт остаётся постоянным департаментом, а до подтверждения товарных фактов внешне показывается только category landing; sell mode не обходит `publishStatus=blocked`.
- **Открытое подрешение:** launch SKU, цена/валюта, фактический ETA, image rights и условия `quote_only`/`preorder` не подтверждены.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** supplier/manufacturer SKU, цена/валюта, ETA date, preorder terms, images rights и owner подтверждены письменно.

### D16 — Продавец и учёт

- **Recommended default:** до production checkout фиксируется одно юридическое лицо-продавец для каждого offer; оферта, НДС/фискальные документы, возврат и платежи сверяются с локальным юристом/бухгалтером.
- **Варианты:** одно юридическое лицо; несколько продавцов с явным seller-of-record; B2B/B2C раздельно.
- **Владелец:** Бекзод + legal/finance owner.
- **Evidence/source:** закон Республики Узбекистан «Об электронной коммерции»; реальные договоры/регистрация — ожидаются.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** до production checkout фиксируется одно юридическое лицо-продавец для каждого offer; оферта, НДС/фискальные документы, возврат и платежи сверяются с локальным юристом/бухгалтером.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** seller-of-record, реквизиты, tax/fiscal flow, оферта/privacy/returns review и подпись legal/finance.

### D17 — Бюджет, команда и SLA решений

- **Recommended default:** утвердить бюджетный диапазон Phase 2–5, покрытие минимум ролей product/design/frontend/backend/data-content/QA/DevOps/operations analysis и SLA 24–48 часов для blocking decisions.
- **Варианты:** lean pilot team с меньшим scope; balanced core-team; расширенная параллельная команда.
- **Владелец:** Бекзод + project/program owner.
- **Evidence/source:** master plan §§11–12.
- **Статус:** `Утверждено как рабочая основа`.
- **Выбранный вариант:** утверждён рекомендуемый процесс: до contracting и ресурсного календаря выбрать бюджетный диапазон Phase 2–5, вариант команды, role coverage и SLA блокирующих решений. Конкретный бюджет или состав команды этим решением не утверждён.
- **Открытое подрешение:** фактический диапазон бюджета, вариант команды (lean/balanced/expanded), поимённый состав, доступность и конкретный SLA не выбраны; это блокирует contracting, обязательства по календарю и production resourcing, но не ограниченную техническую работу Phase 2.
- **ФИО/роль утвердившего:** Заказчик проекта — подтверждено в рабочем чате.
- **Дата:** 2026-08-30.
- **Подпись/ссылка на протокол:** Evidence ID `CHAT-APPROVAL-2026-08-30-D1-D17` (§1.1).
- **Критерий закрытия:** подписаны диапазон бюджета, role coverage, доступность business owners, календарь и escalation rule.

## 5. Статус Phase 1 и gate старта Phase 2

### 5.1. Рабочее направление / технический-start gate — разрешён с открытыми исключениями

Evidence `CHAT-APPROVAL-2026-08-30-D1-D17` разрешает начать ограниченный технический scope Phase 2. Это **не закрытие полного Phase 1 business gate** из master plan и не утверждение фактического бюджета, production-команды, launch-ассортимента или операционных обещаний.

- [x] рекомендуемые варианты D1–D17 приняты как рабочее направление;
- [x] appliance-first positioning и постоянный департамент «Спорт и фитнес» приняты как направление;
- [x] MVP и список «не делаем сейчас» приняты как рабочая граница scope;
- [x] текущий wordmark ZETA.UZ используется временно; финальный logo master остаётся отдельным deliverable;
- [x] рабочий диапазон pilot 50–100 SKU принят как рамка, но точный размер и подписанный launch-список остаются открытыми;
- [x] дано разрешение на taxonomy/PIM, staging-импорт, issue queue, schema/history и внутреннюю подготовку pilot-кандидатов;
- [x] подтверждён fail-closed запрет на публикацию неподтверждённых цен, остатков и условий;
- [ ] выбран точный размер пилота и подписан launch SKU/brand list (D2);
- [ ] назначены поимённые day-to-day и функциональные owners (D14);
- [ ] утверждены фактический бюджет, вариант команды и SLA (D17).

**Явное временное исключение (waiver):** открытые D2/D14/D17 и фактические пункты §5.2 допускаются только для обратимой внутренней технической работы Phase 2, включая возможную 75-кандидатную test sample. Исключение не разрешает считать эту выборку publish-ready, публиковать карточки или факты, включать `direct_sale`, принимать production-платежи, подписывать contracts/resourcing от имени заказчика либо обещать production-календарь.

### 5.2. Production/business-fact gate — открыт

- [x] Исматуллаев Бекзод зафиксирован как executive sponsor и временный владелец рабочих решений для старта Phase 2;
- [ ] назначены поимённо day-to-day product owner/delegate, production signatory, catalog, pricing, warehouse, call-center, logistics, service и finance/legal owners и их заместители;
- [ ] выбран точный размер пилота и подписан manufacturer SKU/brand launch list;
- [ ] подтверждены актуальный price book, effective date, валюта и легенда исходных файлов;
- [ ] для каждого внешне публикуемого SKU подтверждены цена, stock/availability, `publishStatus`, `sellMode` и источник с timestamp;
- [ ] утверждены seller-of-record, tax/fiscal flow, оферта, privacy и returns;
- [ ] утверждены реальные тарифы/ETA доставки и установки по регионам;
- [ ] утверждены warranty/service rules и права на изображения;
- [ ] выбран точный стартовый способ оплаты; договор и операционный контур online payment подтверждены до включения провайдера;
- [ ] спортивные SKU, цена/валюта, ETA и условия `preorder`/`quote_only` подтверждены документом до товарной публикации;
- [ ] сформированы фактический бюджетный диапазон, выбран вариант команды и подписан resource plan Phase 2–5;
- [ ] презентация Бекзода V2 принята business owners как единая версия направления; техническая факт-проверка не заменяет такую подпись.

Незакрытые пункты §5.2 не блокируют проектирование taxonomy/PIM, staging-импорт, issue queue и подготовку внутренних pilot-кандидатов в Phase 2. Они блокируют соответствующую публикацию через `publishStatus`, выбор или включение внешнего `sellMode`, `direct_sale`, production checkout, contracting/resource commitment и production launch.

## 6. Реестр открытых решений и фактов

| ID | Открытое решение / факт | Owner role | Требуемое evidence | Срок / gate | Статус | Заблокированное действие |
|---|---|---|---|---|---|---|
| A01 / D2 | Точный размер пилота и launch SKU/brand list | Executive sponsor; day-to-day product и catalog owners после назначения | Подписанный список manufacturer SKU с department/category и ответственным | До утверждения launch assortment | `Открыто` | Утверждённое publish-count и launch assortment |
| A02 / D3–D4 | Current sheet, range, file version, effective date, currency и легенда маркеров Samsung/Kärcher | Pricing/commercial + finance owners | Письменный data dictionary и утверждённый price-book source | До первого `publishStatus=approved` с ценой | `Открыто` | Показ цены, скидки или price-based sell flow |
| A03 / D5, D14 | Поимённые day-to-day, catalog, pricing, warehouse, call-center, logistics, service, finance/legal owners, production signatory и backups | Executive sponsor | Именная RACI/operating matrix с зонами подписи и escalation | До утверждения business facts / production launch | `Открыто` | Owner approval, operating SLA и production sign-off |
| A04 / D5–D6 | Реальная цена, валюта, available stock, freshness и sell mode по offer | Pricing + warehouse + catalog owners | Source record, timestamp, reservation rule и approval record | До публикации offer; повторно при checkout | `Открыто` | `publishStatus=approved`, `direct_sale` и подтверждённый checkout |
| A05 / D7 | География, тариф, ETA, занос, установка, carrier и exception path | Logistics + service/installation owners | Датированная region/service matrix и договор/операционное подтверждение | До внешнего delivery promise | `Открыто` | Показ конкретного тарифа/срока и автоматический расчёт |
| A06 / D8 | Стартовый payment method и online provider | Finance + legal owners; tech lead для интеграции | Письменный выбор; для online — договор, комиссии, fiscal/refund/reconciliation и security evidence | До показа/приёма конкретного способа оплаты | `Открыто` | Payment UI, provider integration в production и приём платежа |
| A07 / D9 | Warranty, returns и service route по launch-брендам | Service + legal owners | Подписанная policy по бренду/товару, исключения и refund owner | До соответствующего customer promise | `Открыто` | Публикация срока гарантии/возврата и service promise |
| A08 | Права и источник товарных изображений | Catalog + legal/vendor owners | License/permission, provenance и approved storage/usage rule | До внешнего показа media | `Открыто` | Публикация или ingest неподтверждённых изображений |
| A09 / D10 | Финальный logo master | Executive sponsor / brand owner | Подписанный master и production-набор SVG/PDF/mono/inverse/icons | До production brand rollout | `Открыто` | Замена временного wordmark на финальный знак |
| A10 / D11 | Поимённые редакторы, glossary и RU/UZ-Latin review gate | Product + content owners | Locale policy, glossary и human approval record | До production content release | `Открыто` | Machine-only или непроверенный production copy |
| A11 / D15 | Спортивные launch SKU, цена/валюта, ETA, terms и image rights | Sport commercial + warehouse/procurement owners | Supplier/manufacturer SKU и письменное коммерческое/операционное подтверждение | До sport PDP, `quote_only` или `preorder` | `Открыто` | Любая товарная публикация спорта; разрешён только category landing |
| A12 / D16 | Seller-of-record, tax/fiscal flow, offer, privacy и returns | Legal + finance owners | Реквизиты, reviewed policies, fiscal/accounting flow и подписи | До production checkout | `Открыто` | Юридический запуск checkout, продажа и фискальный документ |
| A13 / D17 | Бюджетный диапазон, вариант команды, role coverage, доступность, SLA и календарь | Executive sponsor + project/program owner | Подписанный budget/resource plan и escalation rule | До contracting и обязательств Phase 2–5 | `Открыто` | Contracting, committed delivery date и production resourcing |

## 7. Подписи production/business owners

Утверждение рабочей основы в чате фиксирует Исматуллаева Бекзода как executive sponsor и временного владельца рабочих решений для старта Phase 2, но не является production-подписью в таблице ниже. Day-to-day product owner/delegate, отдельный production signatory и функциональные owners остаются открытыми ролями.

| Роль | ФИО | Решение | Дата | Подпись |
|---|---|---|---|---|
| Executive sponsor | Исматуллаев Бекзод | Утверждаю / замечания |  |  |
| Day-to-day product owner / delegate |  | Утверждаю / замечания |  |  |
| Production signatory |  | Утверждаю / замечания |  |  |
| Catalog owner |  | Утверждаю / замечания |  |  |
| Pricing owner |  | Утверждаю / замечания |  |  |
| Warehouse owner |  | Утверждаю / замечания |  |  |
| Logistics owner |  | Утверждаю / замечания |  |  |
| Call-center / sales owner |  | Утверждаю / замечания |  |  |
| Service / installation owner |  | Утверждаю / замечания |  |  |
| Finance owner |  | Утверждаю / замечания |  |  |
| Legal owner |  | Утверждаю / замечания |  |  |
| Tech lead |  | Gate ready / не готов |  |  |

## 8. Источники evidence

Портативные алиасы: `PROJECT_ROOT` — корень репозитория; `PROJECT_ASSETS` — общие артефакты проекта вне репозитория; `LOCAL_INPUTS` — приватный каталог supplier workbooks; `PROJECT_OUTPUTS` — каталог сгенерированных review-артефактов.

- [`ZETA-UZ-MASTER-PLAN.md`](ZETA-UZ-MASTER-PLAN.md);
- `PROJECT_ASSETS/ZETA-UZ-BEKZOD-PRESENTATION-V2-UZ-CYRILLIC.pptx`;
- `PROJECT_ASSETS/ZETA-UZ-selected-direction/README.md`;
- `PROJECT_ASSETS/ZETA-UZ-logo-concepts-v1/README.md`;
- `LOCAL_INPUTS/Cleaned_Products.xlsx`;
- `LOCAL_INPUTS/Samsung 250826.xlsx`;
- `LOCAL_INPUTS/KARCHER 23082026.xlsx`;
- Payme Business: `https://developer.help.paycom.uz/`;
- Uzum Bank Merchant: `https://developer.uzumbank.uz/merchant/`;
- Закон об электронной коммерции: `https://lex.uz/Pages/GetPdf.aspx?file=LexUz_6344412.pdf`.
