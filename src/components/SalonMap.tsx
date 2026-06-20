import React, { useState } from "react";
import { MapPin, Navigation, Info, Clock, Phone, Scissors, ExternalLink, Compass } from "lucide-react";
import { useLanguage } from "../translations";

// Coordinates for our Barbershop (7 microdistrict, house 2, Bishkek)
const SALON_LAT = 42.8245;
const SALON_LNG = 74.6190;

// Popular landmarks for route calculation on 2GIS with localized names & distances
const STARTING_LANDMARKS = [
  { 
    id: "cosmopark", 
    name: { kg: "Космопарк (Cosmopark)", ru: "Космопарк (Cosmopark)", en: "Cosmopark Mall" }, 
    lat: 42.8268, 
    lng: 74.6200, 
    desc: { kg: "~0.4 км аралыкта", ru: "~0.4 км пути", en: "~0.4 km distance" },
    routeUrl: "https://2gis.kg/bishkek/route/74.6200,42.8268/,,74.6190,42.8245"
  },
  { 
    id: "ortosay", 
    name: { kg: "Орто-Сай базары (Orto-Say Bazaar)", ru: "Орто-Сайский рынок", en: "Orto-Say Bazaar" }, 
    lat: 42.8285, 
    lng: 74.6152, 
    desc: { kg: "~0.7 км аралыкта", ru: "~0.7 км пути", en: "~0.7 km distance" },
    routeUrl: "https://2gis.kg/bishkek/route/74.6152,42.8285/,,74.6190,42.8245"
  },
  { 
    id: "asanbay", 
    name: { kg: "Асанбай паркы (Asanbay Park)", ru: "Парк Асанбай (Asanbay)", en: "Asanbay Park" }, 
    lat: 42.8183, 
    lng: 74.6212, 
    desc: { kg: "~0.8 км аралыкта", ru: "~0.8 км пути", en: "~0.8 km distance" },
    routeUrl: "https://2gis.kg/bishkek/route/74.6212,42.8183/,,74.6190,42.8245"
  },
  { 
    id: "alatoo", 
    name: { kg: "Ала-Тоо аянты (Ala-Too Square)", ru: "Площадь Ала-Тоо", en: "Ala-Too Main Square" }, 
    lat: 42.8758, 
    lng: 74.6037, 
    desc: { kg: "~6.0 км аралыкта", ru: "~6.0 км пути", en: "~6.0 km distance" },
    routeUrl: "https://2gis.kg/bishkek/route/74.6037,42.8758/,,74.6190,42.8245"
  },
];

export const SalonMap: React.FC = () => {
  const [selectedOriginId, setSelectedOriginId] = useState<string>("");
  const { language, t } = useLanguage();

  // Base 2GIS Maps Widget options (embedded options object)
  const widgetParams = encodeURIComponent(
    JSON.stringify({
      pos: { lat: SALON_LAT, lon: SALON_LNG },
      zoom: 16,
      words: {
        double: {
          title: t("mapBrandTitle")
        }
      }
    })
  );

  const widgetSrc = `https://ru.widgets.2gis.com/widget?type=double&options=${widgetParams}`;
  const direct2gisUrl = `https://2gis.kg/bishkek/search/74.6190,42.8245`;
  const generalRoute2gisUrl = `https://2gis.kg/bishkek/route/,,74.6190,42.8245`;

  const selectedLandmark = STARTING_LANDMARKS.find((l) => l.id === selectedOriginId);

  return (
    <div id="salon-map-root" className="w-full max-w-5xl mx-auto rounded-3xl p-6 md:p-8 text-left space-y-6">
      
      {/* Header section with brand info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-pink-500/20 pb-5">
        <div>
          <h3 className="font-sans font-black text-rose-400 text-xl tracking-tight uppercase flex items-center gap-2">
            <span className="p-1.5 bg-rose-500/25 rounded-xl text-pink-300">
              <MapPin className="w-5 h-5 animate-bounce" />
            </span>
            {t("mapTitle")}
          </h3>
          <p className="text-xs text-pink-200 mt-1">
            {t("mapSubtitle")}
          </p>
        </div>

        {/* Quick Contacts details */}
        <div className="flex flex-wrap gap-3 text-xs">
          <div className="bg-[#0e172e] border border-pink-500/25 px-3.5 py-2 rounded-xl flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-pink-400" />
            <div>
              <span className="block text-[9.5px] text-pink-300 font-bold uppercase">{t("footerPhoneTitle")}:</span>
              <a href="tel:+996507557699" className="font-mono font-bold text-pink-400 hover:underline">
                +996 (507) 55-76-99
              </a>
            </div>
          </div>
          <div className="bg-[#0e172e] border border-pink-500/25 px-3.5 py-2 rounded-xl flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-pink-400" />
            <div>
              <span className="block text-[9.5px] text-pink-300 font-bold uppercase">{t("footerHoursTitle")}:</span>
              <span className="font-bold text-pink-400">{t("workingHoursVal")}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Route Controls and Land Marks picker */}
        <div className="lg:col-span-4 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Address Badge */}
            <div className="bg-[#0a0f24] border border-pink-500/30 text-pink-400 rounded-2xl p-4 space-y-2">
              <span className="font-semibold text-pink-300 text-[10.5px] uppercase tracking-wider block">{t("mapAddressLabel")}</span>
              <p className="font-sans font-black text-sm text-pink-400 leading-snug">
                {t("addressShort")} <br />
                <span className="text-xs font-normal text-pink-300 leading-normal block mt-1">
                  {t("addressDetails")}
                </span>
              </p>
            </div>

            {/* Landmarks Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-pink-300 block flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                {t("mapRoutePrompt")}
              </label>
              
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setSelectedOriginId("")}
                  className={`w-full p-3 rounded-xl border text-xs text-left transition-all font-semibold flex items-center justify-between ${
                    selectedOriginId === ""
                      ? "border-pink-500 bg-pink-500/10 text-pink-300 font-black ring-1 ring-pink-500/20"
                      : "border-pink-500/10 hover:border-pink-500/30 bg-[#0e172e] text-pink-300"
                  }`}
                >
                  <span>📍 {t("mapRouteNone")}</span>
                  {selectedOriginId === "" && <div className="w-1.5 h-1.5 bg-pink-400 rounded-full" />}
                </button>

                {STARTING_LANDMARKS.map((landmark) => (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => setSelectedOriginId(landmark.id)}
                    className={`w-full p-3 rounded-xl border text-xs text-left transition-all flex flex-col justify-between gap-0.5 ${
                      selectedOriginId === landmark.id
                        ? "border-pink-500 bg-pink-500/10 text-pink-300 font-black ring-1 ring-pink-500/20"
                        : "border-pink-500/10 hover:border-pink-500/30 bg-[#0e172e] text-gray-400 hover:text-pink-300"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-bold truncate text-pink-400">{landmark.name[language] || landmark.name["kg"]}</span>
                      {selectedOriginId === landmark.id && <div className="w-1.5 h-1.5 bg-pink-400 rounded-full shrink-0 ml-1" />}
                    </div>
                    <span className="text-[10px] text-pink-300 font-medium font-sans">{landmark.desc[language] || landmark.desc["kg"]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Real-time 2GIS launch directions block */}
          {selectedLandmark ? (
            <div className="p-4 bg-pink-500/10 border border-pink-500/25 rounded-2xl space-y-3 text-[11.5px] text-pink-300">
              <div className="flex items-center gap-1.5 font-bold uppercase text-[10px] text-pink-400">
                <span className="w-2 h-2 bg-pink-500 rounded-full animate-ping" />
                {t("mapRouteReady")}
              </div>
              <p className="leading-snug text-pink-200">
                {t("mapRouteDesc")}
              </p>
              <a
                href={selectedLandmark.routeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2 bg-gradient-to-r from-pink-600 to-pink-500 text-white rounded-lg font-bold flex items-center justify-center gap-1.5 hover:from-pink-500 hover:to-pink-400 transition-all font-sans"
              >
                <Compass className="w-4 h-4" />
                <span>{t("mapBtnStart")}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ) : (
            <div className="p-4 bg-[#0a0f24] border border-pink-500/20 rounded-2xl space-y-2 text-[11.5px] text-pink-300">
              <span className="font-bold text-pink-400 block uppercase text-[10px]">{t("mapDirectLinks")}</span>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={direct2gisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-pink-500/20 bg-pink-500/5 rounded-xl text-center hover:bg-pink-500/15 transition-all text-[11px] font-bold text-pink-400 flex items-center justify-center gap-1"
                >
                  <span>{t("mapBtnCard")}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={generalRoute2gisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-pink-500/20 bg-pink-500/5 rounded-xl text-center hover:bg-pink-500/15 transition-all text-[11px] font-bold text-pink-400 flex items-center justify-center gap-1"
                >
                  <span>{t("mapBtnDraw")}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          {/* Quick instructions Footer */}
          <div className="p-3.5 bg-[#0e172e] border border-pink-500/20 rounded-xl flex gap-2.5 items-start">
            <Info className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
            <p className="text-[10.5px] text-pink-300 leading-normal">
              {t("mapInstruction")}
            </p>
          </div>
        </div>

        {/* Right Side: 2GIS Embedded Iframe Container */}
        <div className="lg:col-span-8 rounded-3xl border border-pink-500/25 overflow-hidden relative shadow-inner min-h-[420px] lg:min-h-[500px] bg-[#050a1d] h-[420px] lg:h-auto">
          <iframe
            src={widgetSrc}
            className="absolute inset-0 w-full h-full"
            style={{ border: 0 }}
            title="Interactive 2GIS Map for ЧАЧ ТАРАЧ ЗАМАНБАП"
            scrolling="no"
          />
        </div>

      </div>

    </div>
  );
};
