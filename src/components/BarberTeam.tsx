import React from "react";
import { Barber } from "../types";
import { Star, BadgeCheck, Award } from "lucide-react";
import { useLanguage } from "../translations";
import { getBarberTranslation } from "../dataTranslations";

interface BarberTeamProps {
  barbers: Barber[];
}

export const BarberTeam: React.FC<BarberTeamProps> = ({ barbers }) => {
  const { language, t } = useLanguage();

  return (
    <div className="space-y-6 text-left">
      <div>
        <h3 className="font-sans font-black text-slate-950 text-xl tracking-tight uppercase flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          {language === "en" ? "OUR PROFESSIONAL BARBER TEAM" : language === "ru" ? "НАШИ СТИЛИСТЫ И ВИЗАЖИСТЫ" : "БИЗДИН ЧАЧ УСТАЛАРЫБЫЗ"}
        </h3>
        <p className="text-xs text-slate-500">
          {language === "en" 
            ? "Elite specialists masters completely mastering modern techniques and trendsetting designs" 
            : language === "ru"
            ? "Высококлассные стилисты и топ-колористы, владеющие передовыми мировыми салонными техниками"
            : "Заманбап тенденцияларды толук өздөштүргөн жогорку категориядагы стилисттер"}
        </p>
      </div>

      {/* Grid of Barbers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {barbers.map((barber) => {
          const trans = getBarberTranslation(barber.id, language);
          const localizedName = trans.name || barber.name;
          const localizedRole = trans.role || barber.role;
          const localizedExp = trans.experience || barber.experience;

          return (
            <div
              key={barber.id}
              id={`barber-row-id-${barber.id}`}
              className="bg-white rounded-3xl border border-slate-100 p-5 shadow-lg flex flex-col justify-between hover:shadow-xl transition-all hover:border-slate-200 group"
            >
              <div>
                {/* Profile Avatar simulation with gorgeous salon letter badge */}
                <div className="relative w-full aspect-square bg-gradient-to-tr from-slate-100 to-amber-500/10 rounded-2xl flex items-center justify-center mb-4 overflow-hidden shadow-inner font-black text-6xl text-slate-400 select-none group-hover:scale-102 transition-all">
                  {/* Visual initial */}
                  <span className="opacity-15 font-sans font-black select-none">{localizedName.charAt(0)}</span>
                  
                  {/* Minimalist modern head representation */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center border-4 border-white shadow-md text-white font-serif text-2xl font-bold font-sans">
                      {localizedName.substring(0, 2)}
                    </div>
                  </div>

                  {/* Badge of Certified Professional */}
                  <div className="absolute bottom-2.5 right-2.5 bg-slate-900 border border-slate-700 p-1 rounded-lg text-amber-400">
                    <BadgeCheck className="w-4 h-4" />
                  </div>
                </div>

                {/* Body */}
                <div className="space-y-1.5 text-left font-sans">
                  <div className="flex items-center justify-between">
                    <h4 className="font-sans font-black tracking-tight text-slate-900 text-[13.5px] uppercase leading-tight group-hover:text-amber-500 transition-all">
                      {localizedName}
                    </h4>
                    <div className="flex items-center gap-0.5 bg-slate-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-800">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span>{barber.rating}</span>
                    </div>
                  </div>

                  <p className="text-slate-400 text-[10px] font-mono font-bold uppercase">{localizedRole}</p>
                  <div className="flex gap-1.5 text-[9px] font-semibold text-slate-500">
                    <span>{language === "en" ? "Exp:" : language === "ru" ? "Стаж:" : "Стаж:"} {localizedExp}</span>
                    <span>•</span>
                    <span>{barber.reviewsCount} {language === "en" ? "reviews" : language === "ru" ? "отзывов" : "пикир"}</span>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-normal pt-1.5 min-h-[50px] border-t border-slate-50 mt-2">
                    {language === "en" 
                      ? "Flawlessly handles any complex styling, model haircutting, or bespoke coloring needs at high levels." 
                      : language === "ru"
                      ? "Выполняет безупречные передовые мужские/женские стрижки любой сложности и премиальное окрашивание."
                      : "Каалаган стилди толук, кылдат кыркуу жана заманбап боёо иштерин эң жогорку деңгээлде аткарат."}
                  </p>
                </div>
              </div>

              {/* Specialties and demographics labels */}
              <div className="pt-4 border-t border-slate-100 mt-4 space-y-1.5">
                <span className="text-[9.5px] uppercase tracking-wider block font-bold text-slate-400">
                  {language === "en" ? "Specialties:" : language === "ru" ? "Специализация:" : "Адистиги:"}
                </span>
                <div className="flex flex-wrap gap-1">
                  {barber.specialities.map((tag) => (
                    <span
                      key={tag}
                      className="bg-amber-500/10 text-amber-950 font-semibold text-[9.5px] px-2 py-0.5 rounded-md font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
