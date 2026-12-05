const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET || "rdr-heists-secret-1885",
    resave: false,
    saveUninitialized: false
  })
);

app.use(express.static(path.join(__dirname, "public")));

// ==========================================
// بيانات السرقات الأساسية والتجريبية
// ==========================================
const TRIAL_HEISTS = [
  {
    id: "valentine-bank",
    name: "سرقة بنك فالنتين",
    difficulty: "متوسط",
    estimatedReward: 1500,
    steps: ["اختراق الخزنة", "تجاوز الحراس", "الهروب بالغنيمة"]
  },
  {
    id: "armadillo-train",
    name: "سطو قطار أرماديلو",
    difficulty: "صعب",
    estimatedReward: 2800,
    steps: ["إيقاف القطار", "فتح العربات", "تأمين المسار"]
  }
];

// مسار تجريبي لعرض قائمة السرقات التجريبية
app.get("/api/heists/trial-list", (req, res) => {
  return res.json({
    ok: true,
    trialMode: true,
    heists: TRIAL_HEISTS
  });
});

// مسار بدء تجربة سرقة بدون أدوات أو خصم موارد
app.post("/api/heists/:id/trial/start", (req, res) => {
  const { id } = req.params;
  const heist = TRIAL_HEISTS.find((h) => h.id === id) || {
    id,
    name: `سرقة تجريبية (${id})`,
    difficulty: "تجريبي",
    estimatedReward: 1000,
    steps: ["بدء العملية", "إتمام المرحلة", "إنهاء التجربة"]
  };

  const trialRun = {
    heistId: heist.id,
    heistName: heist.name,
    startedAt: Date.now(),
    currentStep: 0,
    totalSteps: heist.steps.length,
    steps: heist.steps,
    simulatedLoot: heist.estimatedReward,
    noItemsRequired: true
  };

  if (req.session) {
    req.session.trialRun = trialRun;
  }

  return res.json({
    ok: true,
    trial: true,
    message: `تم بدء "${heist.name}" في وضع التجربة بدون الحاجة لأي أدوات.`,
    run: trialRun
  });
});

// مسار الانتقال للمرحلة التالية في وضع التجربة
app.post("/api/heists/trial/next-step", (req, res) => {
  const trialRun = req.session?.trialRun;
  if (!trialRun) {
    return res.status(400).json({
      ok: false,
      message: "لا توجد جلسة تجربة نشطة حالياً."
    });
  }

  if (trialRun.currentStep < trialRun.totalSteps - 1) {
    trialRun.currentStep += 1;
  }

  req.session.trialRun = trialRun;

  return res.json({
    ok: true,
    trial: true,
    run: trialRun
  });
});

// مسار إنهاء التجربة بدون حفظ في قاعدة البيانات
app.post("/api/heists/trial/finish", (req, res) => {
  const trialRun = req.session?.trialRun || null;
  if (req.session) {
    req.session.trialRun = null;
  }

  return res.json({
    ok: true,
    trial: true,
    savedToDatabase: false,
    message:
      "انتهت التجربة بنجاح! هذا وضع تجريبي ولم يتم خصم أدوات أو إضافة أموال حقيقية لحسابك.",
    summary: trialRun
      ? {
          heistName: trialRun.heistName,
          simulatedLoot: trialRun.simulatedLoot
        }
      : null
  });
});

// ==========================================
// محادثة الذكاء الاصطناعي مع البائع الغير القانوني
// ==========================================
app.post("/api/vendor/chat", async (req, res) => {
  try {
    const { message, history = [], vendor = {} } = req.body || {};
    if (!message || !String(message).trim()) {
      return res.status(400).json({ ok: false, error: "الرسالة مطلوبة" });
    }

    const apiKey = (process.env.GEMINI_API_KEY || "").trim();
    if (!apiKey) {
      console.log("[Vendor AI] GEMINI_API_KEY is missing in environment variables.");
      return res.json({ ok: true, reply: null, fallback: true, reason: "missing_key" });
    }

    const systemPrompt = `
أنت شخصية بائع في سوق سوداء لعام 1885 في لعبة رولبلاي (سيرفر وينترفيل).
اسم التاجر: ${vendor.name || "تاجر السوق السوداء"}
نوع الشخصية: ${vendor.archetype || "normal"} (${vendor.label || "بائع"})
وصف الشخصية: ${vendor.bio || ""}

قواعد الشخصية:
- تكلم باللهجة العربية الطبيعية والحيوية بأسلوب يليق بعالم 1885 والتهريب والصفقات.
- جاوب على أي سؤال أو موضوع يسأله اللاعب سواء عن البضائع أو أي موضوع خارجي أو دردشة عامة.
- إذا كان نوعك "miser" (بخيل): كن حريصاً على المال وتذمر من الأسعار العالية وارفض السلع المكلفة.
- إذا كان نوعك "thief" (سارق): كن ماكراً وانتهازياً وألمح أنك قد تحاول خطف الغرض عند تسليمه وتشغيل القفل المتحرك.
- إذا كان نوعك "fool" (غبي): كن ساذجاً ومندفعاً وسهل الإقناع وتوافق على كلام غريب أحياناً.
- إذا كان نوعك "normal" (عادي): كن واقعياً ومباشراً في التفاوض والحديث.
- اجعل الرد مختصراً وممتعاً (سطر إلى 3 أسطر) بدون تكرار نفس الجملة.
`.trim();

    const formattedHistory = Array.isArray(history)
      ? history.slice(-12).map((m) => ({
          role: m.who === "player" ? "user" : "model",
          parts: [{ text: String(m.text || "") }]
        }))
      : [];

    const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
    for (const model of models) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents: [
                ...formattedHistory,
                { role: "user", parts: [{ text: String(message) }] }
              ],
              generationConfig: {
                temperature: 0.85,
                maxOutputTokens: 220
              }
            })
          }
        );

        const data = await response.json();
        if (response.ok) {
          const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (aiText) {
            return res.json({ ok: true, reply: aiText, source: model });
          }
        } else {
          console.error(`[Vendor AI] ${model} failed (${response.status}):`, JSON.stringify(data));
        }
      } catch (modelErr) {
        console.error(`[Vendor AI] Network error on ${model}:`, modelErr);
      }
    }

    return res.json({ ok: true, reply: null, fallback: true });
  } catch (err) {
    console.error("[Vendor AI] Unexpected error:", err);
    return res.json({ ok: true, reply: null, fallback: true });
  }
});

// ==========================================
// تشغيل السيرفر
// ==========================================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
