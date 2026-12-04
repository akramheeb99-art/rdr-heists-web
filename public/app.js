// خريطة عرض الأدوات: اربط itemCode هنا بالكود الحقيقي المخزن في inv[].item داخل بوتك
const ITEMS_CATALOG = {
  dynamite: { label: 'ديناميت (Dynamite)' },
  heavy_drill: { label: 'مثقاب يدوي قوي (Heavy Drill)' },
  lockbreaker: { label: 'أداة كسر قفل (Lockbreaker)' },
  train_hook: { label: 'خطاف حديدي (Train Hook)' },
  carriage_detacher: { label: 'أداة فصل عربات (Carriage Detacher)' },
  explosive_charges: { label: 'عبوات متفجرة (Explosive Charges)' },
  crowbar: { label: 'عتلة حديدية (Crowbar)' },
  lockpick_set: { label: 'مفتاح اختراق أقفال (Lockpick Set)' },
  light_hammer: { label: 'مطرقة خفيفة (Light Hammer)' },
  safe_opener: { label: 'أداة فتح خزانة (Safe Opener)' },
  barn_lockbreaker: { label: 'مفتاح قفل للحظائر (Barn Lockbreaker)' },
  heavy_lift_hook: { label: 'أداة نقل صناديق (Heavy Lift Hook)' }
};

const HEISTS = [
  {
    id: 'bank',
    title: 'سرقة بنك',
    desc: 'اختراق البوابة المؤمنة، فك الشفرة الرقمية المتحركة، ثم تفجير الخزنة الكبيرة.',
    requiredItems: ['lockbreaker', 'heavy_drill', 'dynamite'],
    steps: [
      { type: 'lock', item: 'lockbreaker', title: 'كسر قفل البوابة المؤمنة', desc: 'اضبط زاوية القفل بدقة وأكمل الدورة قبل انكسار الأداة.' },
      { type: 'code_matrix', item: 'heavy_drill', title: 'فك شفرة القفل الرقمي المتحرك', desc: 'أوقف الأعمدة عندما يظهر الرقم المستهدف.' },
      { type: 'drill_heat', item: 'dynamite', title: 'اختراق الخزنة وتثبيت الديناميت', desc: 'اضغط للحفر دون رفع الحرارة للحد الخطر (100%).' }
    ]
  },
  {
    id: 'train',
    title: 'سرقة قطار',
    desc: 'القفز بالخطاف على القطار المتحرك، فصل عربة المال، وتفجير خزنتها.',
    requiredItems: ['train_hook', 'carriage_detacher', 'explosive_charges'],
    steps: [
      { type: 'code_matrix', item: 'train_hook', title: 'تصويب الخطاف على عربة القطار', desc: 'أوقف المؤشرات عند الرمز الصحيح للالتحام بالقطار.' },
      { type: 'lock', item: 'carriage_detacher', title: 'فصل قفل عربة المال', desc: 'فك أقفال الربط بين العربات بدقة متناهية.' },
      { type: 'drill_heat', item: 'explosive_charges', title: 'تثبيت العبوات المتفجرة', desc: 'اضبط ضغط التفجير دون تجاوز حرارة الأمان.' }
    ]
  },
  {
    id: 'store',
    title: 'سرقة متجر',
    desc: 'تجاوز باب المتجر الخلفي ثم كسر صناديق النقد والخزنة.',
    requiredItems: ['lockpick_set', 'crowbar'],
    steps: [
      { type: 'lock', item: 'lockpick_set', title: 'اختراق قفل الباب الخلفي', desc: 'أدر القفل بهدوء حتى فتح المزلاج.' },
      { type: 'drill_heat', item: 'crowbar', title: 'كسر صناديق النقد بالعتلة', desc: 'طبق قوة العتلة دون إثارة الضوضاء الزائدة.' }
    ]
  },
  {
    id: 'saloon',
    title: 'سرقة حانة',
    desc: 'فتح الخزائن المخفية تحت الطاولات وخزانة الإدارة.',
    requiredItems: ['light_hammer', 'safe_opener'],
    steps: [
      { type: 'drill_heat', item: 'light_hammer', title: 'فتح خزائن تحت الطاولات', desc: 'اضغط بحذر لفتح المزالج دون إحداث ضجيج عالٍ.' },
      { type: 'code_matrix', item: 'safe_opener', title: 'فك شفرة الخزانة الصغيرة', desc: 'طابق الأرقام المتحركة لفتح الخزانة.' }
    ]
  },
  {
    id: 'barn',
    title: 'سرقة مزرعة',
    desc: 'فتح الحظيرة، سحب المعدات الثقيلة، وفتح الخزنة المخفية.',
    requiredItems: ['barn_lockbreaker', 'heavy_lift_hook', 'safe_opener'],
    steps: [
      { type: 'lock', item: 'barn_lockbreaker', title: 'فتح باب الحظيرة المؤمن', desc: 'تجاوز قفل الحظيرة الصدئ بدقة.' },
      { type: 'drill_heat', item: 'heavy_lift_hook', title: 'رفع ونقل المعدات الزراعية الثقيلة', desc: 'تحكم بالرافعة دون تجاوز حمل الأمان.' },
      { type: 'code_matrix', item: 'safe_opener', title: 'فتح الخزنة المخفية في المزرعة', desc: 'ثبّت الأرقام الصحيحة لفتح الخزانة.' }
    ]
  }
];

let state = {
  user: null,
  activeHeist: null,
  stepIndex: 0,
  consumedThisRun: new Set(),
  cleanupFn: null
};

function getItemCount(itemCode) {
  if (!state.user?.inventory) return 0;
  const found = state.user.inventory.find(i => i.item === itemCode);
  return Number(found?.count || 0);
}

function getItemLabel(itemCode) {
  return ITEMS_CATALOG[itemCode]?.label || itemCode;
}

async function loadUser() {
  const authBox = document.getElementById('authBox');
  const statusPanel = document.getElementById('statusPanel');

  try {
    const res = await fetch('/api/user', { credentials: 'include' });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();

    if (!data.loggedIn) {
      state.user = null;
      authBox.innerHTML = `<a href="/auth/discord" class="btn btn-gold">تسجيل الدخول عبر ديسكورد</a>`;
      statusPanel.classList.add('hidden');
      renderHeists();
      return;
    }

    state.user = data;
    const avatarUrl = data.avatar
      ? `https://cdn.discordapp.com/avatars/${data.userId}/${data.avatar}.png?size=64`
      : 'https://cdn.discordapp.com/embed/avatars/0.png';

    authBox.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${avatarUrl}" alt="avatar" style="width:36px;height:36px;border-radius:50%;" />
        <span>${data.username}</span>
        <a href="/auth/logout" class="btn btn-danger-outline" style="padding:6px 12px;font-size:0.85rem;">خروج</a>
      </div>
    `;

    statusPanel.classList.remove('hidden');
    document.getElementById('charName').textContent = `الشخصية: ${data.characterName}`;

    const badge = document.getElementById('charStatusBadge');
    if (data.clamped || data.inPrison) {
      badge.textContent = data.clamped ? 'مكلبش — لا يمكن بدء سرقة' : 'في السجن — لا يمكن بدء سرقة';
      badge.className = 'badge warn';
    } else {
      badge.textContent = 'حالة الشخصية: جاهز للعمليات';
      badge.className = 'badge';
    }

    const invList = document.getElementById('inventoryList');
    if (!data.inventory || data.inventory.length === 0) {
      invList.innerHTML = `<span class="hint">الحقيبة فارغة حالياً</span>`;
    } else {
      invList.innerHTML = data.inventory
        .map(i => `<span class="inv-tag">${getItemLabel(i.item)} × <strong>${i.count}</strong></span>`)
        .join('');
    }

    renderHeists();
  } catch (err) {
    console.error('Failed to load user session:', err);
    authBox.innerHTML = `
      <a href="/auth/discord" class="btn btn-gold">إعادة محاولة الدخول عبر ديسكورد</a>
    `;
    statusPanel.classList.add('hidden');
    renderHeists();
  }
}

function renderHeists() {
  const grid = document.getElementById('heistsGrid');
  const blockedByState = !state.user || state.user.clamped || state.user.inPrison;

  grid.innerHTML = HEISTS.map(heist => {
    const missingItems = heist.requiredItems.filter(code => getItemCount(code) <= 0);
    const canStart = !blockedByState && missingItems.length === 0;

    const chips = heist.requiredItems.map(code => {
      const count = getItemCount(code);
      const isMissing = count <= 0;
      return `<span class="tool-chip ${isMissing ? 'missing' : ''}">${getItemLabel(code)} (${count})</span>`;
    }).join('');

    return `
      <div class="heist-card">
        <div>
          <h3>${heist.title}</h3>
          <p class="subtitle" style="margin-top:6px;">${heist.desc}</p>
          <div style="margin-top:12px;">
            <span class="hint">الأدوات المطلوبة (${heist.steps.length} مراحل):</span>
            <div class="heist-tools">${chips}</div>
          </div>
        </div>
        <button class="btn btn-gold" ${canStart ? '' : 'disabled'} onclick="startHeist('${heist.id}')">
          ${!state.user ? 'سجّل دخولك أولاً' : missingItems.length > 0 ? 'تنقصك أدوات' : 'بدء العملية'}
        </button>
      </div>
    `;
  }).join('');
}

async function consumeItemForStep(itemCode) {
  if (state.consumedThisRun.has(itemCode)) return true;

  const res = await fetch('/api/consume-item', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ itemCode, amount: 1 })
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    setFeedback(data.message || 'تعذر خصم الأداة من الحقيبة', true);
    return false;
  }

  state.consumedThisRun.add(itemCode);
  state.user.inventory = data.inventory;
  renderHeists();
  return true;
}

function setFeedback(msg, isError = false) {
  const el = document.getElementById('stageFeedback');
  el.textContent = msg;
  el.style.color = isError ? '#ff8b84' : '#8ce8bf';
}

function startHeist(heistId) {
  const heist = HEISTS.find(h => h.id === heistId);
  if (!heist) return;

  state.activeHeist = heist;
  state.stepIndex = 0;
  state.consumedThisRun = new Set();

  document.getElementById('heistStage').classList.remove('hidden');
  document.getElementById('stageHeistTitle').textContent = heist.title;
  runCurrentStep();
}

function runCurrentStep() {
  if (state.cleanupFn) {
    state.cleanupFn();
    state.cleanupFn = null;
  }

  const heist = state.activeHeist;
  const step = heist.steps[state.stepIndex];
  const pct = Math.round(((state.stepIndex) / heist.steps.length) * 100);

  document.getElementById('stageStepTitle').textContent = `المرحلة ${state.stepIndex + 1} من ${heist.steps.length}: ${step.title}`;
  document.getElementById('stageProgressFill').style.width = `${pct}%`;
  document.getElementById('stageDesc').textContent = `${step.desc} — الأداة المستخدمة: ${getItemLabel(step.item)}`;
  setFeedback('');

  const viewport = document.getElementById('minigameViewport');
  viewport.innerHTML = '';

  if (step.type === 'code_matrix') {
    renderCodeMatrixGame(viewport, step);
  } else if (step.type === 'drill_heat') {
    renderHeatGame(viewport, step);
  } else {
    renderLockGame(viewport, step);
  }
}

// لعبة 1: فك شفرة الأرقام المتحركة
function renderCodeMatrixGame(container, step) {
  const target = Math.floor(Math.random() * 8) + 1;
  const colsCount = 4;
  let locked = Array(colsCount).fill(false);
  let values = Array.from({ length: colsCount }, () => Math.floor(Math.random() * 9) + 1);

  container.innerHTML = `
    <div>الرقم المطلوب تثبيته في كل عمود: <strong style="color:var(--gold-bright);font-size:1.3rem;">${target}</strong></div>
    <div class="code-columns" id="colsWrap"></div>
  `;

  const wrap = container.querySelector('#colsWrap');
  const colEls = values.map((val, idx) => {
    const col = document.createElement('div');
    col.className = 'code-col';
    col.innerHTML = `<span class="hint">#${idx + 1}</span><span class="code-digit">${val}</span>`;
    col.onclick = () => {
      if (locked[idx]) return;
      if (values[idx] === target) {
        locked[idx] = true;
        col.classList.add('locked');
        setFeedback(`تم تثبيت العمود #${idx + 1}`);
        if (locked.every(Boolean)) {
          clearInterval(timer);
          completeStep(step);
        }
      } else {
        setFeedback('الرقم غير مطابق — حاول مرة أخرى!', true);
      }
    };
    wrap.appendChild(col);
    return col;
  });

  const timer = setInterval(() => {
    for (let i = 0; i < colsCount; i++) {
      if (!locked[i]) {
        values[i] = (values[i] % 9) + 1;
        colEls[i].querySelector('.code-digit').textContent = values[i];
      }
    }
  }, 190);

  state.cleanupFn = () => clearInterval(timer);
}

// لعبة 2: موازنة الحرارة والضغط
function renderHeatGame(container, step) {
  let progress = 0;
  let heat = 15;

  container.innerHTML = `
    <div style="width:100%;max-width:420px;">
      <div style="display:flex;justify-content:space-between;font-size:0.9rem;margin-bottom:6px;">
        <span>الإنجاز: <strong id="progVal">0%</strong></span>
        <span>الحرارة: <strong id="heatVal">15%</strong></span>
      </div>
      <div class="heat-bar-wrap">
        <div id="heatFill" class="heat-bar-fill"></div>
      </div>
    </div>
    <button id="actionPulseBtn" class="btn btn-gold">تنفيذ / ضغط</button>
  `;

  const progEl = container.querySelector('#progVal');
  const heatEl = container.querySelector('#heatVal');
  const heatFill = container.querySelector('#heatFill');

  container.querySelector('#actionPulseBtn').onclick = () => {
    progress = Math.min(100, progress + 14);
    heat = Math.min(100, heat + 16);
    if (progress >= 100) {
      clearInterval(loop);
      completeStep(step);
    }
  };

  const loop = setInterval(() => {
    heat = Math.max(0, heat - 4.5);
    progEl.textContent = `${Math.floor(progress)}%`;
    heatEl.textContent = `${Math.floor(heat)}%`;
    heatFill.style.width = `${heat}%`;

    if (heat >= 100) {
      clearInterval(loop);
      setFeedback('ارتفعت الحرارة للحد الأقصى وفشلت المرحلة!', true);
      setTimeout(() => abortHeist(), 1300);
    }
  }, 120);

  state.cleanupFn = () => clearInterval(loop);
}

// لعبة 3: تدوير القفل وتثبيت التقدم
function renderLockGame(container, step) {
  let angle = 0;
  let holding = false;
  let lockProgress = 0;
  const sweetSpot = 180;

  container.innerHTML = `
    <div style="font-size:2.4rem;transform:rotate(0deg);transition:transform 0.08s linear;" id="lockIcon">🔐</div>
    <div>تقدم فتح القفل: <strong id="lockPct">0%</strong></div>
    <button id="holdLockBtn" class="btn btn-gold">اضغط واستمر لتدوير القفل</button>
  `;

  const icon = container.querySelector('#lockIcon');
  const pctEl = container.querySelector('#lockPct');
  const btn = container.querySelector('#holdLockBtn');

  btn.onmousedown = btn.ontouchstart = () => { holding = true; };
  window.onmouseup = window.ontouchend = () => { holding = false; };

  const loop = setInterval(() => {
    if (holding) {
      angle = (angle + 8) % 360;
      const diff = Math.abs(angle - sweetSpot);
      lockProgress += diff < 45 ? 5.5 : 1.5;
    } else {
      angle = (angle + 3) % 360;
      lockProgress = Math.max(0, lockProgress - 1.5);
    }

    icon.style.transform = `rotate(${angle}deg)`;
    pctEl.textContent = `${Math.min(100, Math.floor(lockProgress))}%`;

    if (lockProgress >= 100) {
      clearInterval(loop);
      completeStep(step);
    }
  }, 60);

  state.cleanupFn = () => {
    clearInterval(loop);
    window.onmouseup = null;
    window.ontouchend = null;
  };
}

async function completeStep(step) {
  const consumed = await consumeItemForStep(step.item);
  if (!consumed) return;

  state.stepIndex += 1;
  if (state.stepIndex < state.activeHeist.steps.length) {
    setFeedback(`تم إنهاء المرحلة وخصم الأداة (${getItemLabel(step.item)}) من الحقيبة...`);
    setTimeout(runCurrentStep, 900);
  } else {
    document.getElementById('stageProgressFill').style.width = '100%';
    setFeedback(`اكتملت عملية "${state.activeHeist.title}" بنجاح وتم تحديث حقيبتك في قاعدة البيانات!`);
  }
}

function abortHeist() {
  if (state.cleanupFn) {
    state.cleanupFn();
    state.cleanupFn = null;
  }
  state.activeHeist = null;
  document.getElementById('heistStage').classList.add('hidden');
  renderHeists();
}

document.getElementById('abortHeistBtn').onclick = abortHeist;

loadUser();