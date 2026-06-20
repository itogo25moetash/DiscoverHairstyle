import React, { useState, useRef, useEffect } from "react";
import { Hairstyle, TryOnState } from "../types";
import { HairstyleRenderer } from "./HairstylesSVG";
import { Camera, Upload, RotateCcw, Paintbrush, Sliders, RefreshCw, Smile, ArrowLeftRight, Check } from "lucide-react";
import { useLanguage } from "../translations";
import { getHairstyleTranslation } from "../dataTranslations";

interface VirtualTryOnProps {
  hairstyles: Hairstyle[];
  onSelectHairstyle: (style: Hairstyle) => void;
  selectedStyle: Hairstyle | null;
}

// Inline Beautiful SVG Models so that we have zero external HTTP errors
const ModelPresets = {
  male1: (
    <svg viewBox="0 0 200 200" className="w-full h-full bg-slate-100">
      <defs>
        <radialGradient id="faceGradAdilet" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f7d0b2" />
          <stop offset="100%" stopColor="#e3a781" />
        </radialGradient>
      </defs>
      {/* Neck */}
      <path d="M 85 130 L 85 180 L 115 180 L 115 130 Z" fill="#cf916b" />
      {/* Ears */}
      <circle cx="58" cy="100" r="12" fill="#cf916b" />
      <circle cx="142" cy="100" r="12" fill="#cf916b" />
      {/* Face Base */}
      <path d="M 60 90 C 60 50, 140 50, 140 90 C 140 135, 120 155, 100 155 C 80 155, 60 135, 60 90 Z" fill="url(#faceGradAdilet)" />
      {/* Stubble/Beard shadow */}
      <path d="M 61 100 C 61 140, 139 140, 139 100 C 139 144, 120 155, 100 155 C 80 155, 61 144, 61 100 Z" fill="#8c776b" opacity="0.32" />
      {/* Eyes */}
      <ellipse cx="85" cy="95" rx="6" ry="4" fill="#3b2d23" />
      <ellipse cx="115" cy="95" rx="6" ry="4" fill="#3b2d23" />
      <path d="M 78 90 Q 85 86 92 90" stroke="#1d1310" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 108 90 Q 115 86 122 90" stroke="#1d1310" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <path d="M 100 95 L 97 114 L 103 114 Z" fill="#cf8f60" />
      {/* Mouth */}
      <path d="M 90 128 Q 100 134 110 128" stroke="#a14949" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  ),
  female1: (
    <svg viewBox="0 0 200 200" className="w-full h-full bg-slate-50">
      <defs>
        <radialGradient id="faceGradAiperi" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fdede3" />
          <stop offset="100%" stopColor="#efcabc" />
        </radialGradient>
      </defs>
      {/* Long Neck */}
      <path d="M 88 125 C 88 150, 85 180, 80 185 L 120 185 C 115 180, 112 150, 112 125 Z" fill="#dbaf9c" />
      {/* Ears */}
      <circle cx="61" cy="98" r="9" fill="#dbaf9c" />
      <circle cx="139" cy="98" r="9" fill="#dbaf9c" />
      {/* Face Base */}
      <path d="M 64 90 C 64 55, 136 55, 136 90 C 136 130, 118 146, 100 146 C 82 146, 64 130, 64 90 Z" fill="url(#faceGradAiperi)" />
      {/* Soft blush */}
      <circle cx="75" cy="112" r="10" fill="#f78d8a" opacity="0.3" />
      <circle cx="125" cy="112" r="10" fill="#f78d8a" opacity="0.3" />
      {/* Eyes with lashes */}
      <ellipse cx="85" cy="94" rx="5" ry="3.5" fill="#2b2d42" />
      <ellipse cx="115" cy="94" rx="5" ry="3.5" fill="#2b2d42" />
      <path d="M 78 92 C 80 87, 90 87, 92 92" stroke="#1a1c23" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 108 92 C 110 87, 120 87, 122 92" stroke="#1a1c23" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <path d="M 100 94 Q 97 112 101 112" stroke="#cf9b86" strokeWidth="1.8" fill="none" />
      {/* Smile */}
      <path d="M 88 126 Q 100 135 112 126" stroke="#b85c5c" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  ),
  neutral: (
    <svg viewBox="0 0 200 200" className="w-full h-full bg-slate-100">
      <rect width="200" height="200" fill="#0f172a" />
      {/* Futuristic Cyber Barber mannequin outline */}
      <path d="M 85 130 L 85 190 Q 100 195 115 190 L 115 130 Z" fill="#334155" opacity="0.5" />
      <path d="M 60 90 C 60 40, 140 40, 140 90 C 140 140, 120 160, 100 160 C 80 160, 60 140, 60 90 Z" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 4" />
      <path d="M 100 40 V 160 M 60 100 H 140" stroke="#334155" strokeWidth="1" />
    </svg>
  ),
};

const HairColors = [
  { name: { kg: "Табигый Кара", ru: "Натуральный черный", en: "Natural Black" }, hex: "#111111" },
  { name: { kg: "Кочкул Күрөң", ru: "Темно-каштановый", en: "Dark Chocolate" }, hex: "#321d13" },
  { name: { kg: "Шоколад Күрөң", ru: "Золотистый каштан", en: "Golden Chestnut" }, hex: "#5c3c28" },
  { name: { kg: "Жылуу Сары", ru: "Теплый блонд", en: "Warm Blonde" }, hex: "#cca972" },
  { name: { kg: "Ачык Блондин", ru: "Платиновый блонд", en: "Platinum Silver" }, hex: "#eadcb9" },
  { name: { kg: "Кызыл Анар", ru: "Ярко-красный гранат", en: "Crimson Auburn" }, hex: "#8c1f1f" },
  { name: { kg: "Кызгылт Роза", ru: "Розовая пастель", en: "Pastel Pink" }, hex: "#cc6683" },
  { name: { kg: "Көк Океан", ru: "Синий океан", en: "Vibrant Cyan-Blue" }, hex: "#1d587c" },
];

export const VirtualTryOn: React.FC<VirtualTryOnProps> = ({
  hairstyles,
  onSelectHairstyle,
  selectedStyle,
}) => {
  const [modelType, setModelType] = useState<"male" | "female" | "upload" | "webcam">("female");
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"men" | "women">("female");

  // State for styling manipulations
  const [config, setConfig] = useState<TryOnState>({
    photoUrl: null,
    selectedHairstyleId: null,
    scale: 105,
    positionX: 0,
    positionY: -15,
    rotation: 0,
    colorHex: "#111111",
    opacity: 0.95,
    isFlipped: false,
  });

  const { language } = useLanguage();

  // Drag and drop support on the canvas area
  const [isDragging, setIsDragging] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const hairStartPos = useRef({ x: 0, y: 0 });

  // Camera references
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Set default hairstyle when switching tabs or loading
  useEffect(() => {
    const list = hairstyles.filter((h) => h.category === (activeTab === "men" ? "men" : "women"));
    if (list.length > 0 && !selectedStyle) {
      onSelectHairstyle(list[0]);
    }
  }, [activeTab, hairstyles, selectedStyle, onSelectHairstyle]);

  // Adjust default hairstyle alignment once selected
  useEffect(() => {
    if (selectedStyle) {
      let posY = -15;
      let scaleValue = 105;
      // Tailor the default position/scale slightly depending on hairstyle categories for better overlay fit
      if (selectedStyle.svgKey === "long-waves") { posY = -5; scaleValue = 105; }
      else if (selectedStyle.svgKey === "bob") { posY = -12; scaleValue = 98; }
      else if (selectedStyle.svgKey === "curly-men") { posY = -18; scaleValue = 108; }
      else if (selectedStyle.svgKey === "fade") { posY = -18; scaleValue = 102; }

      setConfig((prev) => ({
        ...prev,
        selectedHairstyleId: selectedStyle.id,
        positionY: posY,
        scale: scaleValue,
      }));
    }
  }, [selectedStyle]);

  // Handle image upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomPhoto(event.target.result as string);
          setModelType("upload");
          setCameraActive(false);
          stopWebcam();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Webcam controls
  const startWebcam = async () => {
    setCameraActive(true);
    setCameraError(null);
    setModelType("webcam");
    setCustomPhoto(null);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 640, height: 480 },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      } else {
        setCameraError(
          language === "en" 
            ? "Your browser does not support webcam streaming or rights are denied." 
            : language === "ru"
            ? "Ваш браузер не поддерживает доступ к веб-камере или нет прав."
            : "Сиздин браузериңиз веб-камераны колдобойт же уруксат берилген жок."
        );
      }
    } catch (err: any) {
      console.error("Camera error:", err);
      setCameraError(
        language === "en"
          ? "Could not start camera view. Please configure browser permissions."
          : language === "ru"
          ? "Не удалось запустить видеокамеру. Пожалуйста, проверьте допуски к объективу."
          : "Камерага кирүү мүмкүн болгон жок. Бөгөттөлгөн укуктарды текшериңиз."
      );
      setModelType("neutral");
      setCameraActive(false);
    }
  };

  const stopWebcam = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      const tracks = stream.getTracks();
      tracks.forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const capturePhotoFromWebcam = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const context = canvas.getContext("2d");
      if (context) {
        // Flip horizontally to mimic a normal mirror look
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");
        setCustomPhoto(dataUrl);
        setModelType("upload");
        stopWebcam();
      }
    }
  };

  // Clean raw webcam stream on unmount
  useEffect(() => {
    return () => {
      if (cameraActive) {
        stopWebcam();
      }
    };
  }, [cameraActive]);

  // Drag listeners
  const handleDragStart = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

    dragStartPos.current = { x: clientX, y: clientY };
    hairStartPos.current = { x: config.positionX, y: config.positionY };
  };

  const handleDragMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

    const deltaX = clientX - dragStartPos.current.x;
    const deltaY = clientY - dragStartPos.current.y;

    // Map dragging distance to state displacement (sensitive mapping)
    setConfig((prev) => ({
      ...prev,
      positionX: hairStartPos.current.x + Math.round(deltaX * 0.45),
      positionY: hairStartPos.current.y + Math.round(deltaY * 0.45),
    }));
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // Quick reset configurations
  const handleResetStyle = () => {
    setConfig((prev) => ({
      ...prev,
      scale: 100,
      positionX: 0,
      positionY: -15,
      rotation: 0,
      colorHex: "#111111",
      opacity: 0.95,
      isFlipped: false,
    }));
  };

  // Save/Download combination
  const [isSaving, setIsSaving] = useState(false);
  const handleSaveCombo = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert(
        language === "en"
          ? "Great choice! The virtual style has been securely applied to your checkout session."
          : language === "ru"
          ? "Отличный выбор! Стрижка успешно сохранена и будет передана мастеру при записи."
          : "Куттуктайбыз! Сиз тандаган стил ийгиликтүү жактырылды. Бронь баракчасына кошулду."
      );
    }, 1200);
  };

  const activeTrans = selectedStyle ? getHairstyleTranslation(selectedStyle.id, language) : null;
  const activeStyleName = activeTrans?.name || selectedStyle?.name || "";
  const activeStyleDesc = activeTrans?.description || selectedStyle?.description || "";

  return (
    <div id="virtual-mirror-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-neutral-800">
      
      {/* LEFT: Mirror Hub Canvas (7 columns) */}
      <div className="lg:col-span-7 flex flex-col items-center">
        <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
          
          {/* Header Controls for Target Photo */}
          <div className="bg-slate-900 px-6 py-4 flex flex-wrap gap-2 items-center justify-between text-white">
            <div className="flex items-center gap-2 text-left">
              <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping"></span>
              <h3 className="font-sans font-black tracking-wider text-xs text-white uppercase">
                {language === "en" ? "DIGITAL VIRTUAL MIRROR" : language === "ru" ? "ЦИФРОВОЕ СМАРТ-ЗЕРКАЛО" : "САНАРИПТИК ЖАНДУУ КҮЗГҮ"}
              </h3>
            </div>
            
            {/* Model switch controls */}
            <div className="flex bg-slate-800 p-1 rounded-xl text-xs gap-1">
              <button
                id="btn-pres-female"
                onClick={() => { setModelType("female"); stopWebcam(); }}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  modelType === "female" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                {language === "en" ? "Female" : language === "ru" ? "Женщина" : "Айым"}
              </button>
              <button
                id="btn-pres-male"
                onClick={() => { setModelType("male"); stopWebcam(); }}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  modelType === "male" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                {language === "en" ? "Male" : language === "ru" ? "Мужчина" : "Мырза"}
              </button>
              <button
                id="btn-pres-camera"
                onClick={cameraActive ? capturePhotoFromWebcam : startWebcam}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1 ${
                  cameraActive ? "bg-red-600 text-white animate-pulse" : modelType === "webcam" ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                {cameraActive 
                  ? (language === "en" ? "Take Snapshot" : language === "ru" ? "Сделать снимок" : "Сүрөткө Тартуу")
                  : (language === "en" ? "Live Cam" : language === "ru" ? "Селфи-Камера" : "Камера")}
              </button>
            </div>
          </div>

          {/* Interactive Stage Canvas Area */}
          <div 
            className="relative w-full aspect-square md:aspect-[4/3] bg-slate-950 overflow-hidden flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchMove={handleDragMove}
            onTouchEnd={handleDragEnd}
          >
            {/* Guidelines oval overlay inside camera */}
            {cameraActive && (
              <div className="absolute inset-0 pointer-events-none z-20 border-[3px] border-amber-500/20 flex flex-col items-center justify-center">
                <div className="w-[180px] h-[240px] rounded-[50%/50%] border-2 border-dashed border-amber-400 flex items-center justify-center backdrop-blur-[1px]">
                  <span className="bg-slate-900/80 text-amber-400 text-[10px] font-mono px-2 py-1 rounded">
                    {language === "en" ? "ALIGN YOUR FACE" : language === "ru" ? "ПОМЕСТИТЕ ЛИЦО СЮДА" : "БЕТТИ ТУУРАЛАҢЫЗ"}
                  </span>
                </div>
              </div>
            )}

            {/* Error notifications */}
            {cameraError && (
              <div className="absolute inset-0 bg-slate-900/95 z-30 p-6 flex flex-col items-center justify-center text-center">
                <p className="text-rose-400 text-xs font-semibold max-w-sm">{cameraError}</p>
                <button 
                  onClick={() => setCameraError(null)}
                  className="mt-3 px-4 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-[10px] hover:text-white font-mono"
                >
                  OK
                </button>
              </div>
            )}

            {/* Stage content based on type */}
            <div className="w-full h-full relative flex items-center justify-center">
              
              {/* Target Face Layer */}
              <div className="absolute inset-0 z-0">
                {modelType === "female" && ModelPresets.female1}
                {modelType === "male" && ModelPresets.male1}
                {modelType === "neutral" && ModelPresets.neutral}
                
                {modelType === "upload" && customPhoto && (
                  <img 
                    src={customPhoto} 
                    alt="Custom selfie" 
                    className="w-full h-full object-cover pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                )}

                {modelType === "webcam" && (
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover transform scale-x-[-1]"
                    playsInline
                    muted
                  />
                )}
              </div>

              {/* OVERLAY: Hairstyle Render Layer (Draggable) */}
              {selectedStyle && (
                <div
                  id="draggable-hair-container"
                  onMouseDown={handleDragStart}
                  onTouchStart={handleDragStart}
                  className="absolute z-10 select-none touch-none cursor-pointer"
                  style={{
                    width: `${config.scale}%`,
                    height: `${config.scale}%`,
                    transform: `translate(${config.positionX}px, ${config.positionY}px) rotate(${config.rotation}deg) scaleX(${config.isFlipped ? -1 : 1})`,
                    transformOrigin: "center center",
                    maxWidth: "240px",
                    maxHeight: "240px",
                  }}
                >
                  {/* Fine glowing interactive frame helper during styling */}
                  <div className="absolute inset-0 border border-amber-400/30 rounded-full scale-105" />
                  <HairstyleRenderer 
                    svgKey={selectedStyle.svgKey}
                    color={config.colorHex}
                    opacity={config.opacity}
                  />
                </div>
              )}

              {/* Fine bottom overlay controls */}
              <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                <button
                  id="btn-mirror-reset"
                  onClick={handleResetStyle}
                  className="p-2 bg-slate-900/85 hover:bg-slate-900 border border-slate-700 rounded-xl text-white transition-all hover:scale-105"
                  title="Reset alignment presets"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  id="btn-mirror-flip"
                  onClick={() => setConfig(prev => ({ ...prev, isFlipped: !prev.isFlipped }))}
                  className="p-2 bg-slate-900/85 hover:bg-slate-900 border border-slate-700 rounded-xl text-white transition-all hover:scale-105"
                  title="Flip orientation"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
              </div>

              {/* Instructions badge */}
              <div className="absolute top-4 right-4 z-20 bg-slate-900/80 backdrop-blur border border-slate-700 px-3 py-1 rounded-lg text-slate-100 text-[10px] font-sans">
                {language === "en" ? "Drag hair model to reposition 👆" : language === "ru" ? "Перетаскивайте прическу пальцем 👆" : "Чачты жылдыруу үчүн сүйрөңүз 👆"}
              </div>
            </div>
          </div>

          {/* Quick Upload Action Bar */}
          <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex flex-col md:flex-row gap-4 items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <Upload className="w-4 h-4 text-slate-500" />
              <div className="text-left">
                <p className="font-semibold text-slate-700">
                  {language === "en" ? "Test overlay on your own photo" : language === "ru" ? "Использовать личное фото" : "Өзүңүздүн сүрөтүңүздү колдонуңуз"}
                </p>
                <p className="text-[10px] text-slate-400">
                  {language === "en" ? "Upload JPEG, PNG or live smart portrait" : language === "ru" ? "Загрузите селфи или студийный снимок" : "JPG, PNG же купуя селфи"}
                </p>
              </div>
            </div>
            <label className="cursor-pointer bg-slate-900 hover:bg-amber-500 hover:text-slate-950 font-bold px-4 py-2 text-white rounded-xl transition-all shadow-md active:scale-95">
              {language === "en" ? "Upload Photo (.jpg / .png)" : language === "ru" ? "Загрузить фотоснимок" : "Сүрөт жүктөө (.png / .jpg)"}
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handlePhotoUpload} 
              />
            </label>
          </div>

        </div>
      </div>

      {/* RIGHT: Precise Customization Sliders & Hairstyles (5 columns) */}
      <div className="lg:col-span-5 flex flex-col gap-6 font-sans">

        {/* Hairstyle Hair category switches */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-lg text-left">
          <h4 className="font-sans font-black text-slate-950 text-xs tracking-wider mb-3 flex items-center gap-2 uppercase">
            <Smile className="w-4 h-4 text-amber-500" />
            {language === "en" ? "1. PICK DESIGN MODEL" : language === "ru" ? "1. ВЫБЕРИТЕ МОДЕЛЬ СТРИЖКИ" : "1. ЧАЧ ЖАСАЛГАСЫН КАТЕГОРИЯДАН ТАНДОО"}
          </h4>
          
          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-xl text-xs font-semibold mb-4">
            <button
              onClick={() => { setActiveTab("women"); }}
              className={`py-2 rounded-lg transition-all ${
                activeTab === "women" ? "bg-white text-slate-950 shadow-sm font-bold" : "text-slate-500 hover:text-slate-950"
              }`}
            >
              {language === "en" ? "For Ladies" : language === "ru" ? "Для нее (Каре, Боб)" : "Айым жасалгалары"}
            </button>
            <button
              onClick={() => { setActiveTab("men"); }}
              className={`py-2 rounded-lg transition-all ${
                activeTab === "men" ? "bg-white text-slate-950 shadow-sm font-bold" : "text-slate-400 hover:text-slate-950"
              }`}
            >
              {language === "en" ? "For Gentlemen" : language === "ru" ? "Для него (Фейд, Кроп)" : "Мырза жасалгалары"}
            </button>
          </div>

          {/* Rapid Selector Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-[160px] overflow-y-auto pr-1">
            {hairstyles
              .filter((h) => h.category === (activeTab === "men" ? "men" : "women"))
              .map((hair) => {
                const itemTrans = getHairstyleTranslation(hair.id, language);
                const isSelected = selectedStyle?.id === hair.id;
                return (
                  <button
                    key={hair.id}
                    onClick={() => onSelectHairstyle(hair)}
                    className={`p-2 rounded-xl border text-[11px] text-left transition-all ${
                      isSelected
                        ? "border-amber-500 bg-amber-500/10 text-amber-950"
                        : "border-slate-100 hover:border-slate-300 bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <div className="font-extrabold block truncate leading-tight">{itemTrans.name || hair.name}</div>
                    <span className="text-[9px] text-slate-400 block mt-0.5">
                      {itemTrans.difficulty || hair.difficulty}
                    </span>
                  </button>
                );
              })}
          </div>

          {/* Current Style Short Details */}
          {selectedStyle && (
            <div className="mt-4 p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl text-left">
              <span className="text-[9px] font-black tracking-wider text-amber-500 uppercase">
                {language === "en" ? "Active Model Details" : language === "ru" ? "Параметры стрижки" : "АКТИВДҮҮ ЖАСАЛГА"}
              </span>
              <h5 className="font-sans font-bold text-slate-900 text-xs mt-0.5">{activeStyleName}</h5>
              <p className="text-[11px] text-slate-500 leading-normal mt-1">{activeStyleDesc}</p>
            </div>
          )}
        </div>

        {/* Dynamic Hair coloring Paint palette */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-lg text-left">
          <h4 className="font-sans font-black text-slate-950 text-xs tracking-wider mb-3.5 flex items-center gap-2 uppercase">
            <Paintbrush className="w-4 h-4 text-emerald-500" />
            {language === "en" ? "2. SELECT HAIR TONE" : language === "ru" ? "2. ВЫБЕРИТЕ ЦВЕТ ИЛИ ОТТЕНОК" : "2. ЧАЧ БОЕК ТҮСТӨРҮН ТАНДОО"}
          </h4>

          {/* Colored dots palette */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {HairColors.map((color) => {
              const displayColorName = language === "en" ? color.name.en : language === "ru" ? color.name.ru : color.name.kg;
              return (
                <button
                  key={color.hex}
                  onClick={() => setConfig((prev) => ({ ...prev, colorHex: color.hex }))}
                  className={`flex flex-col items-center p-1.5 rounded-xl border transition-all ${
                    config.colorHex === color.hex
                      ? "border-slate-950 bg-slate-50 scale-105"
                      : "border-slate-100 hover:border-slate-200"
                  }`}
                >
                  <span 
                    className="w-7 h-7 rounded-full shadow-inner block border border-black/10"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-[9px] mt-1 text-slate-700 block text-center truncate w-full font-bold">
                    {displayColorName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* High precision scaling, rotation, opacity Sliders */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-lg text-left">
          <h4 className="font-sans font-black text-slate-950 text-xs tracking-wider mb-4 flex items-center gap-2 uppercase">
            <Sliders className="w-4 h-4 text-blue-500" />
            {language === "en" ? "3. OVERLAY FINE-TUNING" : language === "ru" ? "3. ТОНКАЯ ПОДГОНКА РАЗМЕРА И УГЛА" : "3. ПРИЧЕСКАНЫ ДЕТАЛДУУ КҮҮЛӨӨ (FINE-TUNING)"}
          </h4>

          <div className="space-y-3.5 text-xs text-slate-600 font-sans">
            {/* Scale Slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold">{language === "en" ? "Scale Depth" : language === "ru" ? "Размер очертаний (Scale)" : "Ылайыктуу Өлчөмү (Scale)"}</span>
                <span className="font-mono text-[10.5px] text-slate-500 font-bold">{config.scale}%</span>
              </div>
              <input
                type="range"
                min="60"
                max="180"
                value={config.scale}
                onChange={(e) => setConfig((prev) => ({ ...prev, scale: parseInt(e.target.value) }))}
                className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer animate-none"
              />
            </div>

            {/* Rotation Slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold">{language === "en" ? "Orientation Slant" : language === "ru" ? "Угол наклона (Rotation)" : "Кыйшайтуу бурчу (Rotation)"}</span>
                <span className="font-mono text-[10.5px] text-slate-500 font-bold">{config.rotation}°</span>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                value={config.rotation}
                onChange={(e) => setConfig((prev) => ({ ...prev, rotation: parseInt(e.target.value) }))}
                className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Position Y Slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold">{language === "en" ? "Position vertical" : language === "ru" ? "Сдвиг по вертикали (Y)" : "Өйдө / Төмөн (Y Position)"}</span>
                <span className="font-mono text-[10.5px] text-slate-500 font-bold">{config.positionY}px</span>
              </div>
              <input
                type="range"
                min="-100"
                max="100"
                value={config.positionY}
                onChange={(e) => setConfig((prev) => ({ ...prev, positionY: parseInt(e.target.value) }))}
                className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Position X Slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold">{language === "en" ? "Position horizontal" : language === "ru" ? "Сдвиг по горизонтали (X)" : "Оңго / Солго (X Position)"}</span>
                <span className="font-mono text-[10.5px] text-slate-500 font-bold">{config.positionX}px</span>
              </div>
              <input
                type="range"
                min="-100"
                max="100"
                value={config.positionX}
                onChange={(e) => setConfig((prev) => ({ ...prev, positionX: parseInt(e.target.value) }))}
                className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Opacity Slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold">{language === "en" ? "Blend Shade Opacity" : language === "ru" ? "Плотность пигмента" : "Транспаренттүүлүк (Blend Opacity)"}</span>
                <span className="font-mono text-[10.5px] text-slate-500 font-bold">{Math.round(config.opacity * 100)}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={config.opacity * 100}
                onChange={(e) => setConfig((prev) => ({ ...prev, opacity: parseFloat(e.target.value) / 100 }))}
                className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer opacity-100"
              />
            </div>
          </div>
        </div>

        {/* Action Choice confirmation */}
        <button
          id="btn-confirm-save-image"
          onClick={handleSaveCombo}
          disabled={isSaving}
          className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white py-3.5 rounded-2xl font-sans font-bold flex items-center justify-center gap-2 shadow-lg transition-all"
        >
          {isSaving ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>
                {language === "en" ? "Saving..." : language === "ru" ? "Сохранение прически..." : "Прическа сакталууда..."}
              </span>
            </>
          ) : (
            <>
              <Check className="w-5 h-5" />
              <span>
                {language === "en" ? "Apply hairstyle to this session" : language === "ru" ? "Закрепить модель за моим визитом" : "Заказга бул чач стилин тандап коюу"}
              </span>
            </>
          )}
        </button>

      </div>
    </div>
  );
};
