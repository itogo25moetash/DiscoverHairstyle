import React from "react";
import { Hairstyle } from "../types";
import { HairstyleRenderer } from "./HairstylesSVG";
import { Flame, Compass, Scissors, ChevronRight } from "lucide-react";
import { useLanguage } from "../translations";
import { getHairstyleTranslation } from "../dataTranslations";

interface HairstyleCatalogProps {
  hairstyles: Hairstyle[];
  onSelectStyle: (style: Hairstyle) => void;
  activeStyleId: string | null;
}

export const HairstyleCatalog: React.FC<HairstyleCatalogProps> = ({
  hairstyles,
  onSelectStyle,
  activeStyleId,
}) => {
  const [filter, setFilter] = React.useState<"all" | "men" | "women">("all");
  const { language, t } = useLanguage();

  const filteredStyles = hairstyles.filter(
    (style) => filter === "all" || style.category === filter
  );

  return (
    <div id="hairstyle-catalog-root" className="space-y-6 text-left">
      {/* Category selector header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-sans font-black text-slate-950 text-xl tracking-tight uppercase flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-500 animate-spin-slow" />
            {language === "kg" ? "КАТАЛОГ: ТРЕНДДЕГИ ЧАЧ ЖАСАЛГАЛАР" : language === "ru" ? "КАТАЛОГ: ТРЕНДОВЫЕ СТРИЖКИ" : "CATALOG: POPULAR HAIRSTYLES"}
          </h3>
          <p className="text-xs text-slate-500">
            {language === "kg" 
              ? "Сиздин ишенимиңизди арттыруучу мыкты заманбап кыркуу моделдери" 
              : language === "ru"
              ? "Современные модели мужских и женских стрижек для выражения вашего стиля"
              : "Bespoke modern haircut selections configured to elevate your unique confidence"}
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl text-xs font-semibold gap-1.5">
          <button
            onClick={() => setFilter("all")}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${
              filter === "all" ? "bg-slate-950 text-white shadow-md shadow-slate-950/20" : "text-slate-500 hover:text-slate-950"
            }`}
          >
            {t("catAll")}
          </button>
          <button
            onClick={() => setFilter("women")}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${
              filter === "women" ? "bg-slate-950 text-white shadow-md shadow-slate-950/20" : "text-slate-500 hover:text-slate-950"
            }`}
          >
            {t("catWomen")}
          </button>
          <button
            onClick={() => setFilter("men")}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${
              filter === "men" ? "bg-slate-950 text-white shadow-md shadow-slate-950/20" : "text-slate-500 hover:text-slate-950"
            }`}
          >
            {t("catMen")}
          </button>
        </div>
      </div>

      {/* Catalog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredStyles.map((style) => {
          const isActive = activeStyleId === style.id;
          const localData = getHairstyleTranslation(style.id, language);
          const localizedName = localData.name || style.name;
          const localizedDesc = localData.description || style.description;
          const localizedPerfectWith = localData.perfectWith || style.perfectWith;
          const localizedDifficulty = localData.difficulty || style.difficulty;

          return (
            <div
              key={style.id}
              className={`bg-white rounded-3xl border transition-all duration-300 flex flex-col justify-between overflow-hidden relative group hover:shadow-2xl hover:-translate-y-1 ${
                isActive
                  ? "border-amber-500 shadow-md ring-1 ring-amber-500/20"
                  : "border-slate-100 hover:border-slate-200"
              }`}
            >
              <div>
                {/* Simulated Hairstyle Outline Display Box */}
                <div className="w-full aspect-[4/3] bg-gradient-to-br from-slate-900 to-slate-950 p-6 flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.06)_1px,_transparent_1px)] bg-[size:14px_14px]" />
                  <div className="absolute top-3 left-3 bg-slate-800/80 backdrop-blur border border-slate-700 font-mono text-[9px] text-slate-300 tracking-wider px-2 py-0.5 rounded uppercase font-bold">
                    {style.category === "men" 
                      ? (language === "en" ? "GENTLEMAN STYLE" : language === "ru" ? "МУЖСКОЙ СТИЛЬ" : "МЫРЗА СТИЛИ")
                      : (language === "en" ? "LADIES CHOICE" : language === "ru" ? "ЖЕНСКИЙ СТИЛЬ" : "АЙЫМ СТИЛИ")}
                  </div>

                  {/* Flame tag for high difficulty or top style */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-amber-500/10 backdrop-blur border border-amber-500/20 px-2 py-0.5 rounded text-amber-400 text-[9.5px] font-bold uppercase">
                    <Flame className="w-3 h-3 animate-pulse" /> {language === "en" ? "TRENDING" : language === "ru" ? "ТРЕНД" : "ТРЕНД"}
                  </div>

                  {/* Central hair visual vector */}
                  <div className="w-28 h-28 transform group-hover:scale-110 transition-all duration-500">
                    <HairstyleRenderer 
                      svgKey={style.svgKey}
                      color="#fcd34d" // Show stylish golden preview
                      opacity={0.9}
                    />
                  </div>
                </div>

                {/* Info and Description */}
                <div className="p-5 text-left space-y-3">
                  <div>
                    <h4 className="font-sans font-black text-slate-900 tracking-tight text-sm uppercase leading-tight group-hover:text-amber-500 transition-all mb-1">
                      {localizedName}
                    </h4>
                    {/* Suitability Badge list */}
                    <div className="flex flex-wrap gap-1">
                      {style.faceShapes.map((shape) => {
                        // Translate the facial shapes inline
                        let shapeLabel = shape;
                        if (language === "ru") {
                          if (shape === "сүйрү") shapeLabel = "овальному";
                          else if (shape === "тегерек") shapeLabel = "круглому";
                          else if (shape === "чарчы") shapeLabel = "квадратному";
                          else if (shape === "үч бурчтуу") shapeLabel = "треугольному";
                          else if (shape === "алмаз") shapeLabel = "ромбовидному";
                        } else if (language === "en") {
                          if (shape === "сүйрү") shapeLabel = "oval";
                          else if (shape === "тегерек") shapeLabel = "round";
                          else if (shape === "чарчы") shapeLabel = "square";
                          else if (shape === "үч бурчтуу") shapeLabel = "heart";
                          else if (shape === "алмаз") shapeLabel = "diamond";
                        }
                        
                        return (
                          <span 
                            key={shape} 
                            className="bg-slate-100 text-slate-600 text-[9px] font-semibold px-2 py-0.5 rounded-lg border border-slate-200/50"
                          >
                            {language === "en" ? `Fits ${shapeLabel}` : language === "ru" ? `К ${shapeLabel} лицу` : `${shapeLabel} бетине`}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-3">
                    {localizedDesc}
                  </p>

                  <div className="h-px bg-slate-50" />

                  {/* Meta stats block */}
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500">
                    <div>
                      <span className="block text-slate-400 font-medium">
                        {language === "en" ? "Styling / Care:" : language === "ru" ? "Уровень ухода:" : "Кам көрүү тартиби:"}
                      </span>
                      <span className={`font-bold ${
                        style.difficulty === "Жөнөкөй" ? "text-emerald-600" : style.difficulty === "Орто" ? "text-amber-600" : "text-rose-600"
                      }`}>{localizedDifficulty}</span>
                    </div>
                    <div>
                      <span className="block text-slate-400 font-medium font-sans">
                        {language === "en" ? "Perfect match:" : language === "ru" ? "Рекомендуем:" : "Жанаша жарашат:"}
                      </span>
                      <span className="font-bold text-slate-700 truncate block">{localizedPerfectWith}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons footer */}
              <div className="p-5 pt-0">
                <button
                  id={`btn-catalog-try-${style.id}`}
                  onClick={() => {
                    onSelectStyle(style);
                    // Scroll to the mirror editor
                    const mirror = document.getElementById("virtual-mirror-root");
                    if (mirror) {
                      mirror.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className={`w-full py-2.5 rounded-2xl text-xs font-sans font-extrabold transition-all flex items-center justify-center gap-1 shadow hover:shadow-lg active:scale-95 ${
                    isActive
                      ? "bg-amber-500 text-slate-950 font-black shadow-amber-500/10"
                      : "bg-slate-950 text-white hover:bg-amber-500 hover:text-slate-950 shadow-slate-950/10"
                  }`}
                >
                  <Scissors className="w-3.5 h-3.5" />
                  {t("heroBtnMirror")}
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
