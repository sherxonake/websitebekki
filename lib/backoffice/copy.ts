import { localeCode, type Locale } from "@/i18n/config";
import {
  BACKOFFICE_AREA_ID,
  type BackofficeAreaCopy,
  type BackofficeAreaId,
  type BackofficeCopy,
} from "@/lib/backoffice/types";

const russianCopy: BackofficeCopy = {
  shell: {
    productName: "ZETA.UZ — OPS",
    workspace: "Внутренний контур",
    workspaceCode: "STAGING / DEMO",
    navigationLabel: "Навигация внутреннего контура",
    mobileNavigationLabel: "Разделы внутреннего контура",
    menuLabel: "Разделы",
    openMenuLabel: "Открыть разделы",
    closeMenuLabel: "Закрыть разделы",
    openStorefront: "Открыть витрину",
    languageLabel: "Язык интерфейса",
    switchToRussian: "Переключить на русский",
    switchToUzbek: "Переключить на узбекский",
    operatorLabel: "Демо-координатор",
    environmentLabel: "Не подключено",
    demoBannerTitle: "DEMO DATA",
    demoBannerText: "Операционные записи вымышлены и не сохраняются. Локальные демо-заявки и их статусы хранятся только в этом браузере; синхронизации нет.",
  },
  navigation: {
    overview: "Обзор",
    sales: "Продажи / CRM",
    warehouse: "Склад",
    procurement: "Закупки",
    catalogQuality: "Качество каталога",
  },
  status: {
    notConnected: "Не подключено",
    awaitingVerification: "Ожидает проверки",
    demoOnly: "Только демо",
  },
  overview: {
    eyebrow: "00 / ОПЕРАЦИОННАЯ СХЕМА",
    title: "Внутренний контур ZETA",
    intro: "Карта будущей системы продаж, склада, закупок и качества каталога. Здесь показана только логика продукта — реальные источники ещё не подключены.",
    topologyLabel: "01 / КАРТА СИСТЕМ",
    topologyTitle: "Операционный маршрут",
    topologyText: "Каждый участок станет отдельным рабочим экраном. До подключения проверенных данных система остаётся в демонстрационном режиме.",
    sourceLabel: "Источник",
    nextStepLabel: "Следующий шаг",
    openAreaLabel: "Открыть контур",
    controlRailLabel: "02 / CONTROL RAIL",
    controlRailTitle: "Состояние среды",
    snapshotLabel: "Снимок",
    saveModeLabel: "Сохранение",
    syncModeLabel: "Синхронизация",
    operatorLabel: "Оператор",
    activationLabel: "03 / ПОРЯДОК ПОДКЛЮЧЕНИЯ",
    activationTitle: "От витрины к единой системе",
    activationText: "Подключаем контуры последовательно: сначала обращения, затем проверенные складские и закупочные записи, после — управление качеством каталога.",
    returnStorefront: "Вернуться на витрину",
  },
  areas: {
    [BACKOFFICE_AREA_ID.SALES]: {
      title: "Продажи и CRM",
      summary: "Отборы с сайта и будущая рабочая очередь колл-центра.",
      source: "Сайт · iOS · Android",
      nextStep: "Подключить входящие обращения",
    },
    [BACKOFFICE_AREA_ID.WAREHOUSE]: {
      title: "Складской контур",
      summary: "Будущие резервы, движение товаров и подготовка к отгрузке.",
      source: "Складские записи",
      nextStep: "Проверить фактические данные",
    },
    [BACKOFFICE_AREA_ID.PROCUREMENT]: {
      title: "Закупки",
      summary: "Будущие заявки поставщикам и контроль ожидаемых поступлений.",
      source: "Поставщики",
      nextStep: "Согласовать справочники",
    },
    [BACKOFFICE_AREA_ID.CATALOG_QUALITY]: {
      title: "Качество каталога",
      summary: "Карточки, дубли и блокеры до публикации на витрине.",
      source: "Импортные файлы",
      nextStep: "Закрыть блокирующие проверки",
    },
  },
};

const uzbekCopy: BackofficeCopy = {
  shell: {
    productName: "ZETA.UZ — OPS",
    workspace: "Ichki kontur",
    workspaceCode: "STAGING / DEMO",
    navigationLabel: "Ichki kontur navigatsiyasi",
    mobileNavigationLabel: "Ichki kontur bo‘limlari",
    menuLabel: "Bo‘limlar",
    openMenuLabel: "Bo‘limlarni ochish",
    closeMenuLabel: "Bo‘limlarni yopish",
    openStorefront: "Vitrinani ochish",
    languageLabel: "Interfeys tili",
    switchToRussian: "Rus tiliga o‘tish",
    switchToUzbek: "O‘zbek tiliga o‘tish",
    operatorLabel: "Demo-koordinator",
    environmentLabel: "Ulanmagan",
    demoBannerTitle: "DEMO DATA",
    demoBannerText: "Operatsion yozuvlar xayoliy va saqlanmaydi. Mahalliy demo murojaatlar va ularning holati faqat shu brauzerda saqlanadi; sinxronlash yo‘q.",
  },
  navigation: {
    overview: "Umumiy ko‘rinish",
    sales: "Savdo / CRM",
    warehouse: "Ombor",
    procurement: "Xaridlar",
    catalogQuality: "Katalog sifati",
  },
  status: {
    notConnected: "Ulanmagan",
    awaitingVerification: "Tekshiruv kutilmoqda",
    demoOnly: "Faqat demo",
  },
  overview: {
    eyebrow: "00 / OPERATSION SXEMA",
    title: "ZETA ichki konturi",
    intro: "Savdo, ombor, xaridlar va katalog sifati uchun bo‘lajak tizim xaritasi. Bu yerda faqat mahsulot mantig‘i ko‘rsatilgan — haqiqiy manbalar hali ulanmagan.",
    topologyLabel: "01 / TIZIMLAR XARITASI",
    topologyTitle: "Operatsion yo‘nalish",
    topologyText: "Har bir qism alohida ish ekraniga aylanadi. Tekshirilgan ma’lumotlar ulanmaguncha tizim demo rejimida qoladi.",
    sourceLabel: "Manba",
    nextStepLabel: "Keyingi qadam",
    openAreaLabel: "Konturni ochish",
    controlRailLabel: "02 / CONTROL RAIL",
    controlRailTitle: "Muhit holati",
    snapshotLabel: "Ko‘rinish nusxasi",
    saveModeLabel: "Saqlash",
    syncModeLabel: "Sinxronlash",
    operatorLabel: "Operator",
    activationLabel: "03 / ULASH TARTIBI",
    activationTitle: "Vitrinadan yagona tizimgacha",
    activationText: "Konturlarni ketma-ket ulaymiz: avval murojaatlar, keyin tekshirilgan ombor va xarid yozuvlari, so‘ng katalog sifatini boshqarish.",
    returnStorefront: "Vitrinaga qaytish",
  },
  areas: {
    [BACKOFFICE_AREA_ID.SALES]: {
      title: "Savdo va CRM",
      summary: "Saytdagi tanlovlar va bo‘lajak koll-markaz ish navbati.",
      source: "Sayt · iOS · Android",
      nextStep: "Kiruvchi murojaatlarni ulash",
    },
    [BACKOFFICE_AREA_ID.WAREHOUSE]: {
      title: "Ombor konturi",
      summary: "Bo‘lajak rezervlar, mahsulot harakati va jo‘natishga tayyorlash.",
      source: "Ombor yozuvlari",
      nextStep: "Haqiqiy ma’lumotlarni tekshirish",
    },
    [BACKOFFICE_AREA_ID.PROCUREMENT]: {
      title: "Xaridlar",
      summary: "Bo‘lajak yetkazib beruvchi so‘rovlari va kutilayotgan kelishlar nazorati.",
      source: "Yetkazib beruvchilar",
      nextStep: "Ma’lumotnomalarni kelishish",
    },
    [BACKOFFICE_AREA_ID.CATALOG_QUALITY]: {
      title: "Katalog sifati",
      summary: "Kartochkalar, dublikatlar va vitrinaga chiqishdan oldingi bloklar.",
      source: "Import fayllari",
      nextStep: "Bloklovchi tekshiruvlarni yopish",
    },
  },
};

export const backofficeCopy = {
  [localeCode.ru]: russianCopy,
  [localeCode.uz]: uzbekCopy,
} as const satisfies Record<Locale, BackofficeCopy>;

export function getBackofficeCopy(locale: Locale): BackofficeCopy {
  return backofficeCopy[locale];
}

export function getBackofficeAreaCopy(
  locale: Locale,
  areaId: BackofficeAreaId,
): BackofficeAreaCopy {
  return backofficeCopy[locale].areas[areaId];
}
