import React, { useState } from "react";
import { Barber, SalonService, Appointment } from "../types";
import { Calendar, Clock, Scissors, Check, Award, Printer, ShieldCheck, Ticket } from "lucide-react";
import { useLanguage } from "../translations";
import { getServiceTranslation, getBarberTranslation } from "../dataTranslations";

interface BookingSystemProps {
  services: SalonService[];
  barbers: Barber[];
  defaultStyleName?: string | null;
}

export const BookingSystem: React.FC<BookingSystemProps> = ({
  services,
  barbers,
  defaultStyleName,
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");
  const [selectedBarberId, setSelectedBarberId] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("2026-06-20");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [specialMessage, setSpecialMessage] = useState<string>("");

  // Reservation outcome
  const [appointment, setAppointment] = useState<Appointment | null>(null);

  const { language, t } = useLanguage();

  // Available Time Slots Grid
  const timeSlots = ["09:00", "10:00", "11:00", "12:30", "13:30", "14:30", "15:30", "16:30", "17:30", "18:30"];

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceId || !selectedBarberId || !selectedTime || !customerName || !customerPhone) {
      alert(
        language === "en" 
          ? "Please fill in all requested fields" 
          : language === "ru"
          ? "Пожалуйста, заполните все обязательные поля"
          : "Сураныч, бардык кутучаларды толтуруңуз"
      );
      return;
    }

    // Generate random booking code
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const bookingCode = `CHACH-2026-${randomNum}`;

    const newApp: Appointment = {
      id: Math.random().toString(),
      customerName,
      customerPhone,
      serviceId: selectedServiceId,
      barberId: selectedBarberId,
      date: selectedDate,
      time: selectedTime,
      notes: specialMessage + (defaultStyleName ? ` | ${language === "en" ? "Selected haircut preview" : language === "ru" ? "Выбранная стрижка" : "Тандалган кыркуу үлгүсү"}: ${defaultStyleName}` : ""),
      bookingCode,
    };

    setAppointment(newApp);
    setStep(4);
  };

  const rawService = services.find((s) => s.id === selectedServiceId);
  const rawBarber = barbers.find((b) => b.id === selectedBarberId);

  const currentServiceTrans = rawService ? getServiceTranslation(rawService.id, language) : null;
  const currentBarberTrans = rawBarber ? getBarberTranslation(rawBarber.id, language) : null;

  const currentServiceName = currentServiceTrans?.name || rawService?.name || "";
  const currentBarberName = currentBarberTrans?.name || rawBarber?.name || "";

  // Handle restarting
  const handleResetBooking = () => {
    setStep(1);
    setSelectedServiceId("");
    setSelectedBarberId("");
    setSelectedTime("");
    setCustomerName("");
    setCustomerPhone("");
    setSpecialMessage("");
    setAppointment(null);
  };

  return (
    <div id="booking-system-root" className="w-full max-w-3xl mx-auto bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-2xl text-left">
      
      {/* Title block */}
      <div className="border-b border-slate-50 pb-5 mb-6 flex flex-wrap gap-2 items-center justify-between">
        <div>
          <h3 className="font-sans font-black text-slate-950 text-lg tracking-tight uppercase flex items-center gap-1.5">
            <Calendar className="w-5 h-5 text-amber-500" />
            {language === "en" ? "ONLINE APPOINTMENT RESERVATION" : language === "ru" ? "ОНЛАЙН ЗАПИСЬ И БРОНИРОВАНИЕ" : "ОНЛАЙН КАТТОО / БРОНДОО СИСТЕМАСЫ"}
          </h3>
          <p className="text-xs text-slate-500">
            {language === "en" 
              ? "Book your slot in simple steps to stay ahead of the line and save precious time" 
              : language === "ru"
              ? "Запищитесь к мастеру в пару кликов, чтобы гарантировать лучшее время приема"
              : "Бир нече кадамда чач тарачка кезекке жазылып, убактыңызды сактаңыз"}
          </p>
        </div>

        {/* Dynamic status badges */}
        {step < 4 && (
          <div className="flex items-center gap-1 bg-slate-950 border border-slate-850 text-[10.5px] text-slate-100 px-3 py-1 font-semibold rounded-lg font-mono">
            {language === "en" ? "STEP" : language === "ru" ? "ШАГ" : "КАДАМ"} {step} / 3
          </div>
        )}
      </div>

      {step < 4 && (
        <div className="flex gap-1.5 justify-between max-w-md mx-auto mb-6 text-[11px] font-sans font-bold">
          <div className={`flex-1 text-center pb-2 border-b-2 transition-all ${step >= 1 ? "border-amber-500 text-slate-900" : "border-slate-100 text-slate-400"}`}>
            {language === "en" ? "1. Select Service" : language === "ru" ? "1. Выбор услуги" : "1. Кызмат тандаңыз"}
          </div>
          <div className={`flex-1 text-center pb-2 border-b-2 transition-all ${step >= 2 ? "border-amber-500 text-slate-900" : "border-slate-100 text-slate-400"}`}>
            {language === "en" ? "2. Choose Barber" : language === "ru" ? "2. Выбор мастера" : "2. Мастер тандаңыз"}
          </div>
          <div className={`flex-1 text-center pb-2 border-b-2 transition-all ${step >= 3 ? "border-amber-500 text-slate-900" : "border-slate-100 text-slate-400"}`}>
            {language === "en" ? "3. Book Time" : language === "ru" ? "3. Подтвердить" : "3. Кезекти ырастаңыз"}
          </div>
        </div>
      )}

      {/* STEP 1: SELECT SALON SERVICE */}
      {step === 1 && (
        <div className="space-y-4 animate-fade-in">
          <h4 className="font-sans font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">
            {language === "en" ? "Step 1: Select your preferred salon treatment" : language === "ru" ? "Шаг 1: Выберите интересующую услугу салона" : "Кадам 1: Каалаган салон кызматын белгилеңиз"}
          </h4>
          
          <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
            {services.map((service) => {
              const trans = getServiceTranslation(service.id, language);
              return (
                <button
                  key={service.id}
                  id={`service-row-id-${service.id}`}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start justify-between transition-all group ${
                    selectedServiceId === service.id
                      ? "border-amber-500 bg-amber-500/5 ring-1 ring-amber-500/20"
                      : "border-slate-100 hover:border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <div className="space-y-1 max-w-[80%] text-left">
                    <div className="font-sans font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <Scissors className="w-3.5 h-3.5 text-amber-500 group-hover:rotate-12 transition-all" />
                      <span>{trans.name || service.name}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-normal">{trans.description || service.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block font-sans font-black text-slate-900 text-sm">{service.price} {language === "en" ? "KGS" : "сом"}</span>
                    <span className="block text-[10px] text-slate-400 font-bold font-sans">⏰ {trans.duration || service.duration}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              id="btn-goto-step-2"
              onClick={() => {
                if (!selectedServiceId) {
                  alert(language === "en" ? "Please select a service first!" : language === "ru" ? "Пожалуйста, сначала выберите услугу!" : "Сураныч, адегенде салондун кызматын тандаңыз!");
                  return;
                }
                setStep(2);
              }}
              className="bg-slate-950 font-sans font-bold text-xs text-white hover:bg-amber-500 hover:text-slate-950 px-6 py-3 rounded-2xl transition-all shadow active:scale-95 flex items-center gap-1"
            >
              {language === "en" ? "Continue to Next step →" : language === "ru" ? "Продолжить далее →" : "Кийинки кадамга өтүү →"}
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: CHOOSE THE MASTER BARBER */}
      {step === 2 && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-sans font-bold text-slate-900 text-xs uppercase tracking-wider">
              {language === "en" ? "Step 2: Choose your professional specialist" : language === "ru" ? "Шаг 2: Выберите профессионального мастера" : "Кадам 2: Чач кыркуучу жеке мастериңизди тандаңыз"}
            </h4>
            <button onClick={() => setStep(1)} className="text-[10.5px] text-slate-400 hover:text-slate-900 font-bold underline">
              {language === "en" ? "Back to services" : language === "ru" ? "Назад к услугам" : "Кызматка кайтуу"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {barbers.map((barber) => {
              const bTrans = getBarberTranslation(barber.id, language);
              return (
                <button
                  key={barber.id}
                  id={`barber-row-id-${barber.id}`}
                  onClick={() => setSelectedBarberId(barber.id)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                    selectedBarberId === barber.id
                      ? "border-amber-500 bg-amber-500/5 ring-1 ring-amber-500/20"
                      : "border-slate-100 hover:border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-900 shrink-0 flex items-center justify-center font-bold text-slate-100 font-sans text-xs">
                    {barber.name.substring(0, 2).toUpperCase()}
                  </div>

                  <div className="space-y-0.5 text-left">
                    <div className="font-sans font-bold text-slate-950 text-sm flex items-center gap-1">
                      <span>{bTrans.name || barber.name}</span>
                      <Check className={`w-3.5 h-3.5 text-amber-500 ${selectedBarberId === barber.id ? "opacity-100" : "opacity-0"}`} />
                    </div>
                    <p className="text-[10.5px] text-slate-400">{bTrans.role || barber.role}</p>
                    <p className="text-[9.5px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded font-bold inline-block">
                      ⭐ {barber.rating} ({bTrans.experience || barber.experience} {language === "en" ? "exp" : "тажрыйба"})
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="border border-slate-200 font-sans font-medium text-xs text-slate-600 hover:bg-slate-50 px-5 py-3 rounded-2xl transition-all"
            >
              {language === "en" ? "Back" : language === "ru" ? "Назад" : "Артка кайтуу"}
            </button>
            <button
              id="btn-goto-step-3"
              onClick={() => {
                if (!selectedBarberId) {
                  alert(language === "en" ? "Please select a master barber!" : language === "ru" ? "Пожалуйста, выберите мастера!" : "Сураныч, кызмат көрсөтүүчү чач устаны тандаңыз!");
                  return;
                }
                setStep(3);
              }}
              className="bg-slate-950 font-sans font-bold text-xs text-white hover:bg-amber-500 hover:text-slate-950 px-6 py-3 rounded-2xl transition-all shadow active:scale-95"
            >
              {language === "en" ? "Continue to Next step →" : language === "ru" ? "Продолжить далее →" : "Кийинки кадамга өтүү →"}
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: PICK DATE/TIME & USER DETAILS */}
      {step === 3 && (
        <form onSubmit={handleCreateAppointment} className="space-y-5 animate-fade-in">
          <div className="flex justify-between items-center mb-1">
            <h4 className="font-sans font-bold text-slate-900 text-xs uppercase tracking-wider">
              {language === "en" ? "Step 3: Define time details & your information" : language === "ru" ? "Шаг 3: Выберите время и укажите контакты" : "Кадам 3: Убакытты жана өздүк маалыматыңызды киргизиңиз"}
            </h4>
            <button onClick={() => setStep(2)} className="text-[10.5px] text-slate-400 hover:text-slate-900 font-bold underline">
              {language === "en" ? "Back to masters" : language === "ru" ? "Назад к мастерам" : "Мастерге кайтуу"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {/* Input Date selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {language === "en" ? "Choose appointment date:" : language === "ru" ? "Выберите дату записи:" : "Кун тандаңыз:"}
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={selectedDate}
                  min="2026-06-19"
                  max="2026-06-30"
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200 font-sans"
                  required
                />
              </div>
            </div>

            {/* Time Slots Grid Picker */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {language === "en" ? "Select free time slot:" : language === "ru" ? "Выберите свободное время:" : "Бош убакытты тандаңыз:"}
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {timeSlots.map((time) => (
                  <button
                    type="button"
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2 rounded-xl text-xs font-semibold text-center font-sans tracking-wide transition-all ${
                      selectedTime === time
                        ? "bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/10 scale-102"
                        : "bg-slate-50 border border-slate-100 hover:border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-50 my-2" />

          {/* Customer personal details inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {language === "en" ? "Your full name:" : language === "ru" ? "Ваше имя и фамилия:" : "Сиздин толук аты-жөнүңүз:"}
              </label>
              <input
                type="text"
                placeholder={language === "en" ? "Mark Twain" : language === "ru" ? "Александр Пушкин" : "Мисалы: Азамат Марат уулу"}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {language === "en" ? "Active contact number:" : language === "ru" ? "Контактный номер телефона:" : "Байланыш телефонуңуз:"}
              </label>
              <input
                type="tel"
                placeholder="E.g., +996 507 557699"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200 font-sans"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              {language === "en" ? "Special notes / message (optional):" : language === "ru" ? "Комментарий к записи или пожелания (опционально):" : "Мастерге атайын билдирүү же прическа эскертүүсү:"}
            </label>
            <input
              type="text"
              placeholder={language === "en" ? "E.g. low-skin fade" : "Кошумча каалоолор..."}
              value={specialMessage}
              onChange={(e) => setSpecialMessage(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-200"
            />
          </div>

          {/* Auto-selected virtual try on hairstyle warning */}
          {defaultStyleName && (
            <div className="bg-emerald-50 text-emerald-900 p-3 rounded-2xl text-[10.5px] border border-emerald-100 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
              <p>
                {language === "en" 
                  ? `Applied! Selected Virtual Haircut (${defaultStyleName}) has been bound to this pass.`
                  : language === "ru"
                  ? `Применено! Выбранная виртуальная стрижка (${defaultStyleName}) привязана к этой записи.`
                  : `Аныкталды! Тандалган виртуалдык чач стили (${defaultStyleName}) кабыл алуу кезек катыңызга дароо катталат.`}
              </p>
            </div>
          )}

          {/* Action Choice buttons */}
          <div className="pt-4 flex justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="border border-slate-200 font-sans font-medium text-xs text-slate-600 hover:bg-slate-50 px-5 py-3 rounded-2xl transition-all"
            >
              {language === "en" ? "Back" : language === "ru" ? "Назад" : "Артка кайтуу"}
            </button>
            <button
              type="submit"
              id="btn-confirm-booking"
              className="bg-emerald-600 font-sans font-extrabold text-xs text-white hover:bg-emerald-500 px-7 py-3 rounded-2xl transition-all shadow shadow-emerald-500/20 active:scale-95"
            >
              {language === "en" ? "Confirm Reservation (Book)" : language === "ru" ? "Подтвердить запись" : "Брондоону ырастоо (Кезек алуу)"}
            </button>
          </div>
        </form>
      )}

      {/* STEP 4: GORGEOUS CHECKOUT TICKET OUTCOME */}
      {step === 4 && appointment && (
        <div className="space-y-6 text-center animate-fade-in">
          
          {/* Successful result header */}
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-3 shadow shadow-emerald-600/5">
              <ShieldCheck className="w-6 h-6 animate-pulse" />
            </div>
            <h4 className="font-sans font-black text-slate-900 text-lg uppercase tracking-tight">
              {language === "en" ? "APPOINTMENT BOOKED!" : language === "ru" ? "ВЫ УСПЕШНО ЗАПИСАНЫ!" : "КЕЗЕК ИЙГИЛИКТҮҮ АЛЫНДЫ!"}
            </h4>
            <p className="text-[11px] text-slate-400 mt-1">
              {language === "en" 
                ? "Screenshot this digital ticket or show it to your barber on arrival to claim preferred slot." 
                : language === "ru"
                ? "Сделайте скриншот этого талона или покажите его мастеру при входе в салон."
                : "Төмөндөгү билетти смартфонуңузга скриншот кылып сактаңыз же чач устага көрсөтүңүз"}
            </p>
          </div>

          {/* GORGEOUS DESIGN TICKET / PASS */}
          <div className="w-full max-w-sm mx-auto bg-slate-950 text-white rounded-3xl overflow-hidden shadow-2xl relative border border-slate-800">
            
            {/* Top golden notch header card */}
            <div className="bg-gradient-to-r from-amber-600 to-amber-400 p-4.5 text-slate-950 font-black font-sans flex items-center justify-between">
              <div className="text-left leading-none uppercase">
                <span className="text-[8.5px] opacity-75 font-bold tracking-wider block">{language === "en" ? "DIGITAL RECTICKET" : language === "ru" ? "ЦИФРОВОЙ ТАЛОН ЗАПИСИ" : "САНАРИПТИК БИЛЕТ PASSPORT"}</span>
                <span className="text-xs tracking-tight block mt-0.5">{t("logoTitle")}</span>
              </div>
              <Ticket className="w-5 h-5 shrink-0" />
            </div>

            {/* Main Ticket body */}
            <div className="p-6 space-y-4 text-left font-sans">
              
              {/* Receipt details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[9.5px] text-slate-400 block uppercase font-bold">{language === "en" ? "Customer:" : language === "ru" ? "Клиент:" : "Бейтап Кардар:"}</span>
                  <span className="text-xs font-black text-white">{appointment.customerName}</span>
                </div>
                <div>
                  <span className="text-[9.5px] text-slate-400 block uppercase font-bold">{language === "en" ? "Contact phone:" : language === "ru" ? "Телефон:" : "Байланыш тел:"}</span>
                  <span className="text-xs font-mono text-slate-100 block mt-0.5">{appointment.customerPhone}</span>
                </div>
              </div>

              <div className="h-px bg-slate-900" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[9.5px] text-slate-400 block uppercase font-bold">{language === "en" ? "Service booked:" : language === "ru" ? "Выбранная услуга:" : "Салон кызматы:"}</span>
                  <span className="text-xs text-amber-300 font-bold block">{currentServiceName}</span>
                  <span className="text-[10px] text-slate-400 font-medium font-sans">({rawService?.price} {language === "en" ? "KGS" : "сом"})</span>
                </div>
                <div>
                  <span className="text-[9.5px] text-slate-400 block uppercase font-bold">{language === "en" ? "Selected Time:" : language === "ru" ? "Дата и Время:" : "Чач кыркуу убактысы:"}</span>
                  <span className="text-xs text-white font-bold block mt-0.5">🗓️ {appointment.date}</span>
                  <span className="text-xs text-amber-300 font-bold block">⏰ {appointment.time}</span>
                </div>
              </div>

              <div className="h-px bg-slate-900" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[9.5px] text-slate-400 block uppercase font-bold font-sans">{language === "en" ? "Barber Master:" : language === "ru" ? "Стилист-Мастер:" : "Чач уста (Barber):"}</span>
                  <span className="text-xs font-black text-white">{currentBarberName}</span>
                </div>
                <div>
                  <span className="text-[9.5px] text-slate-400 block uppercase font-bold font-sans">{language === "en" ? "Pass Code ID:" : language === "ru" ? "Номер брони:" : "Уникалдуу Брон Керек:"}</span>
                  <span className="text-xs font-mono font-bold text-amber-500 block tracking-wider mt-0.5">{appointment.bookingCode}</span>
                </div>
              </div>

              {appointment.notes && (
                <>
                  <div className="h-px bg-slate-900" />
                  <div>
                    <span className="text-[9.1px] text-slate-400 block uppercase font-bold mb-0.5">{language === "en" ? "Personal preferences remarks:" : language === "ru" ? "Дополнительные пожелания к записи:" : "Жазылган кошумча эскертүү:"}</span>
                    <p className="text-[11px] text-slate-300 leading-normal italic">{appointment.notes}</p>
                  </div>
                </>
              )}

              {/* Barcode/Styling graphic */}
              <div className="pt-4 border-t border-dashed border-slate-900 flex flex-col items-center">
                <div className="flex bg-white p-2 text-slate-900 rounded-lg gap-0.5 h-8 w-full max-w-[240px] items-stretch justify-center">
                  <span className="w-1 bg-black inline-block"></span>
                  <span className="w-0.5 bg-black inline-block"></span>
                  <span className="w-1.5 bg-black inline-block"></span>
                  <span className="w-1 bg-black inline-block"></span>
                  <span className="w-0.5 bg-black inline-block"></span>
                  <span className="w-1.5 bg-black inline-block"></span>
                  <span className="w-1 bg-black inline-block"></span>
                  <span className="w-2.5 bg-black inline-block"></span>
                  <span className="w-1.5 bg-black inline-block"></span>
                  <span className="w-0.5 bg-black inline-block"></span>
                  <span className="w-1 bg-black inline-block"></span>
                  <span className="w-1 bg-black inline-block"></span>
                </div>
                <span className="text-[8px] text-slate-550 font-mono tracking-widest mt-1">*{appointment.bookingCode}*</span>
              </div>

            </div>

            {/* Visual circle notches left/right to look native paper ticket */}
            <div className="absolute left-[-10px] bottom-[58px] w-5 h-5 bg-white rounded-full border-r border-slate-800" />
            <div className="absolute right-[-10px] bottom-[58px] w-5 h-5 bg-white rounded-full border-l border-slate-800" />
          </div>

          {/* Quick print helper button */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => { window.print(); }}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 font-medium text-xs text-slate-700 rounded-xl transition-all active:scale-95 flex items-center gap-1"
            >
              <Printer className="w-4 h-4" /> {language === "en" ? "Print Receipt Ticket" : language === "ru" ? "Распечатать квитанцию" : "Билетти басып чыгаруу"}
            </button>
            <button
              onClick={handleResetBooking}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 font-sans font-bold text-xs text-slate-950 rounded-xl transition-all shadow-md active:scale-95"
            >
              {language === "en" ? "Book New Appointment" : language === "ru" ? "Записаться на другое время" : "Жаңы кезекке жазылуу"}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
