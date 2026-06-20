import React, { useState } from "react";
import { Sparkles, MessageSquare, Info, RefreshCw, HelpCircle, Compass, Send, Smile, CalendarCheck } from "lucide-react";
import { useLanguage } from "../translations";

interface AIAssistantProps {
  onApplyStyle: (styleName: string) => void;
}

const FaceShapesTranslations = {
  kg: [
    { id: "сүйрү", name: "Сүйрү (Oval)", desc: "Гармониялуу бет түзүлүш, дээрлик бардык прическалар жарашат" },
    { id: "тегерек", name: "Тегерек (Round)", desc: "Ачык жаак сөөктөр. Үстүңкү тарабы көлөмдүү стилдер бетти узартат" },
    { id: "чарчы", name: "Чарчы (Square)", desc: "Күчтүү бурчтуу жаактар. Капталдары кыска же капталга таралган чачтар ылайык" },
    { id: "үч бурчтуу", name: "Үч Бурчтуу (Heart)", desc: "Кенен маңдай жана ичке ээги бар. Төмөнкү жагына көлөм берүү сунушталат" },
    { id: "алмаз", name: "Алмаз (Diamond)", desc: "Бийик тал жаак жана тар чеке. Текстураланган кыркылган чачтар кооз көрсөтөт" },
  ],
  ru: [
    { id: "сүйрү", name: "Овальное (Oval)", desc: "Гармоничная форма лица, подходят практически любые стрижки и укладки" },
    { id: "тегерек", name: "Круглое (Round)", desc: "Выразительные скулы. Стрижки с объемом сверху визуально удлиняют лицо" },
    { id: "чарчы", name: "Квадратное (Square)", desc: "Сильные угловатые челюсти. Стрижки короткие по бокам смягчают контуры" },
    { id: "үч бурчтуу", name: "Треугольное (Heart)", desc: "Широкий лоб и узкий подбородок. Рекомендуется придавать объем снизу" },
    { id: "алмаз", name: "Ромбовидное (Diamond)", desc: "Высокие скулы и узкий лоб. Текстурные рваные стрижки будут смотреться идеально" },
  ],
  en: [
    { id: "сүйрү", name: "Oval Face", desc: "A harmonious facial structure, almost all hairstyle variations fit beautifully" },
    { id: "тегерек", name: "Round Face", desc: "Prominent cheekbones. Styles with added volume on top help visually elongate face" },
    { id: "чарчы", name: "Square Face", desc: "Strong angular jawline. Short-faded sides or side-parted haircuts look superb" },
    { id: "үч бурчтуу", name: "Heart Face", desc: "Broad forehead and slim chin. Creating volume near the bottom jaw is optimal" },
    { id: "алмаз", name: "Diamond Face", desc: "High cheekbones and narrow forehead. Highly textured messy haircuts fit perfectly" },
  ]
};

const HairTexturesTranslations = {
  kg: [
    { id: "түз-жука", name: "Түз жана жука", desc: "Убакыт өтсө жалпайып калат. Көлөм берүүчү помада ылайык" },
    { id: "түз-калың", name: "Түз жана калың", desc: "Трансформациялоо кыйын. Текстура берип кыркуу зарыл" },
    { id: "толкундуу", name: "Толкундуу (Waves)", desc: "Эң сонун табигый көлөмгө ээ, текстураны сактоо керек" },
    { id: "тармал", name: "Тармал кыска", desc: "Атайын нымдаштыруучу кремдерди жана кондиционерлерди талап кылат" },
  ],
  ru: [
    { id: "түз-жука", name: "Прямые и тонкие", desc: "Быстро теряют объем. Рекомендуется использовать стайлинг-помаду" },
    { id: "түз-калың", name: "Прямые и густые", desc: "Тяжело поддаются укладке. Требуется текстурная филированная стрижка" },
    { id: "толкундуу", name: "Волнистые (Waves)", desc: "Отличный естественный объем, важно подчеркнуть текстуру завитков" },
    { id: "тармал", name: "Кудрявые короткие", desc: "Требуют деликатного увлажнения кремами и кондиционерами" },
  ],
  en: [
    { id: "түз-жука", name: "Straight & Fine", desc: "Loses volume over time. Volumizing pomades or sprays are recommended" },
    { id: "түз-калың", name: "Straight & Thick", desc: "Difficult to mold. Textured scissors thin-out and styling cream fits well" },
    { id: "толкундуу", name: "Wavy Hair", desc: "Excellent natural texture and volume; highlight curls with light clay" },
    { id: "тармал", name: "Curly & Coily", desc: "Requires careful hydration using select curl creams and conditioner" },
  ]
};

const BarberQuotesTranslations = {
  kg: [
    "Ар бир эркекке жана аялга мүнөзүн ачкан чач жасалгасы ылайык келет...",
    "Беттин формасы - бул чач тарач үчүн эң кооз алкак. Биз ошол алкакты тууралайбыз...",
    "Заманбап стилдер классиканын негизинде түзүлөт. Эң башкысы - ден соолукту сактоо...",
    "Чач боёо - бул жөн эле өзгөрүү эмес, бул сиздин жаңы маанайыңыздын чагылдырылышы...",
  ],
  ru: [
    "Каждому человеку подходит стрижка, максимально выражающая внутренний характер...",
    "Форма лица — это холст, а прическа — это рама. Мы создаем идеальное обрамление...",
    "Современные тренды базируются на вечной классике. Самое главное — здоровье волос...",
    "Окрашивание — это не просто смена цвета, это проявление вашей новой энергии и настроения..."
  ],
  en: [
    "Everyone deserves a haircut that confidently reflects their true personality...",
    "Face shape is a geometric canvas, and hair is the frame. We sculpt the finest balance...",
    "Modern trending styles are rooted in timeless classics; maintain hair health first...",
    "Changing hair color is more than a swap; it's a presentation of your fresh mood..."
  ]
};

const SvgMock = (id: string) => {
  if (id === "сүйрү") {
    return (
      <svg viewBox="0 0 100 100" className="w-10 h-10 stroke-current fill-none">
        <ellipse cx="50" cy="50" rx="25" ry="36" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "тегерек") {
    return (
      <svg viewBox="0 0 100 100" className="w-10 h-10 stroke-current fill-none">
        <circle cx="50" cy="50" r="31" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "чарчы") {
    return (
      <svg viewBox="0 0 100 100" className="w-10 h-10 stroke-current fill-none">
        <rect x="22" y="22" width="56" height="56" rx="8" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "үч бурчтуу") {
    return (
      <svg viewBox="0 0 100 100" className="w-10 h-10 stroke-current fill-none">
        <path d="M 50 18 L 82 72 C 82 80, 18 80, 18 72 Z" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="w-10 h-10 stroke-current fill-none">
      <path d="M 50 12 L 82 50 L 50 88 L 18 50 Z" strokeWidth="2" />
    </svg>
  );
};

export const AIAssistant: React.FC<AIAssistantProps> = ({ onApplyStyle }) => {
  const [gender, setGender] = useState<"men" | "women" | "all">("all");
  const [selectedShape, setSelectedShape] = useState<string>("сүйрү");
  const [selectedTexture, setSelectedTexture] = useState<string>("толкундуу");
  const [stylePreference, setStylePreference] = useState<string>("");
  const [concerns, setConcerns] = useState<string>("");

  const [loading, setLoading] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [adviceData, setAdviceData] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { language, t } = useLanguage();

  const FaceShapes = FaceShapesTranslations[language] || FaceShapesTranslations["kg"];
  const HairTextures = HairTexturesTranslations[language] || HairTexturesTranslations["kg"];
  const BarberQuotes = BarberQuotesTranslations[language] || BarberQuotesTranslations["kg"];

  // Toggle mode states
  const [panelMode, setPanelMode] = useState<"chat" | "form">("chat");

  interface ChatMessage {
    role: "user" | "assistant";
    message: string;
  }

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    return [
      {
        role: "assistant",
        message:
          language === "en"
            ? "Hello! I am Kanykei, your virtual assistant for Salon Zamanbap. How can I assist you with your haircut booking, hairstyle choice, or general questions today?"
            : language === "ru"
            ? "Здравствуйте! Я Каныкей, виртуальный администратор салона Zamanbap. Чем я могу помочь вам сегодня? Вы можете спросить про запись, выбор стрижки или наши услуги!"
            : "Саламатсызбы! Мен «Заманбап» салонунун санариптик жардамчысы Каныкей болом. Бүгүн сизге чач кыркуу, жазылуу же туура стил тандап алуу боюнча кандай жардам бере алам? Каалаган сурооңузду төмөнгө жазыңыз!",
      },
    ];
  });
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  // Auto-switch initial message language
  React.useEffect(() => {
    if (chatMessages.length === 1 && chatMessages[0].role === "assistant") {
      setChatMessages([
        {
          role: "assistant",
          message:
            language === "en"
              ? "Hello! I am Kanykei, your virtual assistant for Salon Zamanbap. How can I assist you with your haircut booking, hairstyle choice, or general questions today?"
              : language === "ru"
              ? "Здравствуйте! Я Каныкей, виртуальный администратор салона Zamanbap. Чем я могу помочь вам сегодня? Вы можете спросить про запись, выбор стрижки или наши услуги!"
              : "Саламатсызбы! Мен «Заманбап» салонунун санариптик жардамчысы Каныкей болом. Бүгүн сизге чач кыркуу, жазылуу же туура стил тандап алуу боюнча кандай жардам бере алам? Каалаган сурооңузду төмөнгө жазыңыз!",
        }
      ]);
    }
  }, [language]);

  const handleSendMessage = async (e?: React.FormEvent, customMsgText?: string) => {
    if (e) e.preventDefault();
    const textToSend = (customMsgText || chatInput).trim();
    if (!textToSend || chatLoading) return;

    const userMsg: ChatMessage = { role: "user", message: textToSend };
    const updatedMsgs = [...chatMessages, userMsg];
    setChatMessages(updatedMsgs);
    setChatInput("");
    setChatLoading(true);
    setChatError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMsgs,
          lang: language
        })
      });
      const data = await response.json();
      if (data.success && data.reply) {
        setChatMessages(prev => [...prev, { role: "assistant", message: data.reply }]);
      } else {
        setChatError(
          data.error || 
          (language === "en" 
            ? "Unable to get a response. Please retry." 
            : language === "ru"
            ? "Не удалось получить ответ. Пожалуйста, повторите."
            : "Жооп алуу мүмкүн болбоду. Сураныч, кайталаңыз.")
        );
      }
    } catch (err) {
      console.error(err);
      setChatError(
        language === "en" 
          ? "Network error occurred." 
          : language === "ru"
          ? "Ошибка сети."
          : "Тармак катасы жаралды. Сураныч, байланышты текшериңиз."
      );
    } finally {
      setChatLoading(false);
    }
  };

  // Rotate quotes while loading
  React.useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setQuoteIndex((prev) => (prev + 1) % BarberQuotes.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [loading, BarberQuotes.length]);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAdviceData(null);
    setErrorMsg(null);

    const currentShapeObj = FaceShapes.find(f => f.id === selectedShape) || FaceShapes[0];
    const currentTextureObj = HairTextures.find(h => h.id === selectedTexture) || HairTextures[0];

    try {
      const response = await fetch("/api/style-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gender: gender === "men" ? "Мырза / Мужской" : gender === "women" ? "Айым / Женский" : "Все / Универсал",
          faceShape: currentShapeObj.name,
          hairType: currentTextureObj.name,
          stylePreference: stylePreference || (language === "en" ? "Natural and modern look" : "Табигый, заманбап жана саркеч"),
          concerns: concerns || (language === "en" ? "Volume and hydration" : "Чачка дем берүү жана формасын сактоо"),
          lang: language
        }),
      });

      const data = await response.json();
      if (data.success && data.advice) {
        setAdviceData(data.advice);
      } else {
        setErrorMsg(
          data.error || 
          (language === "en" 
            ? "Failed to receive a response from AI. Please retry in a moment." 
            : language === "ru"
            ? "Не удалось получить ответ от ИИ. Пожалуйста, повторите позже."
            : "Жасалма интеллектен жооб алууга мүмкүн болбоду. Сураныч, бир аздан кийин кайталаңыз.")
        );
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(
        language === "en" 
          ? "Network error occurred. Make sure backend services are fully running."
          : language === "ru"
          ? "Ошибка сетевого соединения. Убедитесь, что серверная часть запущена."
          : "Интернет байланышы же сервер катасы жаралды. Иштеп жатканына ынаныңыз."
      );
    } finally {
      setLoading(false);
    }
  };

  const renderFormattedAdvice = (text: string) => {
    return text.split("\n").map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-2" />;

      if (trimmed.startsWith("###") || trimmed.startsWith("##")) {
        const title = trimmed.replace(/^#+\s*/, "");
        return (
          <h4 key={idx} className="font-sans font-extrabold text-slate-900 text-sm tracking-wide uppercase border-b border-rose-500/10 pb-1 mt-6 mb-2 text-left flex items-center gap-2">
            <span className="w-1.5 h-4 bg-rose-500 rounded-md block" />
            {title}
          </h4>
        );
      }

      if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
        return (
          <p key={idx} className="font-sans font-bold text-slate-950 text-xs text-left mt-2 pl-3">
            {trimmed.replace(/\*\*/g, "")}
          </p>
        );
      }

      if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
        const cleanContent = trimmed.replace(/^[-*]\s*/, "");
        if (cleanContent.includes("**")) {
          const parts = cleanContent.split("**");
          return (
            <li key={idx} className="text-xs text-slate-700 ml-4 list-disc pl-1 py-1 text-left">
              {parts.map((p, i) => (i % 2 === 1 ? <strong key={i} className="text-slate-950 font-bold">{p}</strong> : p))}
            </li>
          );
        }
        return (
          <li key={idx} className="text-xs text-slate-700 ml-4 list-disc pl-1 py-0.5 text-left">
            {cleanContent}
          </li>
        );
      }

      if (trimmed.includes("**")) {
        const parts = trimmed.split("**");
        return (
          <p key={idx} className="text-xs leading-relaxed text-slate-600 text-left my-2 pl-1">
            {parts.map((p, i) => (i % 2 === 1 ? <strong key={i} className="text-slate-950 font-bold">{p}</strong> : p))}
          </p>
        );
      }

      return (
        <p key={idx} className="text-xs leading-relaxed text-slate-600 text-left my-1.5 pl-1">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div id="ai-assistant-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-neutral-800 text-left">
      
      {/* Tab switchers */}
      <div className="col-span-1 lg:col-span-12 flex justify-center mb-2 animate-fade-in">
        <div className="bg-slate-100 p-1 rounded-2xl flex items-center gap-1 transition-all">
          <button
            type="button"
            onClick={() => setPanelMode("chat")}
            className={`px-5 py-2.5 rounded-xl font-sans font-bold text-xs flex items-center gap-2 transition-all ${
              panelMode === "chat"
                ? "bg-white text-rose-600 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            {language === "kg" ? "Администратор Каныкей чат" : language === "ru" ? "Чат с администратором" : "Chat with Assistant"}
          </button>
          
          <button
            type="button"
            onClick={() => setPanelMode("form")}
            className={`px-5 py-2.5 rounded-xl font-sans font-bold text-xs flex items-center gap-2 transition-all ${
              panelMode === "form"
                ? "bg-white text-rose-600 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            {language === "kg" ? "Премиум чач диагностикасы" : language === "ru" ? "Интеллектуальный разбор" : "Premium Diagnostics"}
          </button>
        </div>
      </div>

      {panelMode === "chat" ? (
        <div className="col-span-1 lg:col-span-12 bg-white border border-slate-100 rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden min-h-[580px] animate-fade-in">
          {/* Chat Side */}
          <div className="flex-1 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100">
            {/* Header / Brand */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center text-white font-extrabold shadow-md shadow-rose-500/20">
                    К
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-slate-900 text-sm leading-tight">Каныкей</h4>
                  <p className="text-[10px] text-emerald-600 font-semibold uppercase tracking-wider flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {language === "kg" ? "Интернетте активдүү" : language === "ru" ? "В сети" : "Online"}
                  </p>
                </div>
              </div>
              
              <span className="text-[10px] font-mono text-slate-400">Powered by Gemini 3.5</span>
            </div>

            {/* Message Logger */}
            <div className="flex-grow overflow-y-auto max-h-[380px] min-h-[250px] space-y-3.5 mb-4 pr-1 scrollbar-thin">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-rose-600 text-white rounded-br-none shadow shadow-rose-600/10'
                      : 'bg-slate-50 text-slate-800 border border-slate-100 rounded-bl-none'
                  }`}>
                    <p className="whitespace-pre-line">{msg.message}</p>
                  </div>
                </div>
              ))}

              {/* Loader bubble */}
              {chatLoading && (
                <div className="flex justify-start animate-fade-in">
                  <div className="max-w-[85%] bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 rounded-bl-none text-xs text-slate-400 flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]"></span>
                    </div>
                    <span>{language === "kg" ? "Каныкей жазып жатат..." : language === "ru" ? "Каныкей печатает..." : "Kanykei is typing..."}</span>
                  </div>
                </div>
              )}

              {/* Chat error bubble */}
              {chatError && (
                <div className="p-3 bg-red-50 rounded-xl border border-red-100 text-[11px] text-red-600 flex items-center justify-between">
                  <span>{chatError}</span>
                  <button type="button" onClick={() => handleSendMessage()} className="underline font-bold text-red-700 ml-2">
                    {language === "kg" ? "Кайра аракет" : "Повторить"}
                  </button>
                </div>
              )}
            </div>

            {/* Custom Input Panel & presets wrapper */}
            <div>
              {/* Presets suggestions capsules */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {[
                  {
                    kg: "Саламатсызбы. чач тарачка жазылайын дегем.",
                    ru: "Здравствуйте. Я бы хотел записаться в парикмахерскую.",
                    en: "Hello, I would like to book a haircut appointment."
                  },
                  {
                    kg: "Учурдагы эң популярдуу чач жасалгалар кайсылар?",
                    ru: "Какие прически сейчас самые популярные в салоне?",
                    en: "What are the most popular styles today?"
                  },
                  {
                    kg: "Беттин түзүлүшүнө карап чач тандап бере аласызбы?",
                    ru: "Поможете выбрать прическу по форме лица?",
                    en: "Can you help pick a style based on face shape?"
                  }
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(undefined, preset[language] || preset.kg)}
                    className="text-[10px] text-slate-500 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg border border-slate-100 hover:border-rose-200 transition-all font-semibold"
                  >
                    {preset[language] || preset.kg}
                  </button>
                ))}
              </div>

              {/* Form Input bar */}
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={
                    language === "kg" 
                      ? "Каныкейге билдирүү жазыңыз..." 
                      : language === "ru" 
                      ? "Напишите сообщение Каныкей..." 
                      : "Type a message to Kanykei..."
                  }
                  className="flex-grow text-xs px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-200"
                />
                <button
                  type="submit"
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-rose-600 hover:bg-rose-500 disabled:bg-slate-100 disabled:text-slate-400 text-white p-3 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center animate-fade-in"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Quick Info Bar Side (Right) */}
          <div className="w-full md:w-80 bg-slate-50/70 p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] text-rose-500 uppercase tracking-widest font-black block">
                {language === "kg" ? "Ыкчам кызматтар" : language === "ru" ? "Быстрые ссылки" : "Quick Actions"}
              </span>

              {/* Quick Navigation Cards */}
              <div className="space-y-2.5">
                <button
                  onClick={() => {
                    const bookTab = document.getElementById("tab-booking");
                    if (bookTab) bookTab.click();
                  }}
                  className="w-full p-3 bg-white hover:bg-rose-50 border border-slate-100 hover:border-rose-200 rounded-2xl text-left transition-all flex items-center gap-3 group"
                >
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-rose-100 group-hover:text-rose-600 transition-all">
                    <CalendarCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">
                      {language === "kg" ? "Брондоо системасы" : language === "ru" ? "Онлайн бронирование" : "Online Booking"}
                    </h5>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      {language === "kg" ? "Мастерди жана убакытты тандаңыз" : language === "ru" ? "Запись онлайн" : "Schedule now instantly"}
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => {
                    const mirrorTab = document.getElementById("tab-mirror");
                    if (mirrorTab) mirrorTab.click();
                  }}
                  className="w-full p-3 bg-white hover:bg-rose-50 border border-slate-100 hover:border-rose-200 rounded-2xl text-left transition-all flex items-center gap-3 group"
                >
                  <div className="p-2 bg-rose-50 text-rose-600 rounded-xl group-hover:bg-rose-100 group-hover:text-rose-600 transition-all">
                    <Smile className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">
                      {language === "kg" ? "Күзгү эмулятор" : language === "ru" ? "Виртуальное зеркало" : "Try-On Mirror"}
                    </h5>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      {language === "kg" ? "Өзүңүзгө чач стил кагып көрүңүз" : language === "ru" ? "Примерка в реальном времени" : "See live hair overlays"}
                    </p>
                  </div>
                </button>
              </div>

              {/* Direct call banner card */}
              <div className="bg-slate-900 rounded-2xl p-4 text-white relative overflow-hidden">
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-rose-500/10 rounded-full blur-xl pointer-events-none"></div>
                <h5 className="text-xs font-extrabold text-white tracking-tight mb-1">
                  {language === "kg" ? "Түз байланышуу номери:" : language === "ru" ? "Прямой номер телефона:" : "Direct Salon Line:"}
                </h5>
                <p className="font-mono text-xs text-rose-400 font-bold mb-3">+996 (507) 55-76-99</p>
                <a
                  href="tel:+996507557699"
                  className="inline-block w-full text-center py-1.5 px-3 bg-rose-500 hover:bg-rose-600 text-white text-[10px] font-bold rounded-lg transition-all"
                >
                  {language === "kg" ? "Шашылыш чалуу" : language === "ru" ? "Позвонить сейчас" : "Call immediately"}
                </a>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 leading-snug">
              {language === "kg" 
                ? "Каныкей - сизге 24/7 жооп бере турган акылдуу чат-бот." 
                : language === "ru" 
                ? "Каныкей - умный чат-бот, доступный круглосуточно."
                : "Kanykei is our AI assistant available 24/7."}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Questionnaire Form Side (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-100 rounded-3xl p-6 shadow-xl flex flex-col justify-between animate-fade-in">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-rose-500 rounded-2xl text-white shadow-md shadow-rose-500/25">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-slate-950 text-base tracking-tight leading-tight">
                    {t("aiTitle")}
                  </h3>
                  <p className="text-[10px] text-slate-500">{t("aiSubtitle")}</p>
                </div>
              </div>

              <form onSubmit={handleConsult} className="space-y-4">
                {/* Gender Select */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {language === "kg" ? "Сизди кайсы стилдер кызыктырат?" : language === "ru" ? "Какие стрижки вас интересуют?" : "Which hair design categories interest you?"}
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                    <button
                      type="button"
                      id="btn-gender-men"
                      onClick={() => setGender("men")}
                      className={`py-2 rounded-xl border text-center transition-all ${
                        gender === "men" ? "border-rose-500 bg-rose-50 text-rose-950" : "border-slate-100 hover:border-slate-200 bg-slate-50 text-slate-500"
                      }`}
                    >
                      {t("catMen")}
                    </button>
                    <button
                      type="button"
                      id="btn-gender-women"
                      onClick={() => setGender("women")}
                      className={`py-2 rounded-xl border text-center transition-all ${
                        gender === "women" ? "border-rose-500 bg-rose-50 text-rose-950" : "border-slate-100 hover:border-slate-200 bg-slate-50 text-slate-500"
                      }`}
                    >
                      {t("catWomen")}
                    </button>
                    <button
                      type="button"
                      id="btn-gender-all"
                      onClick={() => setGender("all")}
                      className={`py-2 rounded-xl border text-center transition-all ${
                        gender === "all" ? "border-rose-500 bg-rose-550/10 text-rose-950" : "border-slate-100 hover:border-slate-200 bg-slate-50 text-slate-500"
                      }`}
                    >
                      {t("catAll")}
                    </button>
                  </div>
                </div>

                {/* Face Shape Layout */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      {language === "kg" ? "Беттин формаңызды тандаңыз:" : language === "ru" ? "Выберите вашу форму лица:" : "Identify your general face shape:"}
                    </label>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5 mb-2">
                    {FaceShapes.map((shape) => (
                      <button
                        type="button"
                        key={shape.id}
                        id={`face-shape-btn-${shape.id}`}
                        onClick={() => setSelectedShape(shape.id)}
                        className={`flex flex-col items-center justify-center p-1.5 rounded-xl border transition-all ${
                          selectedShape === shape.id
                            ? "border-rose-500 bg-rose-500/5 text-rose-500 scale-105 shadow-sm font-black"
                            : "border-slate-100 text-slate-400 hover:text-slate-800 hover:border-slate-200 bg-slate-50"
                        }`}
                        title={shape.desc}
                      >
                        {SvgMock(shape.id)}
                        <span className="text-[9px] mt-1 font-semibold leading-none">{shape.name.split(" ")[0]}</span>
                      </button>
                    ))}
                  </div>
                  {/* Short explanation of picked face shape */}
                  <p className="text-[10.5px] text-slate-500 bg-slate-50 px-3 py-2 rounded-xl italic">
                    {FaceShapes.find((f) => f.id === selectedShape)?.desc}
                  </p>
                </div>

                {/* Hair structure select */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {language === "kg" ? "Чачыңыздын түзүлүшү кандай?" : language === "ru" ? "Какова структура ваших волос?" : "Select your hair texture/thickness:"}
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {HairTextures.map((type) => (
                      <button
                        type="button"
                        key={type.id}
                        onClick={() => setSelectedTexture(type.id)}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          selectedTexture === type.id
                            ? "border-rose-500 bg-rose-500/5 hover:bg-rose-50 text-rose-950 font-semibold"
                            : "border-slate-100 hover:border-slate-200 bg-slate-50 text-slate-500"
                        }`}
                      >
                        <div className="font-semibold text-slate-800">{type.name}</div>
                        <div className="text-[9px] text-slate-400 leading-tight mt-0.5">{type.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom preferences text box */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      {language === "kg" ? "Тандоолор же каалоолор:" : language === "ru" ? "Пожелания к стрижке:" : "Custom style preferences:"}
                    </label>
                  </div>
                  <input
                    type="text"
                    value={stylePreference}
                    onChange={(e) => setStylePreference(e.target.value)}
                    placeholder={t("aiPlaceholder")}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-200"
                  />
                </div>

                {/* Hair problems text box */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {language === "kg" ? "Кичине маселелер (Мис. чач кургак, сакал бар):" : language === "ru" ? "Особенности (Сухие волосы, борода):" : "Specific elements (E.g., dry hair, beard details):"}
                  </label>
                  <input
                    type="text"
                    value={concerns}
                    onChange={(e) => setConcerns(e.target.value)}
                    placeholder={language === "en" ? "Extra remarks..." : "Кошумча каалоолор..."}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-200"
                  />
                </div>
              </form>
            </div>

            {/* Submit action */}
            <button
              id="btn-ai-consult"
              onClick={handleConsult}
              disabled={loading}
              className="w-full bg-rose-600 hover:bg-rose-500 active:scale-95 text-white py-3.5 rounded-2xl font-sans font-bold flex items-center justify-center gap-2 shadow-lg transition-all mt-4"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  {t("aiThinking")}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  {t("aiBtnSend")}
                </>
              )}
            </button>
          </div>

          {/* Advice Result Side (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-stretch animate-fade-in">
            
            {/* Placeholder state */}
            {!loading && !adviceData && !errorMsg && (
              <div className="w-full h-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 bg-rose-500/10 text-rose-500 rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h4 className="font-sans font-bold text-slate-900 text-sm mb-1">
                  {language === "en" ? "Your Customized AI Diagnostic Report animate-fade-in" : language === "ru" ? "Ваш персональный разбор прически" : "Сиздин жеке салон талдооңуз"}
                </h4>
                <p className="text-xs text-slate-500 max-w-sm leading-normal">
                  {language === "en" 
                    ? "Configure your hair settings on the left sidebar, then hit 'Ask AI' to compile beautiful trending recommendations." 
                    : language === "ru"
                    ? "Задайте параметры волос в левой панели и нажмите кнопку консультации, чтобы сгенерировать современные прически."
                    : "Сол жактагы чач параметрлерин сурамжылоону толтуруп, жасалма интеллекттен чач жасалга сунуштарын алуу үчүн баскычты басыңыз."}
                </p>
              </div>
            )}

            {/* Loading state animation */}
            {loading && (
              <div className="w-full h-full bg-slate-900 rounded-3xl p-10 flex flex-col items-center justify-center text-center text-white shadow-xl animate-fade-in relative overflow-hidden">
                
                <div className="absolute w-80 h-80 bg-rose-500/10 rounded-full blur-3xl -top-20 -left-20 animate-pulse" />
                <div className="absolute w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -bottom-20 -right-20 animate-pulse" />

                <div className="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-rose-500/25 animate-bounce">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>

                <h4 className="font-sans font-extrabold text-lg text-slate-100 tracking-tight mb-2">
                  {language === "en" ? "Assembling custom hair ideas..." : language === "ru" ? "Изучаем структуру лица..." : "Жеке чач стилин моделдөө..."}
                </h4>
                <p className="text-xs text-slate-400 max-w-xs leading-normal mb-8">
                  {language === "en" 
                    ? "AI is matching your parameters with our elite salon trends catalog database." 
                    : language === "ru"
                    ? "Искусственный интеллект сравнивает параметры с модными трендами нашего каталога."
                    : "AI кардардын бет түзүлүшүн жана чач структурасын эң алдыңкы салон стилдери менен салыштырып жатат."}
                </p>
                
                {/* Barber Quote rotating showcase */}
                <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl px-6 py-4 max-w-sm mx-auto shadow-inner transition-all duration-500">
                  <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider block mb-1">
                    {language === "en" ? "BARBER ADVICE" : language === "ru" ? "СОВЕТ СТИЛИСТА" : "СТИЛИСТТИН ОЮ"}
                  </span>
                  <p className="text-xs text-slate-200 italic leading-snug">
                    "{BarberQuotes[quoteIndex]}"
                  </p>
                </div>

                <div className="flex items-center gap-2 mt-8 text-xs text-slate-500 font-mono">
                  <Compass className="w-3.5 h-3.5 animate-spin text-rose-500" />
                  gemini-3.5-flash engine online
                </div>
              </div>
            )}

            {/* Error State */}
            {errorMsg && (
              <div className="w-full h-full bg-red-50 border border-red-100 rounded-3xl p-10 flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h4 className="font-sans font-bold text-red-900 text-sm mb-1.5">
                  {language === "en" ? "Calculation Interrupted" : language === "ru" ? "Ошибка подбора" : "Суроо-талап аткарылган жок"}
                </h4>
                <p className="text-xs text-red-600 max-w-sm leading-normal">{errorMsg}</p>
                <button
                  onClick={handleConsult}
                  className="mt-6 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs hover:bg-slate-800 transition-all font-semibold"
                >
                  {language === "en" ? "Retry Consultation" : language === "ru" ? "Повторить попытку" : "Кайра аракет кылуу"}
                </button>
              </div>
            )}

            {/* Rich Consultation Advice Report from Gemini */}
            {adviceData && (
              <div className="w-full bg-white border border-slate-100 rounded-3xl p-6 shadow-xl flex flex-col justify-between text-left animate-fade-in">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-50 pb-4 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="p-1 px-2.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-lg uppercase tracking-wider block">
                        {language === "en" ? "AI SUCCESS" : language === "ru" ? "АНАЛИЗ ГОТОВ" : "АНАЛИЗ ДАЯР"}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono font-medium">
                        {language === "en" ? "Status: Live advice report compiled" : language === "ru" ? "Статус: Онлайн разбор" : "Кабыл алуу убактысы: азыр эле"}
                      </span>
                    </div>
                    <button
                      id="btn-rec-reset"
                      type="button"
                      onClick={() => { setAdviceData(null); }}
                      className="text-xs text-slate-400 hover:text-rose-500 transition-all flex items-center gap-1 font-medium"
                    >
                      <RefreshCw className="w-3 h-3" /> {language === "en" ? "Reset" : language === "ru" ? "Очистить" : "Тазалоо"}
                    </button>
                  </div>

                  {/* Advice parsed render layout container */}
                  <div className="space-y-1 overflow-y-auto max-h-[460px] pr-2 scrollbar-thin">
                    {renderFormattedAdvice(adviceData)}
                  </div>
                </div>

                {/* Quick call to actions bottom panel */}
                <div className="border-t border-slate-100 pt-5 mt-5 flex flex-wrap gap-3 items-center justify-between text-xs">
                  <p className="text-slate-500">
                    {language === "en" ? "Would you like to try styled virtual haircuts directly?" : language === "ru" ? "Желаете примерить предложенные стили?" : "Сунушталган чач прическасын примерить кылгыңыз келеби?"}
                  </p>
                  <div className="flex gap-2">
                    <a
                      href="#virtual-mirror-root"
                      className="px-4.5 py-2.5 bg-slate-950 font-sans font-bold text-white hover:bg-rose-600 hover:text-white rounded-xl transition-all shadow shadow-slate-950/20 hover:shadow-rose-600/20 active:scale-95 animate-fade-in"
                      onClick={() => {
                        const mElem = document.getElementById("tab-mirror");
                        if (mElem) mElem.click();
                      }}
                    >
                      {t("tabMirror")}
                    </a>
                  </div>
                </div>

              </div>
            )}
          </div>
        </>
      )}

    </div>
  );
};
