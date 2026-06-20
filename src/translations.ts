import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "kg" | "ru" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const translations: Record<Language, Record<string, string>> = {
  kg: {
    // Header & Navigation
    logoTitle: "ЧАЧ ТАРАЧ ЗАМАНБАП",
    logoSubtitle: "САНАРИПТИК САЛОН КҮЗГҮСҮ",
    promoBanner: "ЖАНЫ ТЕХНОЛОГИЯ: Убактыңызды коротпой, чачыңызды биздин Санарип күзгүдөн кийгизип байкап көрүңүз!",
    tabMirror: "Виртуалдык Күзгү",
    tabAi: "AI Кеңешчи",
    tabCatalog: "Каталог",
    tabBooking: "Онлайн Брондоо",
    tabTeam: "Биздин Мастерлер",
    tabMap: "Карта & Дарек",

    // Hero Section
    heroBadge: "Биринчи Кийгизип Көрүп, Анан Брондоңуз!",
    heroTitle: "ӨЗҮҢҮЗДҮН ПРИЧЕСКАҢЫЗДЫ ТААНЫҢЫЗ",
    heroDesc: "Чачыңызды кыркуудан мурун анын сизге кандай жарашаарын Санарип Күзгүдөн текшериңиз. Камераны күйгүзүп селфи кылыңыз, каалаган чач жасалгасын, чач боёк өңдөрүн тандап, секундада жыйынтыгын көрүңүз!",
    heroBtnMirror: "Санарип күзгүгө өтүү",
    heroBtnAi: "Жасалма Интеллектен кеңеш алуу",
    directContact: "Түз байланышуу:",
    whatsappWrite: "WhatsApp Жазуу",
    instagramPage: "Instagram Баракча",
    callUs: "Чалуу",

    // Mirror Stage title
    mirrorTitle: "ВИРТУАЛДЫК СУНУШТООЧУ КҮЗГҮ СИМУЛЯТОРУ",
    mirrorSubtitle: "Сизге жарашкан эң сонун чач кыркуу стилин таап алыңыз",

    // Sidebar & Footer
    footerAddressTitle: "Биздин дарек",
    footerPhoneTitle: "Телефон",
    footerHoursTitle: "Иштөө убактысы",
    footerCopyright: "© 2026 ЧАЧ ТАРАЧ ЗАМАНБАП. Бардык укуктар корголгон. Куралган Кыргызстан.",
    footerMadeWith: "Кылдаттык менен жасалды",
    addressShort: "Бишкек ш., 7-микрорайон, 2-үй (Космопарктын тушунда)",
    addressDetails: "Бишкек ш., 7-микрорайон, 2-үй (Сухэ-Батор / Юнусалиев көчөлөрүнүн кесилишине жакын, Космопарктын тушунда)",
    workingHoursVal: "Күнүгө 09:00 - 21:00",
    floatingContactLabel: "Бизге жазылыңыз:",

    // Salon Map Section
    mapTitle: "ИНТЕР-АКТИВДҮҮ 2ГИС КАРТАСЫ",
    mapSubtitle: "2ГИС жардамы менен салонду таап, өзүңүзгө эң ыңгайлуу маршрут чийиңиз",
    mapBrandTitle: "ЧАЧ ТАРАЧ ЗАМАНБАП",
    mapAddressLabel: "Биздин негизги дарек:",
    mapRoutePrompt: "Бишкектин чоң чекиттеринен маршрут куруу:",
    mapRouteNone: "Маршрутсуз (Түз салондун орду)",
    mapRouteReady: "2ГИС Маршруту даяр!",
    mapRouteDesc: "Тандалган чекиттен биздин чач тарачка чейинки жолду 2ГИС Карталарынан толук көрүп, GPS навигаторду баштоо үчүн төмөнкү баскычты басыңыз:",
    mapBtnStart: "2ГИСтен Маршрутту Баштоо",
    mapDirectLinks: "Түз навигатор шилтемелер:",
    mapBtnCard: "2ГИС Карта",
    mapBtnDraw: "Маршрут чийүү",
    mapInstruction: "2ГИС аркылуу биздин салонду оңой таба аласыз. Карта толугу менен интерактивдүү - чоңойтуп же кичирейтип колдонсоңуз болот.",

    // AI Assistant
    aiTitle: "ЖАСАЛМА ИНТЕЛЛЕКТ МЕНЕН СҮЙЛӨШҮҮ",
    aiSubtitle: "Чач жасалгаңыздын түрүн, жүзүңүздүн формасын айтып бериңиз, биз сунуштайбыз!",
    aiPlaceholder: "Мисалы: Менин бет формам сүйрү, мага кандай чач жасалгасы жарашат?",
    aiBtnSend: "Кеңеш суроо",
    aiThinking: "AI ойлонуп жатат...",
    aiApplyStyle: "Чачты кийгизип байкоо",

    // Catalog
    catalogTitle: "ЧАЧ ЖАСАЛГА КАТАЛОГУ",
    catalogSubtitle: "Биздин салондо эң популярдуу жана сунушталган чач кыркуу стилдери",
    catAll: "Бардыгы",
    catMen: "Эркектер үчүн",
    catWomen: "Аялдар үчүн",
    catCreative: "Креативдүү",
    catTryOnBtn: "Күзгүдө кийгизип көрүү",
    catSelected: "Тандалды",

    // Booking Section
    bookingTitle: "ОНЛАЙН ЖАЗЫЛУУ СИСТЕМАСЫ",
    bookingSubtitle: "Бир нече кадамда чач тарачка кезекке жазылып, убактыңызды сактаңыз",
    bookStep1: "1. Кызмат көрсөтүү",
    bookStep2: "2. Мастерди тандоо",
    bookStep3: "3. Күн жана убакыт",
    bookStep4: "4. Брондоону бүтүрүү",
    bookDuration: "убактысы",
    bookAnyBarber: "Каалаган бош мастер",
    bookSelectedDate: "Тандалган күн:",
    bookNamePlaceholder: "Сиздин атыңыз",
    bookPhonePlaceholder: "Телефон номериңиз",
    bookNotesPlaceholder: "Мастерге каалоолоруңуз же кошумча суроолор...",
    bookBtnFinish: "Брондоону тастыктоо",
    bookSuccessTitle: "СИЗ ИЙГИЛИКТҮҮ ЖАЗЫЛДЫҢЫЗ!",
    bookTicketCode: "Санарип билет номериңиз:",
    bookTicketNotice: "Сураныч, ушул санарип билетти салонго келгенде экрандан көрсөтүңүз же кодду айтыңыз.",
    bookBtnNew: "Жаңы жазылуу куруу",

    // Barber Team
    teamTitle: "КЕСИПТИК ЧАЧ ТАРАЧТАР КУРАМЫ",
    teamSubtitle: "Биздин тажрыйбалуу, өз ишинин чеберлери менен таанышыңыз",
    teamExperience: "иш тажрыйбасы",
    teamSpecialities: "Өзгөчөлүктөрү:",
    teamReviews: "пикирлер",
    teamFocusMen: "Эркек балдар мастер",
    teamFocusWomen: "Кыз-келиндер мастер",
    teamFocusAll: "Универсал мастер"
  },
  ru: {
    // Header & Navigation
    logoTitle: "ЧАЧ ТАРАЧ ЗАМАНБАП",
    logoSubtitle: "ЦИФРОВОЕ ЗЕРКАЛО САЛОНА",
    promoBanner: "НОВАЯ ТЕХНОЛОГИЯ: Не теряйте время, примерьте прически прямо сейчас в нашем Умном Зеркале!",
    tabMirror: "Виртуальное Зеркало",
    tabAi: "AI Консультант",
    tabCatalog: "Каталог причесок",
    tabBooking: "Онлайн Запись",
    tabTeam: "Наши Мастера",
    tabMap: "Карта и Адрес",

    // Hero Section
    heroBadge: "Сначала примерьте, потом бронируйте!",
    heroTitle: "НАЙДИТЕ СВОЙ ИДЕАЛЬНЫЙ СТИЛЬ",
    heroDesc: "Перед тем как стричься, проверьте в цифровом зеркале, как это будет смотреться на вас. Включите камеру или загрузите селфи, выбирайте прически и цвета волос — результат за секунду!",
    heroBtnMirror: "Перейти к зеркалу",
    heroBtnAi: "Консультация с ИИ",
    directContact: "Прямая связь:",
    whatsappWrite: "Написать в WhatsApp",
    instagramPage: "Инстаграм страница",
    callUs: "Позвонить",

    // Mirror Stage title
    mirrorTitle: "ВИРТУАЛЬНЫЙ СИМУЛЯТОР ПРИМЕРКИ ПРИЧЕСОК",
    mirrorSubtitle: "Найдите наиболее подходящий стиль стрижки для формы вашего лица",

    // Sidebar & Footer
    footerAddressTitle: "Наш адрес",
    footerPhoneTitle: "Телефон",
    footerHoursTitle: "Рабочие часы",
    footerCopyright: "© 2026 ЧАЧ ТАРАЧ ЗАМАНБАП. Все права защищены. Сделано в Кыргызстане.",
    footerMadeWith: "Сделано с любовью",
    addressShort: "Бишкек, 7-й микрорайон, д. 2 (напротив Космопарка)",
    addressDetails: "Бишкек, 7-й микрорайон, дом 2 (рядом с перекрестком ул. Сухэ-Батора / Юнусалиева, напротив Космопарка)",
    workingHoursVal: "Ежедневно 09:00 - 21:00",
    floatingContactLabel: "Связаться с нами:",

    // Salon Map Section
    mapTitle: "ИНТЕРАКТИВНАЯ КАРТА 2ГИС",
    mapSubtitle: "Найдите салон на карте 2ГИС и постройте самый удобный маршрут",
    mapBrandTitle: "ЧАЧ ТАРАЧ ЗАМАНБАП",
    mapAddressLabel: "Наш основной адрес:",
    mapRoutePrompt: "Построить маршрут от крупных ориентиров Бишкека:",
    mapRouteNone: "Без маршрута (показать салон)",
    mapRouteReady: "Маршрут в 2ГИС готов!",
    mapRouteDesc: "Нажмите кнопку ниже, чтобы открыть полный маршрут и запустить навигатор в приложении 2ГИС:",
    mapBtnStart: "Открыть маршрут в 2ГИС",
    mapDirectLinks: "Прямые ссылки навигатора:",
    mapBtnCard: "Карта 2ГИС",
    mapBtnDraw: "Проложить путь",
    mapInstruction: "Вы можете легко найти наш салон через 2ГИС. Карта полностью интерактивна - можно приближать, отдалять и перемещать.",

    // AI Assistant
    aiTitle: "ДИАЛОГ С ИСКУССТВЕННЫМ ИНТЕЛЛЕКТОМ",
    aiSubtitle: "Опишите желаемую прическу или форму лица, и ИИ подберет идеальный вариант!",
    aiPlaceholder: "Например: У меня овальное лицо, какая стрижка мне больше всего подойдет?",
    aiBtnSend: "Получить совет",
    aiThinking: "ИИ подбирает варианты...",
    aiApplyStyle: "Примерить эту прическу",

    // Catalog
    catalogTitle: "КАТАЛОГ ПРИЧЕСОК",
    catalogSubtitle: "Самые популярные и рекомендуемые стили стрижек в нашем салоне",
    catAll: "Все",
    catMen: "Мужские",
    catWomen: "Женские",
    catCreative: "Креативные",
    catTryOnBtn: "Примерить в зеркале",
    catSelected: "Выбрано",

    // Booking Section
    bookingTitle: "ОНЛАЙН СИСТЕМА БРОНИРОВАНИЯ",
    bookingSubtitle: "Запишитесь к мастеру в несколько простых шагов и сэкономьте свое время",
    bookStep1: "1. Выбор услуги",
    bookStep2: "2. Выбор мастера",
    bookStep3: "3. Дата и время",
    bookStep4: "4. Подтверждение",
    bookDuration: "длительность",
    bookAnyBarber: "Любой свободный мастер",
    bookSelectedDate: "Выбранная дата:",
    bookNamePlaceholder: "Ваше имя",
    bookPhonePlaceholder: "Ваш номер телефона",
    bookNotesPlaceholder: "Ваши пожелания мастеру или примечания...",
    bookBtnFinish: "Подтвердить запись",
    bookSuccessTitle: "ВЫ УСПЕШНО ЗАПИСАНЫ!",
    bookTicketCode: "Номер вашего цифрового билета:",
    bookTicketNotice: "Пожалуйста, предъявите этот цифровой билет при посещении салона или назовите код.",
    bookBtnNew: "Сделать новую запись",

    // Barber Team
    teamTitle: "ПРОФЕССИОНАЛЬНАЯ КОМАНДА МАСТЕРОВ",
    teamSubtitle: "Познакомьтесь с нашими опытными барберами и стилистами",
    teamExperience: "опыт работы",
    teamSpecialities: "Специализация:",
    teamReviews: "отзывов",
    teamFocusMen: "Мужской мастер",
    teamFocusWomen: "Женский мастер",
    teamFocusAll: "Универсальный мастер"
  },
  en: {
    // Header & Navigation
    logoTitle: "ЧАЧ ТАРАЧ ЗАМАНБАП",
    logoSubtitle: "SALON DIGITAL MIRROR",
    promoBanner: "NEW TECH: Don't guess! Try styles on instantly in our virtual Digital Mirror before booking!",
    tabMirror: "Virtual Mirror",
    tabAi: "AI Advisor",
    tabCatalog: "Hair Catalog",
    tabBooking: "Online Booking",
    tabTeam: "Our Staff",
    tabMap: "Map & Address",

    // Hero Section
    heroBadge: "Try It On Virtually first, then book your slot!",
    heroTitle: "DISCOVER YOUR PERFECT HAIRSTYLE",
    heroDesc: "Check how a hairstyle fits your face in our smart Digital Mirror before your appointment. Turn on your camera or upload a photo, select hairstyles and hair colors, and see the results instantly!",
    heroBtnMirror: "Go to Digital Mirror",
    heroBtnAi: "Get AI Consultation",
    directContact: "Direct lines:",
    whatsappWrite: "WhatsApp Chat",
    instagramPage: "Instagram Page",
    callUs: "Call Us",

    // Mirror Stage title
    mirrorTitle: "VIRTUAL HAIRSTYLE TRY-ON EMULATOR",
    mirrorSubtitle: "Find the most outstanding haircut style matched to your face",

    // Sidebar & Footer
    footerAddressTitle: "Our Address",
    footerPhoneTitle: "Phone Line",
    footerHoursTitle: "Working Hours",
    footerCopyright: "© 2026 ЧАЧ ТАРАЧ ЗАМАНБАП. All rights reserved. Built in Kyrgyzstan.",
    footerMadeWith: "Crafted with passion",
    addressShort: "Bishkek, 7th microdistrict, house 2 (opposite Cosmopark)",
    addressDetails: "Bishkek, 7th microdistrict, house 2 (near Sukhe-Bator / Yunusaliev intersection, across from Cosmopark)",
    workingHoursVal: "Daily 09:00 AM - 09:00 PM",
    floatingContactLabel: "Contact us:",

    // Salon Map Section
    mapTitle: "INTERACTIVE 2GIS MAP",
    mapSubtitle: "Find our salon on the map and build the most optical driving directions",
    mapBrandTitle: "ЧАЧ ТАРАЧ ЗАМАНБАП",
    mapAddressLabel: "Our Main Address:",
    mapRoutePrompt: "Get directions from Bishkek's major landmarks:",
    mapRouteNone: "Without route (Just pin on map)",
    mapRouteReady: "2GIS Route is ready!",
    mapRouteDesc: "Press the button below to view full driving directions and launch GPS navigator in 2GIS Map app:",
    mapBtnStart: "Open Route in 2GIS",
    mapDirectLinks: "Direct navigator links:",
    mapBtnCard: "2GIS Map Pin",
    mapBtnDraw: "Build Directions",
    mapInstruction: "You can easily locate our salon via 2GIS. The map widget is fully interactive - zoom and pan freely.",

    // AI Assistant
    aiTitle: "CONVERSATION WITH ARTIFICIAL INTELLIGENCE",
    aiSubtitle: "State your hair preferences or face structure, and let AI reveal your styles!",
    aiPlaceholder: "Example: I have an oblong face, what type of fade would highlight my features?",
    aiBtnSend: "Ask AI Specialist",
    aiThinking: "AI is analyzing options...",
    aiApplyStyle: "Try this style in mirror",

    // Catalog
    catalogTitle: "HAIRSTYLE CATALOG",
    catalogSubtitle: "Most trending and recommended hair textures and cuts in our salon",
    catAll: "All Styles",
    catMen: "Men's Cuts",
    catWomen: "Women's Cuts",
    catCreative: "Creative Styles",
    catTryOnBtn: "Try On in Mirror",
    catSelected: "Selected",

    // Booking Section
    bookingTitle: "ONLINE BOOKING SYSTEM",
    bookingSubtitle: "Schedule your hair appointment in minutes and avoid waiting lines",
    bookStep1: "1. Select services",
    bookStep2: "2. Assign stylist",
    bookStep3: "3. Date & Time",
    bookStep4: "4. Confirmation",
    bookDuration: "duration",
    bookAnyBarber: "Any available stylist",
    bookSelectedDate: "Selected Date:",
    bookNamePlaceholder: "Your full name",
    bookPhonePlaceholder: "Your active phone number",
    bookNotesPlaceholder: "Any custom request or remarks for the master...",
    bookBtnFinish: "Confirm Apppointment",
    bookSuccessTitle: "APPOINTMENT CONFIRMED SUCCESSFULLY!",
    bookTicketCode: "Your digital ticket number:",
    bookTicketNotice: "Please show this digital ticket screen or state the code when you arrive at the salon.",
    bookBtnNew: "Perform another booking",

    // Barber Team
    teamTitle: "OUR TEAM OF ELITE STYLISTS",
    teamSubtitle: "Get to know our highly-trained and certified barbers",
    teamExperience: "experience",
    teamSpecialities: "Specialities:",
    teamReviews: "reviews",
    teamFocusMen: "Men's Specialist",
    teamFocusWomen: "Women's Specialist",
    teamFocusAll: "Master Stylist"
  }
};

const LanguageContext = createContext<LanguageContextType>({
  language: "kg",
  setLanguage: () => {},
  t: () => ""
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("salon_language");
    return (saved as Language) || "kg";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("salon_language", lang);
  };

  const t = (key: string): string => {
    const group = translations[language];
    if (group && group[key]) {
      return group[key];
    }
    // Fallback to Kyrgyz translation
    return translations["kg"][key] || key;
  };

  return React.createElement(
    LanguageContext.Provider,
    { value: { language, setLanguage, t } },
    children
  );
};

export const useLanguage = () => useContext(LanguageContext);
