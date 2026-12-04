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
// تشغيل السيرفر
// ==========================================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
