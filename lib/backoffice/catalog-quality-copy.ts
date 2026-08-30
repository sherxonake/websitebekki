import { localeCode, type Locale } from "@/i18n/config";

export interface CatalogQualityPageCopy {
  eyebrow: string;
  title: string;
  intro: string;
  backToOverview: string;
  openCatalog: string;
  readOnlyTitle: string;
  readOnlyText: string;
}

export interface CatalogQualityGateCopy {
  eyebrow: string;
  title: string;
  blockedStatus: string;
  reviewStatus: string;
  blockedRows: string;
  publishableRows: string;
  totalRows: string;
  gateExplanation: string;
  manufacturers: string;
  departments: string;
  categories: string;
}

export interface CatalogQualityPipelineCopy {
  eyebrow: string;
  title: string;
  intro: string;
  snapshotTitle: string;
  snapshotText: string;
  snapshotStatus: string;
  reviewTitle: string;
  reviewText: string;
  reviewStatus: string;
  evidenceTitle: string;
  evidenceText: string;
  evidenceStatus: string;
  publicationTitle: string;
  publicationText: string;
}

export interface CatalogQualityBreakdownCopy {
  eyebrow: string;
  title: string;
  intro: string;
  category: string;
  department: string;
  previewRows: string;
  publicationStatus: string;
  blocked: string;
  manufacturersTitle: string;
  departmentsTitle: string;
}

export interface CatalogQualityReferencesCopy {
  eyebrow: string;
  title: string;
  intro: string;
  model: string;
  safeReference: string;
  status: string;
}

export interface CatalogQualityActionsCopy {
  eyebrow: string;
  title: string;
  intro: string;
  firstTitle: string;
  firstText: string;
  secondTitle: string;
  secondText: string;
  thirdTitle: string;
  thirdText: string;
}

export interface CatalogQualityCopy {
  page: CatalogQualityPageCopy;
  gate: CatalogQualityGateCopy;
  pipeline: CatalogQualityPipelineCopy;
  breakdown: CatalogQualityBreakdownCopy;
  references: CatalogQualityReferencesCopy;
  actions: CatalogQualityActionsCopy;
}

const russianCopy: CatalogQualityCopy = {
  page: {
    eyebrow: "PIM / КОНТРОЛЬ КАЧЕСТВА",
    title: "Публикационный шлюз",
    intro: "Безопасный снимок каталога показывает только разрешённые поля предпросмотра. Здесь нет коммерческих условий, складских данных или сведений поставщиков.",
    backToOverview: "К обзору системы",
    openCatalog: "Открыть витрину",
    readOnlyTitle: "READ-ONLY DEMO",
    readOnlyText: "Ничего не изменяется, не сохраняется и не синхронизируется. Все показатели вычислены из безопасного снимка витрины.",
  },
  gate: {
    eyebrow: "01 / PUBLICATION GATE",
    title: "Шлюз закрыт",
    blockedStatus: "Заблокировано к публикации",
    reviewStatus: "Требуется повторная проверка",
    blockedRows: "Заблокировано",
    publishableRows: "Допущено",
    totalRows: "Всего в предпросмотре",
    gateExplanation: "Безопасный снимок содержит статус публикации, но не раскрывает причины блокировки. Причины нужно проверять в исходном PIM-контуре.",
    manufacturers: "Производители",
    departments: "Направления",
    categories: "Категории",
  },
  pipeline: {
    eyebrow: "02 / REVIEW PIPELINE",
    title: "Маршрут проверки",
    intro: "Этапы показывают, что можно подтвердить по текущему снимку, а что должно быть проверено вне этой демонстрации.",
    snapshotTitle: "Безопасный снимок",
    snapshotText: "Разрешённые поля предпросмотра загружены и пересчитаны на сервере.",
    snapshotStatus: "Снимок готов",
    reviewTitle: "Проверка карточек",
    reviewText: "Идентичность, тексты и классификация требуют работы в исходном контуре.",
    reviewStatus: "Ожидает проверки",
    evidenceTitle: "Подтверждающие данные",
    evidenceText: "Коммерческие и исходные доказательства намеренно отсутствуют в безопасном снимке.",
    evidenceStatus: "Вне предпросмотра",
    publicationTitle: "Решение шлюза",
    publicationText: "Публикация остаётся закрытой, пока каждая карточка имеет блокирующий статус.",
  },
  breakdown: {
    eyebrow: "03 / BLOCKED MATRIX",
    title: "Блокировки по категориям",
    intro: "Таблица группирует только безопасные статусы. Она не придумывает причины и не подменяет исходную очередь ревью.",
    category: "Категория",
    department: "Направление",
    previewRows: "Строки",
    publicationStatus: "Статус",
    blocked: "Заблокировано",
    manufacturersTitle: "По производителям",
    departmentsTitle: "По направлениям",
  },
  references: {
    eyebrow: "04 / SAFE REFERENCES",
    title: "Репрезентативные модели",
    intro: "Только безопасные идентификаторы, производитель, модель и классификация — без коммерческих или исходных полей.",
    model: "Модель",
    safeReference: "Безопасный ID",
    status: "Заблокировано",
  },
  actions: {
    eyebrow: "05 / NEXT ACTIONS",
    title: "Что делать дальше",
    intro: "Эти действия выполняются в будущем рабочем PIM, а не на этой read-only странице.",
    firstTitle: "Открыть исходную очередь",
    firstText: "Найти карточку по безопасному ID и изучить реальные причины блокировки в защищённом рабочем контуре.",
    secondTitle: "Подтвердить доказательства",
    secondText: "Назначенные сотрудники проверяют идентичность, классификацию, контент и разрешённые коммерческие основания.",
    thirdTitle: "Повторить публикационный шлюз",
    thirdText: "После утверждений пересобрать безопасный снимок и принять только результат автоматической проверки.",
  },
};

const uzbekCopy: CatalogQualityCopy = {
  page: {
    eyebrow: "PIM / SIFAT NAZORATI",
    title: "Nashr darvozasi",
    intro: "Katalogning xavfsiz ko‘rinish nusxasi faqat ruxsat etilgan ko‘rib chiqish maydonlarini ko‘rsatadi. Bu yerda tijorat shartlari, ombor ma’lumotlari yoki yetkazib beruvchi tafsilotlari yo‘q.",
    backToOverview: "Tizim ko‘rinishiga qaytish",
    openCatalog: "Vitrinani ochish",
    readOnlyTitle: "READ-ONLY DEMO",
    readOnlyText: "Hech narsa o‘zgartirilmaydi, saqlanmaydi yoki sinxronlanmaydi. Barcha ko‘rsatkichlar vitrinaning xavfsiz nusxasidan hisoblangan.",
  },
  gate: {
    eyebrow: "01 / PUBLICATION GATE",
    title: "Darvoza yopiq",
    blockedStatus: "Nashrga chiqarish bloklangan",
    reviewStatus: "Qayta tekshiruv talab etiladi",
    blockedRows: "Bloklangan",
    publishableRows: "Ruxsat berilgan",
    totalRows: "Ko‘rib chiqishdagi jami",
    gateExplanation: "Xavfsiz nusxa nashr holatini saqlaydi, ammo blok sabablari oshkor qilinmaydi. Sabablar asosiy PIM konturida tekshirilishi kerak.",
    manufacturers: "Ishlab chiqaruvchilar",
    departments: "Yo‘nalishlar",
    categories: "Kategoriyalar",
  },
  pipeline: {
    eyebrow: "02 / REVIEW PIPELINE",
    title: "Tekshiruv yo‘nalishi",
    intro: "Bosqichlar joriy nusxada nimani tasdiqlash mumkinligini va demo tashqarisida nimani tekshirish kerakligini ko‘rsatadi.",
    snapshotTitle: "Xavfsiz nusxa",
    snapshotText: "Ruxsat etilgan ko‘rib chiqish maydonlari serverda yuklandi va qayta hisoblandi.",
    snapshotStatus: "Nusxa tayyor",
    reviewTitle: "Kartochkalarni tekshirish",
    reviewText: "Identifikatsiya, matn va tasnif asosiy konturda ko‘rib chiqilishi kerak.",
    reviewStatus: "Tekshiruv kutilmoqda",
    evidenceTitle: "Tasdiqlovchi ma’lumotlar",
    evidenceText: "Tijorat va manba dalillari xavfsiz nusxaga ataylab kiritilmagan.",
    evidenceStatus: "Ko‘rib chiqishdan tashqarida",
    publicationTitle: "Darvoza qarori",
    publicationText: "Har bir kartochkada bloklovchi holat bor ekan, nashr yopiq qoladi.",
  },
  breakdown: {
    eyebrow: "03 / BLOCKED MATRIX",
    title: "Kategoriyalar bo‘yicha bloklar",
    intro: "Jadval faqat xavfsiz holatlarni guruhlaydi. U sabablarni o‘ylab topmaydi va asosiy tekshiruv navbatini almashtirmaydi.",
    category: "Kategoriya",
    department: "Yo‘nalish",
    previewRows: "Qatorlar",
    publicationStatus: "Holat",
    blocked: "Bloklangan",
    manufacturersTitle: "Ishlab chiqaruvchilar bo‘yicha",
    departmentsTitle: "Yo‘nalishlar bo‘yicha",
  },
  references: {
    eyebrow: "04 / SAFE REFERENCES",
    title: "Namunaviy modellar",
    intro: "Faqat xavfsiz identifikatorlar, ishlab chiqaruvchi, model va tasnif — tijorat yoki manba maydonlarisiz.",
    model: "Model",
    safeReference: "Xavfsiz ID",
    status: "Bloklangan",
  },
  actions: {
    eyebrow: "05 / NEXT ACTIONS",
    title: "Keyingi ishlar",
    intro: "Bu ishlar ushbu read-only sahifada emas, kelajakdagi ishchi PIM tizimida bajariladi.",
    firstTitle: "Asosiy navbatni ochish",
    firstText: "Kartochkani xavfsiz ID orqali topib, himoyalangan ishchi konturda haqiqiy blok sabablarini o‘rganish.",
    secondTitle: "Dalillarni tasdiqlash",
    secondText: "Tayinlangan xodimlar identifikatsiya, tasnif, kontent va ruxsat etilgan tijorat asoslarini tekshiradi.",
    thirdTitle: "Nashr darvozasini qayta ishga tushirish",
    thirdText: "Tasdiqlardan keyin xavfsiz nusxani qayta yig‘ish va faqat avtomatik tekshiruv natijasini qabul qilish.",
  },
};

export const catalogQualityCopy = {
  [localeCode.ru]: russianCopy,
  [localeCode.uz]: uzbekCopy,
} as const satisfies Record<Locale, CatalogQualityCopy>;

export function getCatalogQualityCopy(locale: Locale): CatalogQualityCopy {
  return catalogQualityCopy[locale];
}
