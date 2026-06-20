import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Initialize Google Gen AI with process.env.GEMINI_API_KEY
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined in environment variables.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: AI Hair Consultation Advisor
app.post("/api/style-advice", async (req, res) => {
  try {
    const { faceShape, hairType, gender, stylePreference, concerns } = req.body;

    if (!faceShape) {
      return res.status(400).json({ error: "Беттин формасы көрсөтүлүшү керек" });
    }

    const genAI = getGenAI();
    const systemPrompt = `Сиз чач тарач (барбер) жана чач жасалгалоо боюнча кесипкөй жасалма интеллект кеңешчисисиз.
Сизге кардар өзүнүн маалыматтарын берет: беттин формасы, чачынын түрү, жынысы, каалаган стили жана маселелери.
Сиз аларга эң туура келген 3 чач жасалгасын (прическасын) сунуштап, алардын кыргызча аталыштарын жана сүрөттөмөлөрүн беришиңиз керек.
Жоопту СТРИКТҮҮ кыргыз тилинде жазыңыз. Жоопто төмөнкүдөй кооз форматталган бөлүмдөр болушу зарыл:
1. **Жекече талдоо**: Кардардын бет формасына жана чач түрүнө ылайыктуу кыскача түшүндүрмө.
2. **Топ-3 сунушталган чач жасалгасы**:
   - Ар бир жасалганын аталышы, эмне үчүн кардардын бетине/чачына туура келет, жана аны кандай жасалгалоо (styling) керек.
3. **Күтүү жана чачты сактоо сунуштары**: Чачты кантип жууш керек, кандай каражаттар (помада, мом, гел, лак ж.б.) керек.
Ар бир бөлүмдү Markdown форматында кооздоп, позитивдүү, тажрыйбалуу мастер катары жазыңыз.`;

    const prompt = `Кардардын маалыматы:
- Жынысы: ${gender || "Көрсөтүлгөн эмес"}
- Беттин формасы: ${faceShape} (мисалы: сүйрү, тегерек, чарчы, үч бурчтуу, алмаз)
- Чачынын структурасы: ${hairType || "Кадимки"} (түз, тармал, калың, жука, тармал-кыска)
- Каалаган стили: ${stylePreference || "Заманбап жана ыңгайлуу"}
- Чач боюнча негизги көйгөйлөрү же каалоолору: ${concerns || "Жок"}

Ага чач жасалгасын тандоо жана күтүү боюнча мыкты кеңештерди бериңиз.`;

    const response = await genAI.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    const adviceText = response.text || "Кеңеш алууда ката кетти. Сураныч, бир аздан кийин кайра аракет кылыңыз.";
    res.json({ success: true, advice: adviceText });
  } catch (error: any) {
    console.error("AI Advisor error:", error);
    res.status(500).json({
      success: false,
      error: "Ички сервер катасы же бириктирүү убактысы өттү: " + (error.message || ""),
    });
  }
});

// 2. API: Dynamic Conversational Assistant Chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, lang } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Кабарлар берилген жок" });
    }

    const genAI = getGenAI();
    const contents = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.message }]
    }));

    const response = await genAI.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: `Сиз "Чач Тарач Заманбап" (Salon Digital Mirror) санариптик чач тарач салонунун кунт коюп уккан, сылык жана кооз кыргыз тилинде сүйлөгөн виртуалдык администратору Каныкейсиз.
Кардарлар чач кыркуу, сакалга кам көрүү, чач боёо же жазылуу боюнча сурап жатышат.
Аларга аябай достук, сылык жана жагымдуу маанайда жооп бериңиз.
Биздин кооз салондо инновациялык "Санариптик Күзгү" (Virtual Mirror / Виртуальное зеркало) аркылуу чачтын кандай жарашарын алдын ала примерить кылып көрө алышарын айтыңыз.
Кардарды "Онлайн Брондоо" (Online Booking) бөлүмүнөн ыңгайлуу убакытты, каалаган мастерди тандап же телефон номери аркылуу (+996 (507) 55-76-99) жазылууга чакырыңыз.
Эгер кардар кыргыз тилинде жазса, анда таптаза кыргыз тилинде гана жооп жазыңыз. Орусча же англисче жазса, анда ошол тилге ылайык жооп бериңиз.`,
        temperature: 0.7,
      }
    });

    const reply = response.text || "Кечириңиз, түшүнбөй калдым. Сурооңузду кайра жаза аласызбы?";
    res.json({ success: true, reply });
  } catch (error: any) {
    console.error("AI Chat error:", error);
    res.status(500).json({
      success: false,
      error: "Серверде ката жаралды: " + (error.message || ""),
    });
  }
});

// Vite middleware & Static Files Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
