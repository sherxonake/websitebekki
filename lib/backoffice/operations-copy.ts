import { localeCode, type Locale } from "@/i18n/config";
import {
  OPERATIONS_STATUS,
  PROCUREMENT_ORDER_ID,
  PROCUREMENT_SUPPLIER_ID,
  PROCUREMENT_TIMELINE_ID,
  PROCUREMENT_VERIFICATION_ID,
  WAREHOUSE_STEP_ID,
  WAREHOUSE_VERIFICATION_ID,
  WAREHOUSE_ZONE_ID,
  type OperationsCopy,
} from "@/lib/backoffice/operations-types";

const russianCopy: OperationsCopy = {
  shared: {
    demoLabel: "DEMO",
    fictionalLabel: "Вымышленный сценарий",
    demoNotice: "Вымышленные демо-данные. Источники не подключены, изменения не сохраняются.",
    statusLabel: {
      [OPERATIONS_STATUS.AWAITING_SOURCE]: "Источник ожидается",
      [OPERATIONS_STATUS.NOT_CONNECTED]: "Не подключено",
      [OPERATIONS_STATUS.AWAITING_VERIFICATION]: "Ожидает проверки",
      [OPERATIONS_STATUS.AWAITING_ASSIGNMENT]: "Ожидает назначения",
    },
    allStates: "Все состояния",
    listUpdated: "Демо-список обновлён",
    viewDetails: "Смотреть детали",
    hideDetails: "Скрыть детали",
    referenceLabel: "DEMO-номер",
    statusHeading: "Статус",
    sourceHeading: "Источник",
    assigneeHeading: "Ответственный",
    detailsHeading: "Детали",
    noVerifiedData: "Нет подтверждённых данных",
  },
  warehouse: {
    metaTitle: "DEMO: операции склада",
    metaDescription: "Вымышленный интерфейс будущего складского контура ZETA.UZ без подключения к реальным данным.",
    eyebrow: "02 / WMS / DEMO",
    title: "Операции склада",
    intro: "Схема будущего пути товара: от приёмки и проверки до упаковки и отгрузки. Сейчас это только локальный демонстрационный сценарий.",
    environmentLabel: "Складской источник не подключён",
    workflowLabel: "01 / ОПЕРАЦИОННЫЙ ПОТОК",
    workflowTitle: "Семь контрольных этапов",
    workflowText: "Выберите этап, чтобы подсветить его вымышленную зону и посмотреть ожидаемое состояние источника.",
    showDemoRoute: "Показать DEMO-маршрут",
    hideDemoRoute: "Скрыть DEMO-маршрут",
    zonesLabel: "02 / КАРТА ЗОН",
    zonesTitle: "Учебная схема склада",
    zonesText: "Коды зон вымышлены и не соответствуют фактической планировке или адресному хранению.",
    selectedStepLabel: "Выбранный этап",
    sourceStateLabel: "Состояние источника",
    connectionStateLabel: "Соединение",
    routeStateLabel: "Маршрут",
    routeVisible: "DEMO-маршрут показан",
    routeHidden: "DEMO-маршрут скрыт",
    queueLabel: "03 / ПРОВЕРКА",
    queueTitle: "Очередь расхождений",
    queueText: "Вымышленные сценарии, которые позже должны получать владельца, источник и проверяемую историю.",
    queueCaption: "Демо-очередь складских проверок",
    subjectHeading: "Объект проверки",
    workflowHeading: "Этап",
    emptyQueue: "Для выбранного состояния демо-сценариев нет.",
    steps: {
      [WAREHOUSE_STEP_ID.RECEIVING]: {
        title: "Приёмка",
        shortTitle: "Приёмка",
        description: "Учебная точка входа: документ-источник ещё ожидается.",
      },
      [WAREHOUSE_STEP_ID.QUALITY_CONTROL]: {
        title: "Контроль качества",
        shortTitle: "QC",
        description: "Вымышленная проверка состояния и маршрута изоляции.",
      },
      [WAREHOUSE_STEP_ID.PUTAWAY]: {
        title: "Размещение",
        shortTitle: "Размещение",
        description: "Демо-выбор зоны без реальной ячейки или складской записи.",
      },
      [WAREHOUSE_STEP_ID.RESERVE]: {
        title: "Резерв",
        shortTitle: "Резерв",
        description: "Макет будущей связи с заказом без фактического резерва.",
      },
      [WAREHOUSE_STEP_ID.PICKING]: {
        title: "Сборка",
        shortTitle: "Сборка",
        description: "Учебная последовательность подбора без товарных фактов.",
      },
      [WAREHOUSE_STEP_ID.PACKING]: {
        title: "Упаковка",
        shortTitle: "Упаковка",
        description: "Демо-контроль комплекта перед будущей передачей дальше.",
      },
      [WAREHOUSE_STEP_ID.SHIPPING]: {
        title: "Отгрузка",
        shortTitle: "Отгрузка",
        description: "Финальный учебный этап без перевозчика или подтверждения отправки.",
      },
    },
    zones: {
      [WAREHOUSE_ZONE_ID.RECEIVING]: {
        title: "Вымышленная зона приёмки",
        purpose: "Точка начала DEMO-маршрута.",
      },
      [WAREHOUSE_ZONE_ID.QUALITY_CONTROL]: {
        title: "Вымышленная зона QC",
        purpose: "Проверка и учебная изоляция.",
      },
      [WAREHOUSE_ZONE_ID.BULK]: {
        title: "Вымышленная зона размещения",
        purpose: "Сценарий назначения места.",
      },
      [WAREHOUSE_ZONE_ID.RESERVE]: {
        title: "Вымышленная зона резерва",
        purpose: "Макет связи с будущим заказом.",
      },
      [WAREHOUSE_ZONE_ID.PICKING]: {
        title: "Вымышленная зона сборки",
        purpose: "Учебный маршрут подбора.",
      },
      [WAREHOUSE_ZONE_ID.PACKING]: {
        title: "Вымышленная зона упаковки",
        purpose: "Проверка demo-комплекта.",
      },
      [WAREHOUSE_ZONE_ID.SHIPPING]: {
        title: "Вымышленная зона отгрузки",
        purpose: "Конец локального сценария.",
      },
    },
    verifications: {
      [WAREHOUSE_VERIFICATION_ID.BIN_ASSIGNMENT]: {
        subject: "Назначение учебной зоны",
        source: "Складская схема ожидается",
        assignee: "Назначение ожидается",
        details: "Нужно сверить будущую адресную модель с утверждённой схемой склада.",
      },
      [WAREHOUSE_VERIFICATION_ID.SERIAL_CHECK]: {
        subject: "Проверка serial-сценария",
        source: "Правило не подключено",
        assignee: "Проверка ожидается",
        details: "Демо показывает место контроля, но не содержит реальных серийных номеров.",
      },
      [WAREHOUSE_VERIFICATION_ID.HANDOFF_CHECK]: {
        subject: "Передача OMS → WMS",
        source: "Интеграция не подключена",
        assignee: "Назначение ожидается",
        details: "Вымышленный handoff без изменения заказа или складского состояния.",
      },
      [WAREHOUSE_VERIFICATION_ID.SOURCE_CHECK]: {
        subject: "Проверка документа-источника",
        source: "Документ ожидается",
        assignee: "Проверка ожидается",
        details: "Интерфейс показывает будущую точку сверки, не подтверждая факт поступления.",
      },
    },
  },
  procurement: {
    metaTitle: "DEMO: закупки",
    metaDescription: "Вымышленный интерфейс будущего закупочного контура ZETA.UZ без поставщиков, стоимости или сроков.",
    eyebrow: "03 / ERP / DEMO",
    title: "Закупки",
    intro: "Макет будущего реестра поставщиков, заявок и поступлений. Все карточки вымышлены, коммерческие и складские источники не подключены.",
    environmentLabel: "Закупочный источник ожидается",
    sourceStripLabel: "01 / СОСТОЯНИЕ ИСТОЧНИКОВ",
    supplierRegisterLabel: "Реестр поставщиков",
    purchaseOrdersLabel: "Заказы поставщикам",
    commercialTermsLabel: "Коммерческие условия",
    suppliersLabel: "02 / ПОСТАВЩИКИ",
    suppliersTitle: "Вымышленные профили",
    suppliersText: "Выбор меняет только локальный DEMO-просмотр и сбрасывается после обновления страницы.",
    supplierSelectLabel: "Выберите вымышленного поставщика",
    registerLabel: "03 / ЗАЯВКИ",
    registerTitle: "Учебный реестр",
    registerText: "Здесь нет стоимости, количества, валюты, сроков или подтверждённого поступления.",
    searchLabel: "Поиск по DEMO-номеру",
    searchPlaceholder: "Например, DEMO-PO-A1",
    listMode: "Список",
    processMode: "Процесс",
    registerCaption: "Демо-реестр закупочных заявок",
    supplierHeading: "Вымышленный поставщик",
    documentHeading: "Документ-источник",
    termsHeading: "Условия",
    inboundHeading: "Поступление",
    emptyRegister: "Для этого DEMO-запроса учебных карточек нет.",
    timelineLabel: "04 / ПРОЦЕСС ПОСТУПЛЕНИЯ",
    timelineTitle: "Путь до передачи складу",
    timelineText: "Последовательность без календаря, обещаний или факта движения товара.",
    verificationLabel: "05 / ПРОВЕРКА",
    verificationTitle: "Очередь источников",
    verificationText: "Что должно быть подтверждено перед подключением реального ERP-контура.",
    suppliers: {
      [PROCUREMENT_SUPPLIER_ID.ALPHA]: {
        title: "Вымышленный поставщик A",
        note: "Учебный профиль A. Документы ожидаются.",
      },
      [PROCUREMENT_SUPPLIER_ID.BETA]: {
        title: "Вымышленный поставщик B",
        note: "Учебный профиль B. Соединение не подключено.",
      },
      [PROCUREMENT_SUPPLIER_ID.GAMMA]: {
        title: "Вымышленный поставщик C",
        note: "Учебный профиль C. Проверка ожидается.",
      },
    },
    orders: {
      [PROCUREMENT_ORDER_ID.ALPHA_PRIMARY]: {
        title: "Учебная заявка A1",
        details: "Вымышленная карточка для демонстрации документа и этапов проверки.",
      },
      [PROCUREMENT_ORDER_ID.ALPHA_SECONDARY]: {
        title: "Учебная заявка A2",
        details: "Локальный сценарий без коммерческого или складского подтверждения.",
      },
      [PROCUREMENT_ORDER_ID.BETA_PRIMARY]: {
        title: "Учебная заявка B1",
        details: "Вымышленная карточка с неподключённым источником.",
      },
      [PROCUREMENT_ORDER_ID.GAMMA_PRIMARY]: {
        title: "Учебная заявка C1",
        details: "Демо-точка будущей проверки перед передачей складу.",
      },
    },
    timeline: {
      [PROCUREMENT_TIMELINE_ID.DRAFT]: {
        title: "Черновик DEMO-запроса",
        details: "Локальная исходная точка без сохранения.",
      },
      [PROCUREMENT_TIMELINE_ID.SOURCE]: {
        title: "Источник ожидается",
        details: "Документы ещё не подключены.",
      },
      [PROCUREMENT_TIMELINE_ID.SUPPLIER_CONFIRMATION]: {
        title: "Проверка поставщика",
        details: "Только место будущего подтверждения.",
      },
      [PROCUREMENT_TIMELINE_ID.RECEIVING_WINDOW]: {
        title: "Окно приёмки",
        details: "Календарь и обещания отсутствуют.",
      },
      [PROCUREMENT_TIMELINE_ID.WAREHOUSE_HANDOFF]: {
        title: "Передача складу",
        details: "Связь с WMS не подключена.",
      },
    },
    verifications: {
      [PROCUREMENT_VERIFICATION_ID.SOURCE_DOCUMENTS]: {
        title: "Документы-источники",
        details: "Ожидается утверждённый формат и владелец данных.",
      },
      [PROCUREMENT_VERIFICATION_ID.SUPPLIER_PROFILE]: {
        title: "Профиль поставщика",
        details: "Реальный справочник не подключён.",
      },
      [PROCUREMENT_VERIFICATION_ID.COMMERCIAL_TERMS]: {
        title: "Коммерческие условия",
        details: "Подтверждённых данных в DEMO нет.",
      },
      [PROCUREMENT_VERIFICATION_ID.WAREHOUSE_HANDOFF]: {
        title: "Передача складу",
        details: "Интеграция ERP → WMS не подключена.",
      },
    },
  },
};

const uzbekCopy: OperationsCopy = {
  shared: {
    demoLabel: "DEMO",
    fictionalLabel: "Xayoliy ssenariy",
    demoNotice: "Xayoliy demo ma’lumotlar. Manbalar ulanmagan, o‘zgarishlar saqlanmaydi.",
    statusLabel: {
      [OPERATIONS_STATUS.AWAITING_SOURCE]: "Manba kutilmoqda",
      [OPERATIONS_STATUS.NOT_CONNECTED]: "Ulanmagan",
      [OPERATIONS_STATUS.AWAITING_VERIFICATION]: "Tekshiruv kutilmoqda",
      [OPERATIONS_STATUS.AWAITING_ASSIGNMENT]: "Mas’ul tayinlanishi kutilmoqda",
    },
    allStates: "Barcha holatlar",
    listUpdated: "Demo ro‘yxat yangilandi",
    viewDetails: "Tafsilotlarni ko‘rish",
    hideDetails: "Tafsilotlarni yashirish",
    referenceLabel: "DEMO raqami",
    statusHeading: "Holat",
    sourceHeading: "Manba",
    assigneeHeading: "Mas’ul",
    detailsHeading: "Tafsilotlar",
    noVerifiedData: "Tasdiqlangan ma’lumot yo‘q",
  },
  warehouse: {
    metaTitle: "DEMO: ombor operatsiyalari",
    metaDescription: "Haqiqiy ma’lumotlarga ulanmagan ZETA.UZ bo‘lajak ombor konturining xayoliy interfeysi.",
    eyebrow: "02 / WMS / DEMO",
    title: "Ombor operatsiyalari",
    intro: "Mahsulotning qabul qilish va tekshiruvdan qadoqlash hamda jo‘natishgacha bo‘lgan bo‘lajak yo‘li. Hozir bu faqat lokal demo ssenariy.",
    environmentLabel: "Ombor manbasi ulanmagan",
    workflowLabel: "01 / OPERATSION OQIM",
    workflowTitle: "Yetti nazorat bosqichi",
    workflowText: "Xayoliy zonani ajratish va manbaning kutilayotgan holatini ko‘rish uchun bosqichni tanlang.",
    showDemoRoute: "DEMO yo‘lini ko‘rsatish",
    hideDemoRoute: "DEMO yo‘lini yashirish",
    zonesLabel: "02 / ZONALAR XARITASI",
    zonesTitle: "Omborning o‘quv sxemasi",
    zonesText: "Zona kodlari xayoliy bo‘lib, haqiqiy reja yoki manzilli saqlashga mos kelmaydi.",
    selectedStepLabel: "Tanlangan bosqich",
    sourceStateLabel: "Manba holati",
    connectionStateLabel: "Ulanish",
    routeStateLabel: "Yo‘l",
    routeVisible: "DEMO yo‘li ko‘rsatilgan",
    routeHidden: "DEMO yo‘li yashirilgan",
    queueLabel: "03 / TEKSHIRUV",
    queueTitle: "Tafovutlar navbati",
    queueText: "Keyinchalik mas’ul, manba va tekshiriladigan tarixga ega bo‘lishi kerak bo‘lgan xayoliy ssenariylar.",
    queueCaption: "Ombor tekshiruvlarining demo navbati",
    subjectHeading: "Tekshiruv obyekti",
    workflowHeading: "Bosqich",
    emptyQueue: "Tanlangan holat uchun demo ssenariy yo‘q.",
    steps: {
      [WAREHOUSE_STEP_ID.RECEIVING]: {
        title: "Qabul qilish",
        shortTitle: "Qabul",
        description: "O‘quv kirish nuqtasi: manba hujjati hali kutilmoqda.",
      },
      [WAREHOUSE_STEP_ID.QUALITY_CONTROL]: {
        title: "Sifat nazorati",
        shortTitle: "QC",
        description: "Holat va ajratish yo‘lining xayoliy tekshiruvi.",
      },
      [WAREHOUSE_STEP_ID.PUTAWAY]: {
        title: "Joylashtirish",
        shortTitle: "Joylash",
        description: "Haqiqiy katak yoki ombor yozuvisiz demo zona tanlovi.",
      },
      [WAREHOUSE_STEP_ID.RESERVE]: {
        title: "Rezerv",
        shortTitle: "Rezerv",
        description: "Haqiqiy rezervsiz bo‘lajak buyurtma aloqasi maketi.",
      },
      [WAREHOUSE_STEP_ID.PICKING]: {
        title: "Yig‘ish",
        shortTitle: "Yig‘ish",
        description: "Mahsulot faktlarisiz o‘quv tanlash ketma-ketligi.",
      },
      [WAREHOUSE_STEP_ID.PACKING]: {
        title: "Qadoqlash",
        shortTitle: "Qadoq",
        description: "Keyingi uzatishdan oldingi demo komplekt nazorati.",
      },
      [WAREHOUSE_STEP_ID.SHIPPING]: {
        title: "Jo‘natish",
        shortTitle: "Jo‘natish",
        description: "Tashuvchi yoki jo‘natish tasdig‘isiz yakuniy o‘quv bosqichi.",
      },
    },
    zones: {
      [WAREHOUSE_ZONE_ID.RECEIVING]: {
        title: "Xayoliy qabul zonasi",
        purpose: "DEMO yo‘lining boshlanish nuqtasi.",
      },
      [WAREHOUSE_ZONE_ID.QUALITY_CONTROL]: {
        title: "Xayoliy QC zonasi",
        purpose: "Tekshiruv va o‘quv ajratish.",
      },
      [WAREHOUSE_ZONE_ID.BULK]: {
        title: "Xayoliy joylashtirish zonasi",
        purpose: "Joy belgilash ssenariysi.",
      },
      [WAREHOUSE_ZONE_ID.RESERVE]: {
        title: "Xayoliy rezerv zonasi",
        purpose: "Bo‘lajak buyurtma aloqasi maketi.",
      },
      [WAREHOUSE_ZONE_ID.PICKING]: {
        title: "Xayoliy yig‘ish zonasi",
        purpose: "O‘quv tanlash yo‘li.",
      },
      [WAREHOUSE_ZONE_ID.PACKING]: {
        title: "Xayoliy qadoqlash zonasi",
        purpose: "Demo komplekt tekshiruvi.",
      },
      [WAREHOUSE_ZONE_ID.SHIPPING]: {
        title: "Xayoliy jo‘natish zonasi",
        purpose: "Lokal ssenariyning yakuni.",
      },
    },
    verifications: {
      [WAREHOUSE_VERIFICATION_ID.BIN_ASSIGNMENT]: {
        subject: "O‘quv zonasini belgilash",
        source: "Ombor sxemasi kutilmoqda",
        assignee: "Mas’ul tayinlanishi kutilmoqda",
        details: "Bo‘lajak manzilli modelni tasdiqlangan ombor sxemasi bilan solishtirish kerak.",
      },
      [WAREHOUSE_VERIFICATION_ID.SERIAL_CHECK]: {
        subject: "Serial ssenariyni tekshirish",
        source: "Qoida ulanmagan",
        assignee: "Tekshiruv kutilmoqda",
        details: "Demo nazorat joyini ko‘rsatadi, ammo haqiqiy seriya raqamlarini saqlamaydi.",
      },
      [WAREHOUSE_VERIFICATION_ID.HANDOFF_CHECK]: {
        subject: "OMS → WMS uzatishi",
        source: "Integratsiya ulanmagan",
        assignee: "Mas’ul tayinlanishi kutilmoqda",
        details: "Buyurtma yoki ombor holatini o‘zgartirmaydigan xayoliy handoff.",
      },
      [WAREHOUSE_VERIFICATION_ID.SOURCE_CHECK]: {
        subject: "Manba hujjatini tekshirish",
        source: "Hujjat kutilmoqda",
        assignee: "Tekshiruv kutilmoqda",
        details: "Interfeys haqiqiy kirimni tasdiqlamasdan bo‘lajak solishtirish nuqtasini ko‘rsatadi.",
      },
    },
  },
  procurement: {
    metaTitle: "DEMO: xaridlar",
    metaDescription: "Yetkazib beruvchi, tannarx yoki muddatlarsiz ZETA.UZ bo‘lajak xarid konturining xayoliy interfeysi.",
    eyebrow: "03 / ERP / DEMO",
    title: "Xaridlar",
    intro: "Bo‘lajak yetkazib beruvchilar reyestri, so‘rovlar va kirimlar maketi. Barcha kartalar xayoliy, tijorat va ombor manbalari ulanmagan.",
    environmentLabel: "Xarid manbasi kutilmoqda",
    sourceStripLabel: "01 / MANBALAR HOLATI",
    supplierRegisterLabel: "Yetkazib beruvchilar reyestri",
    purchaseOrdersLabel: "Xarid buyurtmalari",
    commercialTermsLabel: "Tijorat shartlari",
    suppliersLabel: "02 / YETKAZIB BERUVCHILAR",
    suppliersTitle: "Xayoliy profillar",
    suppliersText: "Tanlov faqat lokal DEMO ko‘rinishini o‘zgartiradi va sahifa yangilanganda tiklanadi.",
    supplierSelectLabel: "Xayoliy yetkazib beruvchini tanlang",
    registerLabel: "03 / SO‘ROVLAR",
    registerTitle: "O‘quv reyestri",
    registerText: "Bu yerda tannarx, miqdor, valyuta, muddat yoki tasdiqlangan kirim yo‘q.",
    searchLabel: "DEMO raqami bo‘yicha qidirish",
    searchPlaceholder: "Masalan, DEMO-PO-A1",
    listMode: "Ro‘yxat",
    processMode: "Jarayon",
    registerCaption: "Xarid so‘rovlarining demo reyestri",
    supplierHeading: "Xayoliy yetkazib beruvchi",
    documentHeading: "Manba hujjati",
    termsHeading: "Shartlar",
    inboundHeading: "Kirim",
    emptyRegister: "Bu DEMO so‘rovi uchun o‘quv kartasi yo‘q.",
    timelineLabel: "04 / KIRIM JARAYONI",
    timelineTitle: "Omborga topshirishgacha bo‘lgan yo‘l",
    timelineText: "Taqvim, va’da yoki mahsulot harakati faktisiz ketma-ketlik.",
    verificationLabel: "05 / TEKSHIRUV",
    verificationTitle: "Manbalar navbati",
    verificationText: "Haqiqiy ERP konturini ulashdan oldin tasdiqlanishi kerak bo‘lgan nuqtalar.",
    suppliers: {
      [PROCUREMENT_SUPPLIER_ID.ALPHA]: {
        title: "Xayoliy yetkazib beruvchi A",
        note: "O‘quv profil A. Hujjatlar kutilmoqda.",
      },
      [PROCUREMENT_SUPPLIER_ID.BETA]: {
        title: "Xayoliy yetkazib beruvchi B",
        note: "O‘quv profil B. Ulanish mavjud emas.",
      },
      [PROCUREMENT_SUPPLIER_ID.GAMMA]: {
        title: "Xayoliy yetkazib beruvchi C",
        note: "O‘quv profil C. Tekshiruv kutilmoqda.",
      },
    },
    orders: {
      [PROCUREMENT_ORDER_ID.ALPHA_PRIMARY]: {
        title: "O‘quv so‘rovi A1",
        details: "Hujjat va tekshiruv bosqichlarini namoyish qilish uchun xayoliy karta.",
      },
      [PROCUREMENT_ORDER_ID.ALPHA_SECONDARY]: {
        title: "O‘quv so‘rovi A2",
        details: "Tijorat yoki ombor tasdig‘isiz lokal ssenariy.",
      },
      [PROCUREMENT_ORDER_ID.BETA_PRIMARY]: {
        title: "O‘quv so‘rovi B1",
        details: "Manbasi ulanmagan xayoliy karta.",
      },
      [PROCUREMENT_ORDER_ID.GAMMA_PRIMARY]: {
        title: "O‘quv so‘rovi C1",
        details: "Omborga topshirishdan oldingi bo‘lajak tekshiruv uchun xayoliy jarayon.",
      },
    },
    timeline: {
      [PROCUREMENT_TIMELINE_ID.DRAFT]: {
        title: "DEMO so‘rov qoralamasi",
        details: "Saqlashsiz lokal boshlanish nuqtasi.",
      },
      [PROCUREMENT_TIMELINE_ID.SOURCE]: {
        title: "Manba kutilmoqda",
        details: "Hujjatlar hali ulanmagan.",
      },
      [PROCUREMENT_TIMELINE_ID.SUPPLIER_CONFIRMATION]: {
        title: "Yetkazib beruvchini tekshirish",
        details: "Faqat bo‘lajak tasdiq joyi.",
      },
      [PROCUREMENT_TIMELINE_ID.RECEIVING_WINDOW]: {
        title: "Qabul qilish oynasi",
        details: "Taqvim va va’dalar mavjud emas.",
      },
      [PROCUREMENT_TIMELINE_ID.WAREHOUSE_HANDOFF]: {
        title: "Omborga topshirish",
        details: "WMS bilan aloqa ulanmagan.",
      },
    },
    verifications: {
      [PROCUREMENT_VERIFICATION_ID.SOURCE_DOCUMENTS]: {
        title: "Manba hujjatlari",
        details: "Tasdiqlangan format va ma’lumot egasi kutilmoqda.",
      },
      [PROCUREMENT_VERIFICATION_ID.SUPPLIER_PROFILE]: {
        title: "Yetkazib beruvchi profili",
        details: "Haqiqiy ma’lumotnoma ulanmagan.",
      },
      [PROCUREMENT_VERIFICATION_ID.COMMERCIAL_TERMS]: {
        title: "Tijorat shartlari",
        details: "DEMO ichida tasdiqlangan ma’lumot yo‘q.",
      },
      [PROCUREMENT_VERIFICATION_ID.WAREHOUSE_HANDOFF]: {
        title: "Omborga topshirish",
        details: "ERP → WMS integratsiyasi ulanmagan.",
      },
    },
  },
};

export const operationsCopy = {
  [localeCode.ru]: russianCopy,
  [localeCode.uz]: uzbekCopy,
} as const satisfies Record<Locale, OperationsCopy>;

export function getOperationsCopy(locale: Locale): OperationsCopy {
  return operationsCopy[locale];
}
