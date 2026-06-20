import { useState } from "react";
import { HAIRSTYLES_DATA, BARBERS_DATA, SERVICES_DATA } from "./data";
import { Hairstyle } from "./types";
import { VirtualTryOn } from "./components/VirtualTryOn";
import { AIAssistant } from "./components/AIAssistant";
import { HairstyleCatalog } from "./components/HairstyleCatalog";
import { BookingSystem } from "./components/BookingSystem";
import { BarberTeam } from "./components/BarberTeam";
import { SalonMap } from "./components/SalonMap";
import { useLanguage, Language } from "./translations";
import { Scissors, Sparkles, Calendar, Award, Compass, MapPin, Phone, Clock, Heart, ArrowRight, MessageSquare, Instagram, PhoneCall } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"mirror" | "ai" | "catalog" | "booking" | "team" | "map">("mirror");
  const [selectedStyle, setSelectedStyle] = useState<Hairstyle | null>(HAIRSTYLES_DATA[0]);
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-neutral-900 scroll-smooth antialiased">
      
      {/* 1. TOP GLOBAL PROMO HEADER BANNER */}
      <div className="bg-slate-900 text-white text-[11px] font-sans font-semibold py-2 px-4 text-center tracking-wide uppercase flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
        <span>{t("promoBanner")}</span>
      </div>

      {/* 2. REAL HUMAN HEADER & BRAND LOGO */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4.5 flex flex-wrap items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-950 text-amber-500 rounded-2xl flex items-center justify-center shadow-md animate-spin-slow">
              <Scissors className="w-5.5 h-5.5 transform -rotate-12" />
            </div>
            <div className="text-left">
              <h1 className="font-sans font-black text-rose-500 text-base md:text-lg tracking-tight leading-none uppercase">
                {t("logoTitle")}
              </h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase font-bold mt-1">
                {t("logoSubtitle")}
              </p>
            </div>
          </div>

          {/* Quick Language switcher */}
          <div className="flex items-center gap-1 bg-slate-950 px-2 py-1 rounded-xl border border-pink-500/20">
            {(["kg", "ru", "en"] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-3 py-1 rounded-lg text-[10.5px] font-black uppercase transition-all ${
                  language === lang
                    ? "bg-pink-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {lang === "kg" ? "KG 🇰🇬" : lang === "ru" ? "RU 🇷🇺" : "EN 🇬🇧"}
              </button>
            ))}
          </div>

          {/* Quick Core navigation tabs bar */}
          <nav className="flex flex-wrap items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold gap-1">
            <button
              id="tab-mirror"
              onClick={() => setActiveTab("mirror")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === "mirror" ? "bg-slate-950 text-white shadow-sm" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              <Scissors className="w-3.5 h-3.5 shrink-0" />
              <span>{t("tabMirror")}</span>
            </button>
            <button
              id="tab-ai"
              onClick={() => setActiveTab("ai")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === "ai" ? "bg-slate-950 text-white shadow-sm" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{t("tabAi")}</span>
            </button>
            <button
              id="tab-catalog"
              onClick={() => setActiveTab("catalog")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === "catalog" ? "bg-slate-950 text-white shadow-sm" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>{t("tabCatalog")}</span>
            </button>
            <button
              id="tab-booking"
              onClick={() => setActiveTab("booking")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === "booking" ? "bg-slate-950 text-white shadow-sm" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>{t("tabBooking")}</span>
            </button>
            <button
              id="tab-team"
              onClick={() => setActiveTab("team")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === "team" ? "bg-slate-950 text-white shadow-sm" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span>{t("tabTeam")}</span>
            </button>
            <button
              id="tab-map"
              onClick={() => setActiveTab("map")}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === "map" ? "bg-slate-950 text-white shadow-sm" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              <MapPin className="w-3.5 h-3.5 shrink-0 animate-pulse text-amber-500" />
              <span>{t("tabMap")}</span>
            </button>
          </nav>

        </div>
      </header>

      {/* 3. HERO SHOWCASE WELCOMING SECTION */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white py-14 px-4 md:py-20 relative overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.05)_1px,_transparent_1.5px)] bg-[size:24px_24px] pointer-events-none" />
        
        {/* Colorful glows */}
        <div className="absolute w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-3xl -top-10 left-10 animate-pulse pointer-events-none" />
        <div className="absolute w-[300px] h-[300px] bg-rose-500/10 rounded-full blur-3xl -bottom-10 right-10 animate-pulse pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          
          <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider text-amber-400 uppercase">
            <Sparkles className="w-3.5 h-3.5" /> {t("heroBadge")}
          </div>

          <h2 className="font-sans font-black text-3xl md:text-5xl lg:text-5xl tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-white to-amber-200">
            {t("heroTitle")}
          </h2>
          
          <p className="text-slate-300 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            {t("heroDesc")}
          </p>

          {/* Prompt CTA cluster */}
          <div className="pt-2 flex flex-wrap justify-center gap-3 text-xs font-bold">
            <button
              onClick={() => { setActiveTab("mirror"); }}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 hover:scale-102 text-slate-950 rounded-2xl transition-all shadow-lg active:scale-95 flex items-center gap-1.5"
            >
              {t("heroBtnMirror")}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => { setActiveTab("ai"); }}
              className="px-6 py-3 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white rounded-2xl transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-rose-500" />
              {t("heroBtnAi")}
            </button>
          </div>

          {/* Social connections and call buttons in Hero */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
            <span className="text-slate-400 font-sans font-semibold tracking-wide">{t("directContact")}</span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="https://wa.me/996507557699?text=Саламатсызбы!%20Чач%20тарачка%20жазылайын%20дегем."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#f472b6]/15 text-[#f472b6] border border-[#f472b6]/20 hover:bg-[#f472b6]/25 px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all hover:scale-102 active:scale-95 shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{t("whatsappWrite")}</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-rose-500/15 text-rose-300 border border-rose-500/20 hover:bg-rose-500/25 px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all hover:scale-102 active:scale-95 shadow-sm"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{t("instagramPage")}</span>
              </a>
              <a
                href="tel:+996507557699"
                className="bg-pink-500/15 text-pink-400 border border-pink-500/20 hover:bg-pink-500/25 px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all hover:scale-102 active:scale-95 shadow-sm"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{t("callUs")}: +996 (507) 55-76-99</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 4. MAIN INTERACTIVE CONTENT STAGE PANELS CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        
        {/* Dynamic active tab routing display */}
        {activeTab === "mirror" && (
          <div className="space-y-4 animate-fade-in">
            <div className="text-left mb-6">
              <h2 className="font-sans font-black tracking-tight text-xl text-slate-950 uppercase flex items-center gap-1.5">
                <Scissors className="w-5 h-5 text-amber-500" />
                {t("mirrorTitle")}
              </h2>
              <p className="text-xs text-slate-500">{t("mirrorSubtitle")}</p>
            </div>
            <VirtualTryOn 
              hairstyles={HAIRSTYLES_DATA}
              selectedStyle={selectedStyle}
              onSelectHairstyle={setSelectedStyle}
            />
          </div>
        )}

        {activeTab === "ai" && (
          <div className="animate-fade-in">
            <AIAssistant onApplyStyle={(styleName) => {
              // Find matching or set active style to simulate visual
              const mStyle = HAIRSTYLES_DATA.find(h => h.name.toLowerCase().includes(styleName.toLowerCase()));
              if (mStyle) setSelectedStyle(mStyle);
              setActiveTab("mirror");
            }} />
          </div>
        )}

        {activeTab === "catalog" && (
          <div className="animate-fade-in">
            <HairstyleCatalog 
              hairstyles={HAIRSTYLES_DATA}
              onSelectStyle={setSelectedStyle}
              activeStyleId={selectedStyle?.id || null}
            />
          </div>
        )}

        {activeTab === "booking" && (
          <div className="animate-fade-in">
            <BookingSystem 
              services={SERVICES_DATA}
              barbers={BARBERS_DATA}
              defaultStyleName={selectedStyle?.name || null}
            />
          </div>
        )}

        {activeTab === "team" && (
          <div className="animate-fade-in">
            <BarberTeam barbers={BARBERS_DATA} />
          </div>
        )}

        {activeTab === "map" && (
          <div className="animate-fade-in">
            <SalonMap />
          </div>
        )}

      </main>

      {/* 5. GORGEOUS FOOTER WITH LITERAL HUMBLE ADRESSES */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-12 text-xs text-left">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Logo brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 bg-amber-500 text-slate-950 rounded-xl flex items-center justify-center font-bold font-sans">
                <Scissors className="w-4 h-4 transform -rotate-12" />
              </div>
              <span className="font-sans font-black tracking-tight tracking-wider uppercase text-sm">{t("logoTitle")}</span>
            </div>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              {language === "kg" 
                ? "Биз инновацияларды жана кооздукту бириктирип, ар бир кардарыбызга заманбап күзгү аркылуу жаңы чач тандоо мүмкүнчүлүгүн беребиз."
                : language === "ru"
                ? "Мы объединяем инновации и стиль, предоставляя каждому клиенту возможность примерить новую стрижку в цифровом зеркале перед началом услуги."
                : "We blend innovation and style, giving each client the unique capability to try on new haircuts via a digital mirror prior to their appointment."}
            </p>
          </div>

          {/* Quick connections */}
          <div className="space-y-3.5">
            <h5 className="font-sans font-extrabold text-white text-xs tracking-wider uppercase">{t("footerPhoneTitle")} & {t("footerAddressTitle")}</h5>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                <button
                  onClick={() => {
                    setActiveTab("map");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-amber-500 transition-all font-medium text-left cursor-pointer"
                >
                  {t("addressShort")}
                </button>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href="tel:+996507557699" className="font-mono hover:text-amber-400 transition-all hover:underline font-bold">
                  +996 (507) 55-76-99 ({t("callUs")})
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a 
                  href="https://wa.me/996507557699?text=Саламатсызбы!%2520Чач%2520тарачка%252520жазылайын%252520дегем." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-all hover:underline font-bold"
                >
                  {t("whatsappWrite")}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-rose-400 shrink-0" />
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-rose-400 transition-all hover:underline font-bold"
                >
                  {t("instagramPage")}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{t("workingHoursVal")}</span>
              </li>
            </ul>
          </div>

          {/* Quick Help links internal navigation shifts */}
          <div className="space-y-3.5">
            <h5 className="font-sans font-extrabold text-white text-xs tracking-wider uppercase">
              {language === "kg" ? "Программа бөлүмдөрү" : language === "ru" ? "Разделы приложения" : "Application Sections"}
            </h5>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveTab("mirror")} className="hover:text-amber-500 transition-all font-medium text-left">
                  → {t("tabMirror")}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("ai")} className="hover:text-amber-500 transition-all font-medium text-left">
                  → {t("tabAi")}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("catalog")} className="hover:text-amber-500 transition-all font-medium text-left">
                  → {t("tabCatalog")}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("booking")} className="hover:text-amber-500 transition-all font-medium text-left">
                  → {t("tabBooking")}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("map")} className="hover:text-amber-500 transition-all font-medium text-left">
                  → {t("tabMap")}
                </button>
              </li>
            </ul>
          </div>

          {/* Safe parameters notice */}
          <div className="space-y-3.5 text-[11px] text-slate-500 bg-slate-950 p-4.5 rounded-2xl border border-slate-800">
            <span className="font-sans font-extrabold text-slate-300 text-xs block mb-1">
              {language === "kg" ? "САНАРИПТИК ЖАРДАМ" : language === "ru" ? "ЦИФРОВАЯ ТЕХНОЛОГИЯ" : "DIGITAL ASSISTANCE"}
            </span>
            {language === "kg" 
              ? "Камера же жүктөлгөн сүрөттөрүңүз толугу менен сиздин браузериңизде иштетилет. Сиздин купуялыгыңыз биз үчүн 100% корголгон!"
              : language === "ru"
              ? "Ваша камера и загружаемые фотографии обрабатываются исключительно локально в вашем браузере. Мы гарантируем 100% конфиденциальность!"
              : "Your camera and uploaded photos are handled directly inside your local web browser. We guarantee 100% data confidentiality!"}
          </div>

        </div>

        <div className="h-px bg-slate-800 max-w-7xl mx-auto mb-6" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 leading-normal gap-4">
          <p>{t("footerCopyright")}</p>
          <p className="flex items-center gap-1">
            {t("footerMadeWith")} <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
          </p>
        </div>
      </footer>

      {/* FLOATING ACTION QUICK CONTACTS BAR */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end md:flex-row-reverse md:items-center gap-2.5">
        
        {/* Helper Badge tag */}
        <div className="bg-slate-950/90 border border-slate-800 text-amber-400 text-[10px] font-sans font-extrabold tracking-widest px-3 py-1.5 rounded-full shadow-xl select-none uppercase backdrop-blur-sm">
          {t("floatingContactLabel")}
        </div>

        <div className="flex items-center gap-2.5">
          {/* Phone call button */}
          <a
            href="tel:+996507557699"
            title={t("callUs")}
            className="w-12 h-12 bg-[#ec4899] hover:bg-[#db2777] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all group"
          >
            <PhoneCall className="w-5 h-5 group-hover:animate-pulse" />
          </a>

          {/* WhatsApp button */}
          <a
            href="https://wa.me/996507557699?text=Саламатсызбы!%2520Чач%2520тарачка%252520жазылайын%252520дегем."
            target="_blank"
            rel="noopener noreferrer"
            title={t("whatsappWrite")}
            className="w-12 h-12 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all group"
          >
            <MessageSquare className="w-5 h-5 group-hover:rotate-12 transition-all" />
          </a>

          {/* Instagram button */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            title={t("instagramPage")}
            className="w-12 h-12 bg-gradient-to-tr from-yellow-500 via-rose-500 to-purple-600 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all group"
          >
            <Instagram className="w-5.5 h-5.5 group-hover:scale-115 transition-all" />
          </a>
        </div>
      </div>

    </div>
  );
}
