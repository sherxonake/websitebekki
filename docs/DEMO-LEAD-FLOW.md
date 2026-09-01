# ZETA.UZ browser-local demo lead flow

## Зачем существует этот контур

Это быстрый вертикальный срез для демонстрации Бекзоду: сайт, мобильный concept, tracking и CRM уже работают как одна последовательность, хотя production backend ещё не подключён.

`каталог → подбор → подтверждение → DEMO-LOCAL ID → tracking → CRM → новый статус`

Контур не является реальным заказом, не уведомляет менеджера и не создаёт оплату.

## Где хранится состояние

- только в browser storage текущего origin;
- доступно после reload и между вкладками того же браузера/origin;
- не доступно на другом устройстве, в другом браузере или на другом preview domain;
- production database, CRM API и внешняя синхронизация отсутствуют.

Одновременные записи из нескольких вкладок остаются best-effort ограничением staging-прототипа. Для показа используется одна активная вкладка оператора; строгая конкурентная запись появляется вместе с server persistence на PostgreSQL/OMS.

Основной storage contract: `zeta.demo.leads.v1`. Максимум — 50 последних локальных заявок.

## Разрешённые данные

- channel: site demo, iOS mock или Android mock;
- locale: RU или UZ-Latin;
- audience и use case;
- необязательный код региона Узбекистана;
- demo owner token `D-01`;
- product ID и quantity;
- локальный status history.

Не собираются и не сохраняются имя, телефон, email, точный адрес, комментарий, цена, скидка, остаток, платёжные данные или коммерческое обещание.

## Источники заявок

| Источник | Channel | Mapping |
|---|---|---|
| Storefront checkout | `site-demo` | выбор пользователя: private/business, use case, optional region |
| iOS concept | `ios-mock` | home → private/home; business → business/office |
| Android concept | `android-mock` | home → private/home; business → business/office |

## Статусы

Статус начинается с `new` и меняется последовательно оператором `D-01` в CRM. Каждая смена добавляет immutable history event. Tracking и mobile status читают ту же локальную историю.

## Граница следующей фазы

Для реальных заявок client-store adapter заменяется серверным repository на managed PostgreSQL. До включения production нужно отдельно добавить auth/RBAC, PII consent, durable idempotency, server order IDs, audit/outbox, monitoring, backup/restore, payment/delivery contracts и operational ownership.

UI и безопасный доменный DTO можно сохранить: меняется способ persistence и server orchestration, а не весь продукт с нуля.
