import { Language } from "./translations";

interface TransItem {
  name: string;
  description?: string;
  perfectWith?: string;
  difficulty?: string;
  role?: string;
  specialities?: string[];
  experience?: string;
  duration?: string;
}

const HAIRSTYLES_MAP: Record<string, Record<Language, TransItem>> = {
  "h-fade": {
    kg: {
      name: "Фейд (Fade)",
      description: "Заманбап жана өтө саркеч кыркуу. Төмөнкү бөлүгү териге чейин тазаланып, өйдө жагы сызыктуу узарып кетет. Спорттук жана бизнес жашоого идеалдуу.",
      perfectWith: "Сызыктуу Сакал (Beard Lineup)",
      difficulty: "Жөнөкөй"
    },
    ru: {
      name: "Фейд (Fade)",
      description: "Современная и стильная стрижка. Нижняя часть выстригается близко к коже с плавным переходом к верхней длине. Идеально для спортивного и делового стиля.",
      perfectWith: "Четкий контур бороды (Beard Lineup)",
      difficulty: "Простой"
    },
    en: {
      name: "Classic Fade",
      description: "A modern and sleek haircut. The bottom part transitions smoothly down to the skin, while the top scales up elegantly. Great for both active and business lifestyles.",
      perfectWith: "Beard Lineup",
      difficulty: "Easy"
    }
  },
  "h-undercut": {
    kg: {
      name: "Андеркат (Undercut)",
      description: "Чеке жана капталдары кыскаланып, үстүңкү узун чачтар артка же капталга көлөмдүү таралат. Күчтүү мүнөздү баса белгилейт.",
      perfectWith: "Чач помадасы (Pomade)",
      difficulty: "Орто"
    },
    ru: {
      name: "Андеркат (Undercut)",
      description: "Виски и затылок выбриваются коротко, а верхняя длинная часть укладывается назад или набок. Выражает решительный мужской характер.",
      perfectWith: "Помада для укладки (Pomade)",
      difficulty: "Средний"
    },
    en: {
      name: "Heritage Undercut",
      description: "Sides and back are shaved short, leaving long hair on top styled back or parted. Accents strong masculine expression and character.",
      perfectWith: "Styling Pomade",
      difficulty: "Medium"
    }
  },
  "h-curly-men": {
    kg: {
      name: "Тармал Үстү (Curly Top)",
      description: "Баян табигый же атайын жасалган тармал чачы бар мырзаларга сунушталат. Жаш, эркин жана романтикалык көчө маанайын чагылдырат.",
      perfectWith: "Нымдаштыруучу крем (Curl Cream)",
      difficulty: "Татаал"
    },
    ru: {
      name: "Кудрявый топ (Curly Top)",
      description: "Рекомендуется мужчинам с вьющимися или кудрявыми волосами. Выражает непринужденный, свободный и романтичный уличный стиль.",
      perfectWith: "Увлажняющий крем (Curl Cream)",
      difficulty: "Сложный"
    },
    en: {
      name: "Curly Top Fade",
      description: "Designed for gentlemen with naturally curly hair. Expresses a confident, youthful, and free-spirited street style.",
      perfectWith: "Curl Hydration Cream",
      difficulty: "Hard"
    }
  },
  "h-classic-part": {
    kg: {
      name: "Каптал Таралуу",
      description: "Түбөлүктүү классика! Коомдук ишмерлерге, жолугушууларга жана күнүмдүк расмий кийинүүгө эң сонун дал келет. Оңой башкарылат.",
      perfectWith: "Классикалык тарак (Brush)",
      difficulty: "Жөнөкөй"
    },
    ru: {
      name: "Классический пробор",
      description: "Вне времени! Прекрасно подходит для официальных встреч, офисного стиля и повседневного классического дресс-кода. Легко укладывается.",
      perfectWith: "Классическая расческа (Brush)",
      difficulty: "Простой"
    },
    en: {
      name: "Classic Side Part",
      description: "Timeless gentlemen classic. Fits official meetings and formal events perfectly. Easily managed and styled.",
      perfectWith: "Traditional Hair Brush",
      difficulty: "Easy"
    }
  },
  "h-crop": {
    kg: {
      name: "Текстураланган Кроп",
      description: "Маңдай жагы түз кыркылып, үстү даана текстураланган кыска жасалга. Минимализмди жана заманбап европалык моданы сүйгөндөргө.",
      perfectWith: "Кургак пудра текстуратор",
      difficulty: "Жөнөкөй"
    },
    ru: {
      name: "Текстурированный кроп",
      description: "Короткая ровная челка переходит в структурированную верхнюю текстуру. Для ценителей европейского минимализма и урбана.",
      perfectWith: "Пудра для текстуры",
      difficulty: "Простой"
    },
    en: {
      name: "Textured Crop",
      description: "Features a blunt fringe with highly textured short layers on top. Ideal for lovers of urban minimalism and active lifestyle.",
      perfectWith: "Matte Texture Powder",
      difficulty: "Easy"
    }
  },
  "h-bob": {
    kg: {
      name: "Сүрмө Боб (Sleek Bob)",
      description: "Айымдардын эң заманбап кыска жана түз кыркылган чачы. Жаак сызыгына басым жасап, жүздү визуалдуу абдан кооз көрсөтөт.",
      perfectWith: "Үтүк (Hair Straightener)",
      difficulty: "Орто"
    },
    ru: {
      name: "Гладкий боб (Sleek Bob)",
      description: "Современное ровное каре средней длины. Акцентирует внимание на скулах и шее, делает форму лица свежей и утонченной.",
      perfectWith: "Утюжок для волос",
      difficulty: "Средний"
    },
    en: {
      name: "Sleek Bob Cut",
      description: "A highly demanded short flat female haircut. Emphasizes jawlines, making facial contours look youthfully elegant and fresh.",
      perfectWith: "Flat Iron Straightener",
      difficulty: "Medium"
    }
  },
  "h-long-waves": {
    kg: {
      name: "Узун Толкундуу Шамал",
      description: "Узун чачтагы кооз каскаддык толкундар. Көлөмдүү, салтанаттуу жана күнүмдүк жумушта да назик сулуулукту толук ачып берет.",
      perfectWith: "Көлөм берүүчү мусс (Mousse)",
      difficulty: "Татаал"
    },
    ru: {
      name: "Длинные объемные волны",
      description: "Выразительные каскадные волны на длинных волосах. Создают нарядный, пышный объем и подчеркивают мягкую и нежную эстетику.",
      perfectWith: "Мусс для объема (Mousse)",
      difficulty: "Сложный"
    },
    en: {
      name: "Long Volume Waves",
      description: "Stately cascading wave flows on long hair. Volumizing, stately, and highlighting fine natural femininity and elegancy.",
      perfectWith: "Volumizing Hair Mousse",
      difficulty: "Hard"
    }
  },
  "h-pixie": {
    kg: {
      name: "Өткүр Пикси (Pixie Crop)",
      description: "Бурчтуу, тайманбас жана абдан креативдүү кыска чач үлгүсү. Күтүүсү өтө оңой, жууган соң 2 мүнөттө өз формасын кармайт.",
      perfectWith: "Чач воск/мом (Wax)",
      difficulty: "Жөнөкөй"
    },
    ru: {
      name: "Ультра-пикси (Pixie Crop)",
      description: "Смелая, короткая, дерзкая стрижка для уверенных в себе. Проста в повседневном уходе, укладывается буквально за пару движений.",
      perfectWith: "Воск-гель для волос (Wax)",
      difficulty: "Простой"
    },
    en: {
      name: "Bold Pixie Crop",
      description: "A confident, edgy, and creative short women haircut. Extremely easy to maintain, styles in just 2 minutes after washing.",
      perfectWith: "Shaping Hair Wax",
      difficulty: "Easy"
    }
  },
  "h-curtain-bangs": {
    kg: {
      name: "Орто Бөлүнгөн Каскад",
      description: "Бетти кучактап турган орто чекеден эки тарапка бөлүнгөн узун кекүл чачтар. Жумшак жана романтикалык маанай тартуулайт.",
      perfectWith: "Тегерек тарак (Round Brush)",
      difficulty: "Орто"
    },
    ru: {
      name: "Каскад с челкой-шторкой",
      description: "Длинные симметричные челки, деликатно обрамляющие контуры лица. Создает романтичный, легкий и элегантный французский флёр.",
      perfectWith: "Круглая щетка (Round Brush)",
      difficulty: "Средний"
    },
    en: {
      name: "Curtain Bangs Cascade",
      description: "Flattering, face-framing long bangs parted down the middle. Combines soft romantic layers with effortless French aesthetics.",
      perfectWith: "Round Styling Brush",
      difficulty: "Medium"
    }
  }
};

const BARBERS_MAP: Record<string, Record<Language, TransItem>> = {
  "b-asan": {
    kg: {
      name: "Асан Барбер",
      role: "Башкы Барбер & Сакал Стилисти",
      experience: "7 жыл"
    },
    ru: {
      name: "Асан Барбер",
      role: "Шеф-Барбер и Модельер Бороды",
      experience: "7 лет"
    },
    en: {
      name: "Barber Asan",
      role: "Head Barber & Custom Beard Stylist",
      experience: "7 years"
    }
  },
  "b-bermet": {
    kg: {
      name: "Бермет Кесипкөй",
      role: "Арт-директор & Түс боюнча адис (Colorist)",
      experience: "9 жыл"
    },
    ru: {
      name: "Бермет Кесипкөй",
      role: "Арт-директор и ведущий Колорист",
      experience: "9 лет"
    },
    en: {
      name: "Colorist Bermet",
      role: "Art Director & Creative Color Specialist",
      experience: "9 years"
    }
  },
  "b-kanat": {
    kg: {
      name: "Канат Уста",
      role: "Улук Кадр Классик Стилисти",
      experience: "6 жыл"
    },
    ru: {
      name: "Канат Уста",
      role: "Старший классический Стилист",
      experience: "6 лет"
    },
    en: {
      name: "Stylist Kanat",
      role: "Senior Classical Men's Hair Cutter",
      experience: "6 years"
    }
  },
  "b-aisuluu": {
    kg: {
      name: "Айсулуу Чач Стилисти",
      role: "SPA Күтүү жана Каскад Адиси",
      experience: "5 жыл"
    },
    ru: {
      name: "Айсулуу Стилист",
      role: "Специалист по SPA-уходу и каскадам",
      experience: "5 лет"
    },
    en: {
      name: "Stylist Aisuluu",
      role: "Cascade Hair Designer & SPA Therapist",
      experience: "5 years"
    }
  }
};

const SERVICES_MAP: Record<string, Record<Language, TransItem>> = {
  "s-men-cut": {
    kg: {
      name: "Мырзаларга профессионал чач кыркуу",
      duration: "40 мүн",
      description: "Классикалык же заманбап (Фейд, Кроп), жуу жана атайын помада же кургак пудра менен жасалгалоо."
    },
    ru: {
      name: "Мужская стрижка премиум-класса",
      duration: "40 мин",
      description: "Классические или урбан стрижки (фэйд, кроп), мытье головы, уходовые средства и фиксация матовой пудрой или помадой."
    },
    en: {
      name: "Gentlemen Classical Dry Cut",
      duration: "40 min",
      description: "Any classic or modern fade, crop, shampoo wash, hot scalp towels, and final styling using selected clays or pomade."
    }
  },
  "s-women-cut": {
    kg: {
      name: "Айымдарга чач кыркуу + Фендөө",
      duration: "60 мүн",
      description: "Чачтын катмарын (Каскад, Боб) кылдат кыркуу, жуу, азыктандыруучу маска жана профессионалдык фендөө кызматтары."
    },
    ru: {
      name: "Женская стрижка средней/уверенной длины",
      duration: "60 мин",
      description: "Профессиональный подбор геометрии каре, каскада, боб. Мытье с восстанавливающей маской и премиальная укладка на фен."
    },
    en: {
      name: "Ladies Styling Cut & blowdry",
      duration: "60 min",
      description: "Precision cutting (Cascade, Bob, Layered), refreshing wash, nourishing deep treatment mask, and bespoke thermal blowdry."
    }
  },
  "s-beard": {
    kg: {
      name: "Сакал тууралоо жана Razor моделдөө",
      duration: "30 мүн",
      description: "Устара менен жип сымал тууралоо, сакалга май сүйкөө жана ысык компресс сүлгү коюу."
    },
    ru: {
      name: "Моделирование и оформление бороды",
      duration: "30 мин",
      description: "Окантовка опасной бритвой, укорачивание ножницами, нанесение премиального масла и компресс горячим полотенцем."
    },
    en: {
      name: "Beard Sculpture & Razor Lineup",
      duration: "30 min",
      description: "Detailing contours with a straight razor razor, clipper trimming, nourishing beard oils, and refreshing hot towels."
    }
  },
  "s-coloring": {
    kg: {
      name: "Чач пигмент боёо (Балаяж, Омбре)",
      duration: "120 мүн",
      description: "Профессионалдык Италия боёктору менен чачка зыян келтирбестен заманбап өң берүү же ак чачтарды жашыруу."
    },
    ru: {
      name: "Сложное окрашивание (Балаяж, Омбре)",
      duration: "120 мин",
      description: "Современные техники осветления и тонирования красителями производства Италии. Безвредный деликатный уход и маскировка седины."
    },
    en: {
      name: "Complex Hair Coloring (Balayage, Ombre)",
      duration: "120 min",
      description: "Premium Italian color line blending, highlights, balayage, or gray coverage. Fully safe, moisturizing locks treatment."
    }
  },
  "s-spa": {
    kg: {
      name: "Калыбына келтирүүчү салондук SPA кам көрүү",
      duration: "45 мүн",
      description: "Кератиндүү жана витаминдүү терең маскалар, чач түптөрүн массаждоо жана жылтылдатуучу сыворот сүйкөө."
    },
    ru: {
      name: "Восстанавливающий SPA-уход для волос",
      duration: "45 мин",
      description: "Глубокое питание кератином и витаминными кокосовыми коктейлями, тонизирующий массаж кожи головы и смягчающий флюид."
    },
    en: {
      name: "Revitalizing Hair Therapy & Scalp SPA",
      duration: "45 min",
      description: "Vitamin-rich deep masks, keratin infusion, calming massage on hair roots, and final split-ends glow sealing serum."
    }
  }
};

export const getHairstyleTranslation = (id: string, lang: Language): TransItem => {
  return HAIRSTYLES_MAP[id]?.[lang] || HAIRSTYLES_MAP[id]?.["kg"] || { name: "", description: "" };
};

export const getBarberTranslation = (id: string, lang: Language): TransItem => {
  return BARBERS_MAP[id]?.[lang] || BARBERS_MAP[id]?.["kg"] || { name: "", role: "", experience: "" };
};

export const getServiceTranslation = (id: string, lang: Language): TransItem => {
  return SERVICES_MAP[id]?.[lang] || SERVICES_MAP[id]?.["kg"] || { name: "", duration: "", description: "" };
};
