import { localeCode, type Locale } from "@/i18n/config";
import {
  SALES_CHANNEL_FILTER_ID,
  SALES_CHANNEL_ID,
  SALES_MOBILE_PANEL_ID,
  SALES_TASK_ID,
  SALES_TIMELINE_STEP_ID,
  type SalesCopy,
} from "@/lib/backoffice/sales-types";

const russianCopy: SalesCopy = {
  page: {
    eyebrow: "01 / SALES CONTROL",
    title: "Центр продаж",
    intro:
      "Учебная рабочая зона будущей CRM и колл-центра. Все профили и события вымышлены.",
    demoLabel: "Локальный демо-сценарий",
    demoNotice:
      "Изменения живут только в этой вкладке: ничего не отправляется, не сохраняется и не синхронизируется.",
    resetDemo: "Сбросить демо",
    localChangeAnnouncement: "Демо: изменение не сохранено.",
    caseSelectionAnnouncement: "Открыт вымышленный демо-кейс",
    filtersResetAnnouncement: "Демо-фильтры сброшены.",
  },
  queue: {
    eyebrow: "01 / INBOX",
    title: "Новые обращения",
    searchLabel: "Поиск демо-кейса",
    searchPlaceholder: "DEMO-ZT или клиент",
    filterLabel: "Каналы демо-очереди",
    resultLabel: "кейсов в макете",
    scenarioTimeLabel: "Сценарий",
    selectedCaseLabel: "Выбранный демо-кейс",
    emptyTitle: "Демо-кейсы не найдены",
    emptyText: "Измените поиск или очистите локальные фильтры.",
    clearFilters: "Очистить фильтры",
    fixtureCountLabel: "Только вымышленные записи",
    filterLabels: {
      [SALES_CHANNEL_FILTER_ID.ALL]: "Все",
      [SALES_CHANNEL_FILTER_ID.SITE]: "Сайт",
      [SALES_CHANNEL_FILTER_ID.IOS]: "iOS",
      [SALES_CHANNEL_FILTER_ID.ANDROID]: "Android",
    },
    channelLabels: {
      [SALES_CHANNEL_ID.SITE]: "Сайт · демо",
      [SALES_CHANNEL_ID.IOS]: "iOS · макет",
      [SALES_CHANNEL_ID.ANDROID]: "Android · макет",
    },
  },
  mobile: {
    navigationLabel: "Рабочие зоны центра продаж",
    panelLabels: {
      [SALES_MOBILE_PANEL_ID.QUEUE]: "Заказы",
      [SALES_MOBILE_PANEL_ID.CASE]: "Карточка",
      [SALES_MOBILE_PANEL_ID.CALL]: "Звонок",
    },
  },
  customer: {
    eyebrow: "02 / CLIENT 360°",
    title: "Клиент 360°",
    customerNamePrefix: "Клиент",
    fictionalProfile: "Вымышленный профиль",
    maskedPhoneLabel: "Телефон скрыт",
    regionLabel: "Регион",
    regionValue: "Самаркандская область · демо",
    addressLabel: "Адрес",
    addressHidden: "Скрыт в демо",
    caseLabel: "Сценарий",
    channelLabel: "Канал",
  },
  product: {
    eyebrow: "03 / SAFE CATALOG",
    title: "Состав обращения",
    productLabel: "Товар",
    quantityLabel: "Количество",
    priceLabel: "Цена",
    availabilityLabel: "Наличие",
    verificationPending: "На проверке",
    commercialNotice:
      "Цена, наличие, резерв, доставка, оплата и итог не подтверждены и в демо не публикуются.",
    missingProduct: "Позиция отсутствует в безопасном демо-каталоге.",
  },
  timeline: {
    eyebrow: "04 / WORKFLOW",
    title: "Статус обращения",
    localOnlyNotice:
      "Шаги можно переключать только для показа интерфейса. Реальный статус не меняется.",
    selectStepLabel: "Показать демо-шаг",
    historyTitle: "История сценария",
    openedEvent: "Демо-кейс открыт",
    previewedEvent: "Локально показан шаг",
    stepLabels: {
      [SALES_TIMELINE_STEP_ID.NEW]: "Новый",
      [SALES_TIMELINE_STEP_ID.CONTACT]: "Связаться",
      [SALES_TIMELINE_STEP_ID.REQUEST_CONFIRMATION]: "Подтвердить запрос",
      [SALES_TIMELINE_STEP_ID.AVAILABILITY_CHECK]: "Проверить наличие",
      [SALES_TIMELINE_STEP_ID.DELIVERY_ALIGNMENT]: "Согласовать доставку",
      [SALES_TIMELINE_STEP_ID.COMPLETE]: "Завершить",
    },
  },
  call: {
    eyebrow: "05 / CALL DESK",
    title: "Колл-центр",
    trainingLabel: "Учебный сценарий",
    noRealCall: "Реальный звонок не выполняется",
    openScript: "Открыть учебный скрипт",
    closeScript: "Закрыть учебный скрипт",
    scriptTitle: "Структура разговора",
    scriptSteps: [
      "Представиться как демо-оператор ZETA.",
      "Уточнить задачу без обещаний цены и наличия.",
      "Зафиксировать только локальный следующий шаг.",
    ],
    historyTitle: "История звонков",
    historyEmpty: "Реальных звонков нет. Этот блок показывает будущую структуру.",
  },
  tasks: {
    eyebrow: "06 / TASKS",
    title: "Задачи оператора",
    localOnlyNotice: "Отметки исчезнут после обновления страницы.",
    taskLabels: {
      [SALES_TASK_ID.CLARIFY_NEED]: "Уточнить потребность",
      [SALES_TASK_ID.VERIFY_COMMERCIAL_FACTS]: "Проверить цену и наличие",
      [SALES_TASK_ID.ALIGN_NEXT_STEP]: "Согласовать следующий шаг",
    },
  },
  operator: {
    eyebrow: "07 / OWNER",
    title: "Ответственный оператор",
    name: "Оператор Д.",
    shiftLabel: "Смена",
    shiftValue: "Демо-смена",
    statusLabel: "Статус",
    statusValue: "Только макет",
  },
};

const uzbekCopy: SalesCopy = {
  page: {
    eyebrow: "01 / SALES CONTROL",
    title: "Savdo markazi",
    intro:
      "Bo‘lajak CRM va koll-markaz uchun o‘quv ish zonasi. Barcha profillar va hodisalar xayoliy.",
    demoLabel: "Mahalliy demo ssenariy",
    demoNotice:
      "O‘zgarishlar faqat shu oynada qoladi: hech narsa yuborilmaydi, saqlanmaydi yoki sinxronlanmaydi.",
    resetDemo: "Demoni tiklash",
    localChangeAnnouncement: "Demo: o‘zgarish saqlanmadi.",
    caseSelectionAnnouncement: "Xayoliy demo murojaat ochildi",
    filtersResetAnnouncement: "Demo filtrlari tozalandi.",
  },
  queue: {
    eyebrow: "01 / INBOX",
    title: "Yangi murojaatlar",
    searchLabel: "Demo murojaatni qidirish",
    searchPlaceholder: "DEMO-ZT yoki mijoz",
    filterLabel: "Demo navbat kanallari",
    resultLabel: "ta maket murojaati",
    scenarioTimeLabel: "Ssenariy",
    selectedCaseLabel: "Tanlangan demo murojaat",
    emptyTitle: "Demo murojaatlar topilmadi",
    emptyText: "Qidiruvni o‘zgartiring yoki mahalliy filtrlarni tozalang.",
    clearFilters: "Filtrlarni tozalash",
    fixtureCountLabel: "Faqat xayoliy yozuvlar",
    filterLabels: {
      [SALES_CHANNEL_FILTER_ID.ALL]: "Barchasi",
      [SALES_CHANNEL_FILTER_ID.SITE]: "Sayt",
      [SALES_CHANNEL_FILTER_ID.IOS]: "iOS",
      [SALES_CHANNEL_FILTER_ID.ANDROID]: "Android",
    },
    channelLabels: {
      [SALES_CHANNEL_ID.SITE]: "Sayt · demo",
      [SALES_CHANNEL_ID.IOS]: "iOS · maket",
      [SALES_CHANNEL_ID.ANDROID]: "Android · maket",
    },
  },
  mobile: {
    navigationLabel: "Savdo markazi ish zonalari",
    panelLabels: {
      [SALES_MOBILE_PANEL_ID.QUEUE]: "Buyurtmalar",
      [SALES_MOBILE_PANEL_ID.CASE]: "Murojaat",
      [SALES_MOBILE_PANEL_ID.CALL]: "Qo‘ng‘iroq",
    },
  },
  customer: {
    eyebrow: "02 / CLIENT 360°",
    title: "Mijoz 360°",
    customerNamePrefix: "Mijoz",
    fictionalProfile: "Xayoliy profil",
    maskedPhoneLabel: "Telefon yashirilgan",
    regionLabel: "Hudud",
    regionValue: "Samarqand viloyati · demo",
    addressLabel: "Manzil",
    addressHidden: "Demoda yashirilgan",
    caseLabel: "Ssenariy",
    channelLabel: "Kanal",
  },
  product: {
    eyebrow: "03 / SAFE CATALOG",
    title: "Murojaat tarkibi",
    productLabel: "Mahsulot",
    quantityLabel: "Miqdor",
    priceLabel: "Narx",
    availabilityLabel: "Mavjudlik",
    verificationPending: "Tekshirilmoqda",
    commercialNotice:
      "Narx, mavjudlik, rezerv, yetkazib berish, to‘lov va yakun tasdiqlanmagan hamda demoda e’lon qilinmaydi.",
    missingProduct: "Pozitsiya xavfsiz demo katalogida yo‘q.",
  },
  timeline: {
    eyebrow: "04 / WORKFLOW",
    title: "Murojaat holati",
    localOnlyNotice:
      "Bosqichlar faqat interfeysni ko‘rsatish uchun almashtiriladi. Haqiqiy holat o‘zgarmaydi.",
    selectStepLabel: "Demo bosqichini ko‘rsatish",
    historyTitle: "Ssenariy tarixi",
    openedEvent: "Demo murojaat ochildi",
    previewedEvent: "Bosqich mahalliy ko‘rsatildi",
    stepLabels: {
      [SALES_TIMELINE_STEP_ID.NEW]: "Yangi",
      [SALES_TIMELINE_STEP_ID.CONTACT]: "Bog‘lanish",
      [SALES_TIMELINE_STEP_ID.REQUEST_CONFIRMATION]: "So‘rovni tasdiqlash",
      [SALES_TIMELINE_STEP_ID.AVAILABILITY_CHECK]: "Mavjudlikni tekshirish",
      [SALES_TIMELINE_STEP_ID.DELIVERY_ALIGNMENT]: "Yetkazishni kelishish",
      [SALES_TIMELINE_STEP_ID.COMPLETE]: "Yakunlash",
    },
  },
  call: {
    eyebrow: "05 / CALL DESK",
    title: "Koll-markaz",
    trainingLabel: "O‘quv ssenariysi",
    noRealCall: "Haqiqiy qo‘ng‘iroq amalga oshirilmaydi",
    openScript: "O‘quv skriptini ochish",
    closeScript: "O‘quv skriptini yopish",
    scriptTitle: "Suhbat tuzilishi",
    scriptSteps: [
      "O‘zini ZETA demo-operatori sifatida tanishtirish.",
      "Narx va mavjudlikni va’da qilmasdan ehtiyojni aniqlash.",
      "Faqat mahalliy keyingi qadamni belgilash.",
    ],
    historyTitle: "Qo‘ng‘iroqlar tarixi",
    historyEmpty: "Haqiqiy qo‘ng‘iroqlar yo‘q. Bu blok bo‘lajak tuzilmani ko‘rsatadi.",
  },
  tasks: {
    eyebrow: "06 / TASKS",
    title: "Operator vazifalari",
    localOnlyNotice: "Belgilar sahifa yangilanganda yo‘qoladi.",
    taskLabels: {
      [SALES_TASK_ID.CLARIFY_NEED]: "Ehtiyojni aniqlash",
      [SALES_TASK_ID.VERIFY_COMMERCIAL_FACTS]: "Narx va mavjudlikni tekshirish",
      [SALES_TASK_ID.ALIGN_NEXT_STEP]: "Keyingi qadamni kelishish",
    },
  },
  operator: {
    eyebrow: "07 / OWNER",
    title: "Mas’ul operator",
    name: "Operator D.",
    shiftLabel: "Smena",
    shiftValue: "Demo smena",
    statusLabel: "Holat",
    statusValue: "Faqat maket",
  },
};

export const salesCopy = {
  [localeCode.ru]: russianCopy,
  [localeCode.uz]: uzbekCopy,
} as const satisfies Record<Locale, SalesCopy>;

export function getSalesCopy(locale: Locale): SalesCopy {
  return salesCopy[locale];
}
