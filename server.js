// ==========================================
// نظام وضع التجربة (Trial / Sandbox Mode)
// ==========================================

// قائمة سرقات افتراضية في حال لم تكن محملة من قاعدة البيانات أو ملف خاص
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

// جلب السرقات المتاحة للتجربة
app.get("/api/heists/trial-list", (req, res) => {
  return res.json({
    ok: true,
    trialMode: true,
    heists: TRIAL_HEISTS
  });
});

// بدء سرقة في وضع التجربة (بدون التحقق من الأدوات أو خصمها)
app.post("/api/heists/:id/trial/start", (req, res) => {
  const { id } = req.params;
  const heist = TRIAL_HEISTS.find((h) => h.id === id) || {
    id,
    name: `سرقة تجريبية (${id})`,
    difficulty: "تجريبي",
    estimatedReward: 1000,
    steps: ["بدء العملية", "إتمام المرحلة", "إنهاء التجربة"]
  };

  // حفظ جلسة تجربة مؤقتة في session فقط (ولا تلمس MongoDB أو رصيد اللاعب الحقيقي)
  req.session.trialRun = {
    heistId: heist.id,
    heistName: heist.name,
    startedAt: Date.now(),
    currentStep: 0,
    totalSteps: heist.steps.length,
    steps: heist.steps,
    simulatedLoot: heist.estimatedReward,
    noItemsRequired: true
  };

  return res.json({
    ok: true,
    trial: true,
    message: `تم بدء "${heist.name}" في وضع التجربة بدون الحاجة لأي أدوات.`,
    run: req.session.trialRun
  });
});

// التقدم في مرحلة من مراحل التجربة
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

// إنهاء السرقة التجريبية (لا يضيف مالاً حقيقياً ولا يخصم أدوات)
app.post("/api/heists/trial/finish", (req, res) => {
  const trialRun = req.session?.trialRun;
  req.session.trialRun = null;

  return res.json({
    ok: true,
    trial: true,
    savedToDatabase: false,
    message: "انتهت التجربة بنجاح! هذا وضع تجريبي ولم يتم خصم أدوات أو إضافة أموال حقيقية لحسابك.",
    summary: trialRun
      ? {
          heistName: trialRun.heistName,
          simulatedLoot: trialRun.simulatedLoot
        }
      : null
  });
});
