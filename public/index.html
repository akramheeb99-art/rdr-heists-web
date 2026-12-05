<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>سيرفر وينترفيل - نظام اللعب</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Cairo', sans-serif;
      background: #0d0f12;
      color: #f4efe6;
      min-height: 100vh;
    }

    /* إخفاء بقية الصفحة عند دخول وضع التفاوض المباشر مع التاجر */
    body.vendor-focus-mode .wf-topbar,
    body.vendor-focus-mode #section-heists,
    body.vendor-focus-mode #section-health,
    body.vendor-focus-mode .bm-header-bar,
    body.vendor-focus-mode #vendorIntroCard {
      display: none !important;
    }
    body.vendor-focus-mode .wf-container {
      max-width: 1320px;
      padding: 16px;
    }
    body.vendor-focus-mode .blackmarket-section {
      margin: 0;
      padding: 18px;
      border-radius: 16px;
    }

    /* الشريط العلوي + القائمة المنسدلة في الجهة اليمنى */
    .wf-topbar {
      position: sticky;
      top: 0;
      z-index: 100;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      padding: 14px 24px;
      background: rgba(14, 17, 22, 0.96);
      border-bottom: 1px solid #3c3420;
      backdrop-filter: blur(8px);
    }
    .wf-right-group {
      display: flex;
      align-items: center;
      gap: 14px;
      position: relative;
    }
    .wf-menu-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: #1b2029;
      color: #f0c855;
      border: 1px solid #6b5828;
      padding: 9px 16px;
      border-radius: 10px;
      font-family: inherit;
      font-weight: 800;
      font-size: 14px;
      cursor: pointer;
      transition: background 0.18s ease, transform 0.12s ease;
    }
    .wf-menu-btn:hover {
      background: #262d3a;
    }
    .wf-dropdown {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      width: 255px;
      background: #151921;
      border: 1px solid #5c4b22;
      border-radius: 12px;
      padding: 8px;
      box-shadow: 0 14px 35px rgba(0, 0, 0, 0.65);
      display: none;
      flex-direction: column;
      gap: 6px;
    }
    .wf-dropdown.open {
      display: flex;
    }
    .wf-drop-item {
      width: 100%;
      text-align: right;
      background: transparent;
      border: 1px solid transparent;
      color: #efe9dc;
      padding: 10px 12px;
      border-radius: 8px;
      font-family: inherit;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .wf-drop-item:hover,
    .wf-drop-item.active {
      background: rgba(197, 155, 39, 0.16);
      border-color: #c59b27;
      color: #f0c855;
    }
    .wf-title-block h1 {
      margin: 0;
      font-size: 20px;
      font-weight: 800;
      color: #f0c855;
    }
    .wf-title-block span {
      font-size: 12px;
      color: #a9b4c4;
    }

    /* الحاوية الرئيسية */
    .wf-container {
      max-width: 1180px;
      margin: 0 auto;
      padding: 20px 18px 50px;
    }
    .view-section.hidden {
      display: none !important;
    }

    /* المودال العام */
    .wf-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(5, 7, 10, 0.82);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 250;
    }
    .wf-modal-backdrop.open {
      display: flex;
    }
    .wf-modal-card {
      width: 100%;
      max-width: 460px;
      background: #141820;
      border: 1px solid #4e637a;
      border-radius: 14px;
      padding: 22px;
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.75);
    }
    .wf-modal-card h3 {
      margin: 0 0 8px;
      font-size: 18px;
      color: #7cc4fa;
    }
    .wf-modal-card p {
      margin: 0 0 14px;
      font-size: 13px;
      color: #b7c4d4;
    }
    .wf-field {
      margin-bottom: 12px;
    }
    .wf-field label {
      display: block;
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 5px;
      color: #d6e1ee;
    }
    .wf-field input,
    .wf-field textarea,
    .wf-field select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid #344456;
      background: #0d1117;
      color: #f4f8fc;
      font-family: inherit;
      font-size: 14px;
    }
    .wf-modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 14px;
    }
    .btn-med {
      background: #1f7ae0;
      color: #fff;
      border: none;
      padding: 9px 16px;
      border-radius: 8px;
      font-family: inherit;
      font-weight: 800;
      cursor: pointer;
    }
    .btn-med:hover { background: #1864ba; }
    .btn-med-green {
      background: #1fa866;
      color: #fff;
      border: none;
      padding: 9px 16px;
      border-radius: 8px;
      font-family: inherit;
      font-weight: 800;
      cursor: pointer;
    }
    .btn-med-red {
      background: #c93b3b;
      color: #fff;
      border: none;
      padding: 9px 16px;
      border-radius: 8px;
      font-family: inherit;
      font-weight: 800;
      cursor: pointer;
    }
    .btn-med-ghost {
      background: #232a35;
      color: #d7e0eb;
      border: 1px solid #3c4859;
      padding: 9px 16px;
      border-radius: 8px;
      font-family: inherit;
      font-weight: 700;
      cursor: pointer;
    }

    /* قسم البائع الغير القانوني */
    .blackmarket-section {
      border: 1px solid #665832;
      background: rgba(18, 15, 12, 0.96);
      color: #f5efe6;
      padding: 20px;
      border-radius: 14px;
      margin: 12px 0 24px;
    }
    .bm-header-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-bottom: 12px;
    }
    .bm-intro-card {
      margin-top: 14px;
      padding: 18px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px dashed #c59b27;
    }
    .bm-stage {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    /* صف التفاوض: يمين حقيبتي | وسط صورة التاجر | يسار حقيبة التاجر */
    .bm-tri-layout {
      display: grid;
      grid-template-columns: 1fr 290px 1fr;
      gap: 16px;
      align-items: stretch;
    }
    @media (max-width: 960px) {
      .bm-tri-layout {
        grid-template-columns: 1fr;
      }
    }

    .bm-center-vendor {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      background: rgba(255, 255, 255, 0.04);
      padding: 14px;
      border-radius: 12px;
      border: 1px solid #4c4125;
      gap: 8px;
    }
    .bm-vendor-photo {
      width: 210px;
      height: 230px;
      object-fit: cover;
      border-radius: 12px;
      border: 2px solid #c59b27;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.55);
    }
    .bm-mini-actions {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 4px;
    }

    .bm-chat-box {
      border: 1px solid #4c4125;
      border-radius: 12px;
      background: #12100d;
      padding: 14px;
    }
    .bm-chat-messages {
      max-height: 290px;
      min-height: 170px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-bottom: 12px;
      padding: 6px;
    }
    .bm-msg {
      padding: 10px 14px;
      border-radius: 10px;
      max-width: 85%;
      line-height: 1.7;
      font-size: 0.95rem;
    }
    .bm-msg.vendor {
      align-self: flex-start;
      background: rgba(197, 155, 39, 0.16);
      border: 1px solid rgba(197, 155, 39, 0.45);
      color: #f9e7b2;
    }
    .bm-msg.player {
      align-self: flex-end;
      background: rgba(70, 130, 180, 0.18);
      border: 1px solid rgba(110, 175, 230, 0.4);
      color: #e6f2ff;
    }
    .bm-chat-form {
      display: flex;
      gap: 10px;
    }
    .bm-chat-form input {
      flex: 1;
      background: #1b1814;
      color: #f5efe6;
      border: 1px solid #665832;
      padding: 10px 14px;
      border-radius: 8px;
      font-family: inherit;
    }

    .bm-bag-panel {
      border: 1px solid #574926;
      border-radius: 12px;
      padding: 14px;
      background: rgba(255, 255, 255, 0.03);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
    }
    .bm-bag-items {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }
    .bm-item-btn {
      background: #221d16;
      color: #f5efe6;
      border: 1px solid #6b5a30;
      padding: 8px 12px;
      border-radius: 8px;
      cursor: pointer;
      font-family: inherit;
      font-size: 0.86rem;
      transition: all 0.15s ease;
    }
    .bm-item-btn.selected {
      background: #c59b27;
      color: #14120f;
      font-weight: 800;
      border-color: #f5d061;
    }
    .bm-deliver-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    .bm-theft-lock {
      border: 2px solid #d9534f;
      background: rgba(45, 14, 14, 0.92);
      padding: 16px;
      border-radius: 12px;
      text-align: center;
    }
    .bm-lock-track {
      position: relative;
      height: 36px;
      background: #1c1815;
      border: 1px solid #777;
      border-radius: 8px;
      margin: 14px auto;
      max-width: 440px;
      overflow: hidden;
    }
    .bm-lock-zone {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 22%;
      background: rgba(92, 184, 92, 0.35);
      border-left: 2px solid #5cb85c;
      border-right: 2px solid #5cb85c;
    }
    .bm-lock-cursor {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 8px;
      background: #ffd15c;
      box-shadow: 0 0 10px #ffd15c;
    }

    /* نظام وزارة الصحة */
    .moh-shell {
      background: #11161f;
      border: 1px solid #2a3a4e;
      border-radius: 16px;
      padding: 20px;
    }
    .moh-header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding-bottom: 14px;
      border-bottom: 1px solid #263547;
      margin-bottom: 16px;
    }
    .moh-header h2 {
      margin: 0;
      color: #63b3ed;
      font-size: 22px;
    }
    .moh-unit-badge {
      background: rgba(56, 161, 105, 0.16);
      border: 1px solid #38a169;
      color: #68d391;
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 700;
    }
    .moh-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 18px;
    }
    .moh-tab-btn {
      background: #19212e;
      color: #cbd5e0;
      border: 1px solid #314257;
      padding: 9px 14px;
      border-radius: 9px;
      font-family: inherit;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }
    .moh-tab-btn.active {
      background: #1f7ae0;
      border-color: #63b3ed;
      color: #ffffff;
    }
    .moh-panel {
      background: #0c1017;
      border: 1px solid #233142;
      border-radius: 12px;
      padding: 18px;
    }
    .moh-panel.hidden { display: none; }

    /* سجل التقارير (وضع المشاهدة فقط) */
    .report-viewer-box {
      margin-top: 14px;
      background: #131a24;
      border: 1px solid #3a526e;
      border-radius: 10px;
      padding: 16px;
    }
    .report-viewer-box input,
    .report-viewer-box textarea {
      background: #0b0e14 !important;
      color: #a0aec0 !important;
      cursor: default;
    }
    .report-list-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      padding: 11px 14px;
      background: #131923;
      border: 1px solid #273649;
      border-radius: 9px;
      margin-top: 8px;
      cursor: pointer;
    }
    .report-list-item:hover {
      border-color: #63b3ed;
    }
    .report-code-tag {
      font-family: monospace;
      font-weight: 800;
      color: #63b3ed;
      background: rgba(99, 179, 237, 0.12);
      padding: 3px 9px;
      border-radius: 6px;
    }

    /* قائمة المتواجدين */
    .duty-list {
      margin-top: 14px;
      display: grid;
      gap: 8px;
    }
    .duty-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 14px;
      background: #131a24;
      border: 1px solid #2a3e36;
      border-radius: 9px;
    }

    /* نظام الإنعاش وجسم الإنسان التفاعلي */
    .ems-intro-card {
      background: linear-gradient(135deg, #131b26, #0e141d);
      border: 1px solid #2c435c;
      border-radius: 12px;
      padding: 18px;
      margin-bottom: 16px;
    }
    .ems-body-system {
      display: grid;
      grid-template-columns: 1fr 1.1fr 0.9fr;
      gap: 14px;
      margin-top: 16px;
      background: #14171f;
      border: 1px solid #2f3747;
      border-radius: 12px;
      padding: 14px;
    }
    @media (max-width: 860px) {
      .ems-body-system {
        grid-template-columns: 1fr;
      }
    }
    .ems-col-box {
      background: #1b202b;
      border: 1px solid #30394a;
      border-radius: 10px;
      padding: 12px;
    }
    .ems-col-title {
      font-size: 13px;
      font-weight: 800;
      color: #90cdf4;
      border-bottom: 1px solid #30394a;
      padding-bottom: 6px;
      margin-bottom: 10px;
    }
    .body-part-card {
      background: #141821;
      border: 1px solid #2d3545;
      border-radius: 8px;
      padding: 9px 11px;
      margin-bottom: 8px;
      cursor: pointer;
      transition: border-color 0.15s ease, transform 0.1s ease;
    }
    .body-part-card.has-injury {
      border-color: #e53e3e;
      background: rgba(229, 62, 62, 0.08);
    }
    .body-part-card.treated {
      border-color: #38a169;
      background: rgba(56, 161, 105, 0.08);
    }
    .body-part-card:hover {
      transform: translateX(-2px);
    }
    .human-svg-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 290px;
    }
    .human-zone {
      cursor: pointer;
      transition: fill 0.2s ease, opacity 0.2s ease;
    }
    .human-zone:hover {
      opacity: 0.85;
    }
    .patient-log-box {
      font-family: monospace;
      font-size: 12px;
      color: #cbd5e0;
      line-height: 1.7;
      max-height: 260px;
      overflow-y: auto;
    }

    /* مسرح العمليات الجراحية المصغرة */
    .surgery-box {
      margin-top: 16px;
      background: #0d1016;
      border: 1px solid #4a5568;
      border-radius: 12px;
      padding: 16px;
    }
    .skin-wound-stage {
      position: relative;
      width: 100%;
      max-width: 560px;
      height: 190px;
      margin: 12px auto;
      border-radius: 12px;
      background: radial-gradient(circle at 50% 50%, #d89b7c 0%, #b97758 65%, #995c41 100%);
      border: 2px solid #6b4230;
      overflow: hidden;
      user-select: none;
    }
    .wound-cut-line {
      position: absolute;
      top: 50%;
      left: 10%;
      right: 10%;
      height: 16px;
      margin-top: -8px;
      background: linear-gradient(180deg, #5c1616, #8f2424, #4a0f0f);
      border-radius: 999px;
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.8);
    }
    .suture-pair {
      position: absolute;
      top: 32px;
      bottom: 32px;
      width: 34px;
      margin-left: -17px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
    }
    .suture-dot {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #f0c855;
      border: 2px solid #1a202c;
      cursor: pointer;
      z-index: 3;
    }
    .suture-dot.active {
      background: #2ecc71;
      transform: scale(1.2);
    }
    .suture-thread {
      width: 3px;
      height: 76px;
      background: transparent;
      border-radius: 2px;
      transition: background 0.2s ease;
    }
    .suture-thread.stitched {
      background: #1a202c;
      box-shadow: 0 0 3px rgba(255, 255, 255, 0.5);
    }

    .vessel-stage {
      position: relative;
      width: 100%;
      max-width: 560px;
      height: 195px;
      margin: 12px auto;
      border-radius: 12px;
      background: radial-gradient(circle, #7a2626 0%, #4d1414 85%);
      border: 2px solid #a83c3c;
      padding: 18px;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
    }
    .vessel-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .vessel-tube {
      height: 22px;
      width: 38%;
      border-radius: 6px;
      display: flex;
      align-items: center;
      padding: 0 8px;
      font-size: 11px;
      font-weight: 800;
      color: #fff;
    }
    .vessel-artery { background: linear-gradient(90deg, #b83232, #e05252); }
    .vessel-vein { background: linear-gradient(90deg, #4b3869, #6b5294); }
    .vessel-gap-btn {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px dashed #f0c855;
      background: rgba(0, 0, 0, 0.45);
      color: #f0c855;
      font-family: inherit;
      font-weight: 800;
      font-size: 12px;
      cursor: pointer;
    }
    .vessel-gap-btn.connected {
      border-style: solid;
      border-color: #2ecc71;
      background: rgba(46, 204, 113, 0.25);
      color: #9ae6b4;
    }

    /* أنماط نظام السرقات الكامل المدمج */
    .trial-box {
      border: 1px dashed #c59b27;
      background: rgba(20, 18, 15, 0.92);
      color: #f5efe6;
      padding: 20px;
      border-radius: 14px;
      margin: 22px 0;
    }
    .trial-badge {
      display: inline-block;
      background: #c59b27;
      color: #14120f;
      font-weight: 800;
      font-size: 12px;
      padding: 3px 10px;
      border-radius: 999px;
      margin-bottom: 8px;
    }
    .trial-controls {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin: 14px 0;
    }
    .trial-controls select,
    .trial-controls button {
      padding: 9px 14px;
      border-radius: 8px;
      border: 1px solid #665832;
      font-family: inherit;
      cursor: pointer;
    }
    .trial-controls select {
      background: #1b1814;
      color: #f5efe6;
    }
    #btn-start-trial {
      background: #c59b27;
      color: #14120f;
      font-weight: 800;
    }
    #btn-next-trial-step,
    #btn-finish-trial {
      background: #2a251e;
      color: #f5efe6;
    }
    .trial-controls button:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .trial-status {
      margin-top: 10px;
      padding: 12px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      font-size: 14px;
      line-height: 1.7;
    }
    .trial-arena {
      margin-top: 16px;
      background: #120f0c;
      border: 1px solid #4a3d1c;
      border-radius: 12px;
      padding: 18px;
      position: relative;
      overflow: hidden;
    }
    .trial-progress-bar {
      width: 100%;
      height: 8px;
      background: #262018;
      border-radius: 999px;
      overflow: hidden;
      margin-bottom: 14px;
    }
    .trial-progress-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, #c59b27, #f0c855);
      transition: width 0.35s ease;
    }
    .mini-title {
      font-size: 16px;
      font-weight: 800;
      color: #f0c855;
      margin-bottom: 6px;
    }
    .mini-sub {
      font-size: 13px;
      color: #cfc4b0;
      margin-bottom: 14px;
    }

    /* ميني-جيم 1: الأحرف المتحركة والحرف الأحمر */
    .bf-box {
      background: #070a0f;
      border: 2px solid #25364c;
      border-radius: 12px;
      padding: 16px;
      max-width: 640px;
      margin: 10px auto;
      text-align: center;
    }
    .bf-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 12px;
      font-weight: 800;
    }
    .bf-title-ar {
      color: #4ade80;
      font-size: 18px;
      letter-spacing: 0.5px;
    }
    .bf-stage {
      position: relative;
      height: 220px;
      background: radial-gradient(circle at center, #111824 0%, #06090e 85%);
      border: 1px solid #2b3c52;
      border-radius: 10px;
      overflow: hidden;
      margin-bottom: 12px;
    }
    .bf-scan-line {
      position: absolute;
      left: 0;
      right: 0;
      top: 56%;
      height: 30px;
      margin-top: -15px;
      background: rgba(59, 130, 246, 0.14);
      border-top: 1px solid rgba(96, 165, 250, 0.55);
      border-bottom: 1px solid rgba(96, 165, 250, 0.55);
      pointer-events: none;
    }
    .bf-falling-char {
      position: absolute;
      top: -36px;
      width: 34px;
      height: 34px;
      line-height: 34px;
      text-align: center;
      font-family: monospace;
      font-size: 20px;
      font-weight: 900;
      color: #cbd5e1;
      border-radius: 6px;
      cursor: pointer;
      user-select: none;
      transition: transform 0.08s ease;
    }
    .bf-falling-char.red-target {
      color: #ff4444;
      background: rgba(255, 68, 68, 0.16);
      border: 1px solid #ff4444;
      box-shadow: 0 0 12px rgba(255, 68, 68, 0.65);
      z-index: 3;
    }

    /* ميني-جيم 2: المستطيلات المتحركة والخط الأحمر الثابت */
    .dc-box {
      background: #07090d;
      border: 2px solid #7f1d1d;
      border-radius: 12px;
      padding: 16px;
      max-width: 640px;
      margin: 10px auto;
      text-align: center;
    }
    .dc-title-ar {
      color: #fb923c;
      font-size: 18px;
      font-weight: 800;
      margin-bottom: 4px;
    }
    .dc-arena {
      position: relative;
      height: 230px;
      background-color: #090b10;
      background-image:
        linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
      background-size: 18px 18px;
      border: 2px solid #991b1b;
      border-radius: 10px;
      margin: 12px 0;
      overflow: hidden;
    }
    .dc-red-line {
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 6px;
      margin-top: -3px;
      background: #ef4444;
      box-shadow: 0 0 12px rgba(239, 68, 68, 0.9);
      z-index: 4;
      pointer-events: none;
    }
    .dc-bars-row {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding: 0 16px;
    }
    .dc-bar-col {
      position: relative;
      width: 28px;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .dc-mover {
      position: absolute;
      width: 22px;
      height: 68px;
      border-radius: 4px;
      background: #f8fafc;
      border: 2px solid #cbd5e1;
      cursor: pointer;
      z-index: 2;
    }
    .dc-mover.active-col {
      border-color: #facc15;
      box-shadow: 0 0 12px rgba(250, 204, 21, 0.75);
    }
    .dc-mover.locked-ok {
      background: #22c55e;
      border-color: #86efac;
      cursor: default;
    }

    /* البصمات */
    .fp-terminal {
      background: #070a09;
      border: 1px solid #2e4238;
      border-radius: 12px;
      padding: 14px;
      max-width: 650px;
      margin: 10px auto;
      direction: ltr;
    }
    .fp-topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      background: #0d1411;
      border: 1px solid #263830;
      border-radius: 8px;
      font-family: monospace;
      font-size: 13px;
      color: #82b89c;
      margin-bottom: 12px;
    }
    .fp-clock { color: #ff4b4b; font-weight: 800; font-size: 15px; }
    .fp-workspace { display: grid; grid-template-columns: 1fr 1.15fr; gap: 14px; }
    @media (max-width: 620px) { .fp-workspace { grid-template-columns: 1fr; } }
    .fp-panel-box {
      background: #0a0f0d;
      border: 1px solid #263830;
      border-radius: 10px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .fp-panel-label {
      text-align: center;
      font-family: monospace;
      font-size: 11px;
      color: #8fb8a3;
      background: #131d18;
      padding: 4px 8px;
      border-radius: 5px;
      margin-bottom: 10px;
    }
    .fp-components-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .fp-comp-btn {
      position: relative;
      aspect-ratio: 1 / 1;
      background: #0e1411;
      border: 1px solid #293b32;
      border-radius: 8px;
      padding: 6px;
      cursor: pointer;
    }
    .fp-comp-btn.picked {
      border: 2px solid #2ecc71;
      box-shadow: 0 0 14px rgba(46, 204, 113, 0.55);
      background: #13241b;
    }
    .fp-target-view {
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle, #131c18 0%, #090d0b 80%);
      border: 1px solid #22332b;
      border-radius: 8px;
      padding: 12px;
      min-height: 210px;
    }
    .fp-target-svg { width: 160px; height: 190px; }
    .fp-slots-row { display: flex; justify-content: center; gap: 8px; margin-top: 8px; }
    .fp-slot {
      width: 44px;
      height: 44px;
      border: 1px solid #354f43;
      border-radius: 6px;
      background: #0d1411;
      padding: 4px;
    }
    .fp-slot.filled { border-color: #2ecc71; }
    .fp-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 12px; direction: rtl; }

    /* القفل المتحرك + القفل الدائري + الأرقام 12ث + الذاكرة + الأحبال 20ث */
    .lockpick-track {
      position: relative;
      height: 44px;
      background: #1d1812;
      border: 1px solid #594a24;
      border-radius: 10px;
      margin: 12px 0;
    }
    .lock-zone {
      position: absolute;
      top: 0; bottom: 0; width: 18%; left: 41%;
      background: rgba(46, 204, 113, 0.25);
      border-left: 2px solid #2ecc71;
      border-right: 2px solid #2ecc71;
    }
    .lock-pin {
      position: absolute;
      top: 4px; bottom: 4px; width: 14px; left: 0%;
      background: #f0c855;
      border-radius: 6px;
    }
    .vault-lock-panel {
      background: #070b10;
      border: 1px solid #222c3a;
      border-radius: 12px;
      padding: 16px;
      max-width: 520px;
      margin: 10px auto;
    }
    .vault-lock-header, .vault-lock-footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: #b7c3d1;
    }
    .vault-lock-stage {
      position: relative;
      width: 230px;
      height: 230px;
      margin: 10px auto 14px;
      border-radius: 50%;
      background: radial-gradient(circle, #18202c 0%, #0b0f15 72%);
      border: 6px solid #1d2633;
      touch-action: none;
    }
    .vault-cylinder-core {
      position: absolute;
      inset: 32px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #f5b82e, #b87409 85%);
      border: 3px solid #ffd875;
    }
    .vault-pick-line {
      position: absolute;
      top: 50%; left: 50%;
      width: 92px; height: 5px; margin-top: -2.5px;
      background: linear-gradient(90deg, #8f9ba8, #ffffff);
      border-radius: 999px;
      transform-origin: 0% 50%;
      pointer-events: none;
    }
    .vault-pick-tip {
      position: absolute;
      right: -4px; top: -3px;
      width: 11px; height: 11px;
      border-radius: 50%;
      background: #f0c855;
    }
    .vault-center-cap {
      position: absolute;
      top: 50%; left: 50%;
      width: 24px; height: 24px;
      margin-left: -12px; margin-top: -12px;
      border-radius: 50%;
      background: #1a222d;
      border: 2px solid #95a5b8;
    }
    .vault-alert-box {
      padding: 9px 12px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 800;
      text-align: center;
      margin: 8px 0;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid #2e3a4b;
    }
    .vault-meter-bar, .num-timer-bar, .mem-timer-bar {
      width: 100%;
      height: 8px;
      background: #17202b;
      border-radius: 999px;
      overflow: hidden;
      margin: 8px 0;
    }
    .vault-meter-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #e74c3c, #f0c855, #2ecc71); }
    .num-game-wrap {
      max-width: 420px;
      margin: 10px auto;
      background: #101824;
      border: 1px solid #29384d;
      border-radius: 12px;
      padding: 14px;
    }
    .num-hud, .mem-hud, .rope-top-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 800;
    }
    .num-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin: 10px 0;
      direction: ltr;
    }
    .num-tile {
      aspect-ratio: 1 / 1;
      border-radius: 8px;
      background: #2b3c54;
      border: 1px solid #435b7d;
      color: #a9c7eb;
      font-size: 20px;
      font-weight: 800;
      cursor: pointer;
    }
    .num-tile.done { background: #192434; color: #556880; cursor: default; }
    .num-timer-fill, .mem-timer-fill { height: 100%; width: 100%; background: #2ecc71; }
    .mem-grid {
      display: grid;
      gap: 7px;
      max-width: 390px;
      margin: 12px auto;
      padding: 10px;
      background: #181613;
      border: 1px solid #3c3528;
      border-radius: 10px;
    }
    .mem-cell {
      aspect-ratio: 1 / 1;
      border-radius: 6px;
      background: #3a3835;
      border: 1px solid #4e4b46;
      cursor: pointer;
    }
    .mem-cell.green-reveal, .mem-cell.green-found { background: #27c96b; border-color: #6df2a5; }
    .mem-cell.red-wrong { background: #e74c3c; border-color: #ff9488; }
    .rope-canvas-wrap {
      position: relative;
      width: 100%;
      max-width: 480px;
      height: 290px;
      margin: 10px auto 14px;
      background-color: #090909;
      background-image:
        linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 10px 10px;
      border: 1px solid #2b2b2b;
      border-radius: 10px;
      overflow: hidden;
    }
    .rope-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    .rope-node {
      position: absolute;
      width: 22px; height: 22px;
      margin-left: -11px; margin-top: -11px;
      border-radius: 50%;
      background: #18c973;
      border: 2px solid #8ff7c4;
      cursor: grab;
      z-index: 2;
    }
    .rope-node.selected { background: #f0c855; }
    .rope-canvas-wrap.system-locked .rope-node { pointer-events: none; opacity: 0.5; background: #7f8c8d; }
    .rope-actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
    .breach-bar-wrap {
      width: 100%; height: 22px;
      background: #231d16; border-radius: 999px;
      overflow: hidden; border: 1px solid #594a24; margin: 12px 0;
    }
    .breach-bar-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #d9534f, #f0c855); }
    .mini-feedback { margin-top: 10px; font-size: 13px; font-weight: 700; min-height: 22px; }
    .ok-text { color: #2ecc71; }
    .warn-text { color: #f0c855; }
    .err-text { color: #ff6b5b; }
    .shake-anim { animation: shakeBox 0.25s linear; }
    @keyframes shakeBox {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-6px); }
      75% { transform: translateX(6px); }
    }
  </style>
</head>
<body>
  <!-- الشريط العلوي: سيرفر وينترفيل - نظام اللعب + القائمة المنسدلة في الجهة اليمنى -->
  <header class="wf-topbar">
    <div class="wf-right-group">
      <button id="wf-menu-toggle" type="button" class="wf-menu-btn">
        <span>☰ القائمة الرئيسية</span>
      </button>

      <div id="wf-dropdown-menu" class="wf-dropdown">
        <button type="button" class="wf-drop-item active" data-nav="heists">
          <span>السرقات والعمليات</span>
          <span>⚔️</span>
        </button>
        <button type="button" class="wf-drop-item" data-nav="health">
          <span>نظام الصحة</span>
          <span>🏥</span>
        </button>
        <button type="button" class="wf-drop-item" data-nav="illegal_vendor">
          <span>البائع الغير القانوني</span>
          <span>🕵️</span>
        </button>
      </div>

      <div class="wf-title-block">
        <h1>سيرفر وينترفيل - نظام اللعب</h1>
        <span id="wf-current-section-label">القسم الحالي: نظام السرقات والعمليات</span>
      </div>
    </div>

    <div id="authBox" class="auth-box">
      <a href="/auth/discord" class="btn btn-gold">تسجيل الدخول عبر ديسكورد</a>
    </div>
  </header>

  <main class="wf-container">
    <!-- ==================== 1. قسم السرقات الكامل ==================== -->
    <div id="section-heists" class="view-section">
      <section id="statusPanel" class="panel status-panel hidden">
        <div class="char-info">
          <h2 id="charName">الشخصية المفعلة</h2>
          <span id="charStatusBadge" class="badge">جاهز</span>
        </div>
        <div class="inv-preview">
          <h3>أدوات الحقيبة الحالية</h3>
          <div id="inventoryList" class="inv-tags"></div>
        </div>
      </section>

      <section class="heists-section">
        <div class="section-head">
          <h2>اختر العملية</h2>
          <span class="hint">كل عملية تتكون من عدة مراحل متسلسلة وتتطلب أدوات محددة</span>
        </div>
        <div id="heistsGrid" class="heists-grid"></div>
      </section>

      <section id="trial-heist-box" class="trial-box">
        <div class="trial-header">
          <span class="trial-badge">وضع التجربة التفاعلي (بدون أدوات)</span>
          <h2>تجربة نظام السرقات</h2>
          <p>يشمل: اختراق الأحرف المتحركة والحرف الأحمر، كسر البيانات والمستطيلات المتحركة على الخط الأحمر، البصمات، القفل المتحرك، القفل الدائري، ترتيب الأرقام، الذاكرة، والأحبال.</p>
        </div>

        <div class="trial-controls">
          <select id="trial-heist-select">
            <option value="valentine-bank">سرقة بنك فالنتين (أحرف متحركة + مستطيلات الخط الأحمر + بصمات + قفل متحرك + قفل دائري + أرقام + ذاكرة + أحبال)</option>
            <option value="armadillo-train">سطو قطار أرماديلو (مستطيلات الخط الأحمر + أحرف متحركة + بصمات + أحبال + قفل دائري + قفل متحرك + أرقام + كسر)</option>
          </select>

          <button id="btn-start-trial" type="button">تجربة السرقة بدون أدوات</button>
          <button id="btn-next-trial-step" type="button" disabled>المرحلة التالية</button>
          <button id="btn-finish-trial" type="button" disabled>إنهاء التجربة</button>
        </div>

        <div id="trial-status" class="trial-status">الحالة: بانتظار بدء التجربة</div>

        <div id="trial-arena" class="trial-arena" style="display:none;">
          <div class="trial-progress-bar">
            <div id="trial-progress-fill" class="trial-progress-fill"></div>
          </div>
          <div id="trial-minigame-content"></div>
        </div>
      </section>

      <section id="heistStage" class="panel stage-panel hidden">
        <div class="stage-header">
          <div>
            <span id="stageHeistTitle" class="stage-tag">العملية</span>
            <h2 id="stageStepTitle">المرحلة 1</h2>
          </div>
          <button id="abortHeistBtn" class="btn btn-danger-outline">انسحاب</button>
        </div>
        <div class="progress-track">
          <div id="stageProgressFill" class="progress-fill"></div>
        </div>
        <p id="stageDesc" class="stage-desc"></p>
        <div id="minigameViewport" class="minigame-viewport"></div>
        <div id="stageFeedback" class="stage-feedback"></div>
      </section>
    </div>

    <!-- ==================== 2. قسم البائع الغير القانوني ==================== -->
    <div id="section-illegal-vendor" class="view-section hidden">
      <section id="blackMarketSection" class="blackmarket-section">
        <div class="bm-header-bar">
          <div>
            <span class="trial-badge">السوق السوداء — 1885</span>
            <h2 style="margin:4px 0 0;">البائع الغير القانوني</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="btnSwitchVendor" type="button" class="btn-med-ghost">تبديل البائع</button>
            <button id="btnBackToHeists" type="button" class="btn-med-ghost">العودة للسرقات</button>
          </div>
        </div>

        <div id="vendorIntroCard" class="bm-intro-card">
          <h3 id="vendorIntroTitle" style="margin:0 0 8px;color:#f0c855;">تعريف البائع الغير القانوني</h3>
          <p id="vendorIntroDesc" style="margin:0 0 14px;line-height:1.8;color:#e6decb;">
            في أزقة السوق السوداء ستقابل بائعين بشخصيات مختلفة: بائع عادي، بائع بخيل يرفض بعض السلع، بائع سارق يحاول خطف غرضك ويشغّل ميني-جيم القفل المتحرك لتوقيفه، وبائع غبي يسهل النصب عليه وقبول أي شيء منه. عند بدء التواصل يبدأ البائع دائماً بـ "أهلا بك ماذا تريد" وتكون المحادثة مفتوحة وغير محدودة الردود حول المونشاين، الدخان، الرصاص، وأي موضوع تتحدث فيه.
          </p>
          <button id="btnStartVendorChat" type="button" class="btn btn-gold">بدء التواصل مع البائع</button>
        </div>

        <div id="vendorStage" class="bm-stage hidden">
          <div class="bm-tri-layout">
            <div class="bm-bag-panel">
              <div>
                <h3 style="margin:0;color:#f0c855;">حقيبتي</h3>
                <p class="hint" style="margin:4px 0 0;">اختر غرضاً لتفعيل زر التسليم</p>
                <div id="playerBagItems" class="bm-bag-items"></div>
              </div>
              <div>
                <button id="btnDeliverItem" type="button" class="btn btn-gold bm-deliver-btn" disabled>تسليم</button>
              </div>
            </div>

            <div class="bm-center-vendor">
              <span id="vendorArchetypeBadge" class="trial-badge">شخصية البائع</span>
              <img id="vendorPhoto" src="" alt="صورة التاجر" class="bm-vendor-photo" />
              <h3 id="vendorName" style="margin:2px 0;font-size:1rem;color:#f0c855;">اسم التاجر</h3>
              <p id="vendorBio" style="margin:0;font-size:0.8rem;line-height:1.5;color:#cfc4b0;"></p>
              <div class="bm-mini-actions">
                <button id="btnStageSwitchVendor" type="button" class="btn-med-ghost" style="padding:6px 10px;font-size:12px;">تبديل التاجر</button>
                <button id="btnExitVendorFocus" type="button" class="btn-med-ghost" style="padding:6px 10px;font-size:12px;">خروج</button>
              </div>
            </div>

            <div class="bm-bag-panel">
              <div>
                <h3 style="margin:0;color:#63b3ed;">حقيبة التاجر</h3>
                <p class="hint" style="margin:4px 0 0;">البضائع غير القانونية المتاحة وما استلمه التاجر</p>
                <div id="vendorBagItems" class="bm-bag-items"></div>
              </div>
              <div id="vendorBagSummary" class="hint">اضغط على أي غرض للتفاوض أو السؤال عنه في الشات.</div>
            </div>
          </div>

          <div id="bmTheftMinigame" class="bm-theft-lock hidden">
            <strong style="color:#ff9c98;font-size:1.05rem;">⚠️ التاجر يحاول خطف الغرض! أوقف مؤشر القفل المتحرك داخل المنطقة الخضراء!</strong>
            <div class="bm-lock-track">
              <div id="bmLockZone" class="bm-lock-zone" style="left:39%;"></div>
              <div id="bmLockCursor" class="bm-lock-cursor" style="left:0%;"></div>
            </div>
            <button id="btnStopLock" type="button" class="btn btn-gold">توقيف القفل المتحرك الآن</button>
            <div id="bmLockResult" style="margin-top:10px;font-size:0.95rem;"></div>
          </div>

          <div class="bm-chat-box">
            <div id="bmChatMessages" class="bm-chat-messages"></div>
            <form id="bmChatForm" class="bm-chat-form">
              <input
                id="bmChatInput"
                type="text"
                placeholder="اكتب أي شيء هنا... التاجر سيتحاور معك في أي موضوع"
                autocomplete="off"
              />
              <button type="submit" class="btn btn-gold">إرسال</button>
            </form>
          </div>
        </div>
      </section>
    </div>

    <!-- ==================== 3. قسم نظام وزارة الصحة ==================== -->
    <div id="section-health" class="view-section hidden">
      <div class="moh-shell">
        <div class="moh-header">
          <div>
            <h2>نظام وزارة الصحة — حكومة وينترفيل</h2>
            <span style="font-size:13px;color:#9fb3c8;">البوابة الطبية الرسمية لإدارة البلاغات، المناوبات، والإنعاش الميداني</span>
          </div>
          <div id="moh-active-profile" class="moh-unit-badge">المسعف: غير مسجل | اليونت: —</div>
        </div>

        <div class="moh-nav">
          <button id="btn-open-unit-modal" type="button" class="moh-tab-btn">1. تسجيل اسم و يونت</button>
          <button type="button" class="moh-tab-btn active" data-moh-tab="tab-create-report">2. رفع تقرير</button>
          <button type="button" class="moh-tab-btn" data-moh-tab="tab-reports-log">3. سجل التقارير</button>
          <button type="button" class="moh-tab-btn" data-moh-tab="tab-duty-list">4. قائمة المتواجدين</button>
          <button type="button" class="moh-tab-btn" data-moh-tab="tab-revive">5. الإنعاش والجراحة</button>
        </div>

        <div id="tab-create-report" class="moh-panel">
          <h3 style="margin-top:0;color:#63b3ed;">استبيان رفع تقرير طبي جديد</h3>
          <p style="font-size:13px;color:#a0aec0;">سيتم منح التقرير رقماً تسلسلياً تصاعدياً تلقائياً (الرقم القادم: <strong id="next-mr-preview" style="color:#68d391;">MR-0001</strong>)</p>

          <form id="moh-report-form">
            <div class="wf-field">
              <label>عنوان التقرير الطبي</label>
              <input id="rep-title" type="text" placeholder="مثال: إنعاش مصاب بطلق ناري في ساحة وينترفيل" required />
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div class="wf-field">
                <label>اسم المصاب / آيدي اللاعب</label>
                <input id="rep-patient" type="text" placeholder="مثال: ID-1042 / فهد العتيبي" required />
              </div>
              <div class="wf-field">
                <label>نوع الحالة / الإصابة</label>
                <select id="rep-type">
                  <option value="طلق ناري ونزيف حاد">طلق ناري ونزيف حاد</option>
                  <option value="جرح قطعي عميق يحتاج تقطيب">جرح قطعي عميق يحتاج تقطيب</option>
                  <option value="إغماء وتوقف نبض (إنعاش قلبي)">إغماء وتوقف نبض (إنعاش قلبي)</option>
                  <option value="كسر مضاعف وحادث سير">كسر مضاعف وحادث سير</option>
                </select>
              </div>
            </div>
            <div class="wf-field">
              <label>المسعف المباشر واليونت</label>
              <input id="rep-medic" type="text" placeholder="يتم تعبئته تلقائياً بعد تسجيل الاسم واليونت" required />
            </div>
            <div class="wf-field">
              <label>تفاصيل الإجراءات الطبية المنفذة</label>
              <textarea id="rep-details" rows="3" placeholder="اكتب تفاصيل الفحص، إيقاف النزيف، تقطيب الجرح، والأدوية المعطاة..." required></textarea>
            </div>
            <button type="submit" class="btn-med-green">اعتماد ورفع التقرير الطبي</button>
          </form>
          <div id="rep-submit-msg" class="mini-feedback"></div>
        </div>

        <div id="tab-reports-log" class="moh-panel hidden">
          <h3 style="margin-top:0;color:#63b3ed;">سجل التقارير الطبية المعتمدة</h3>
          <div class="wf-field" style="display:flex;gap:8px;">
            <input id="search-report-input" type="text" placeholder="ابحث برقم التقرير مثل: MR-0001 أو MR-0002 ..." />
            <button id="btn-search-report" type="button" class="btn-med">بحث</button>
          </div>

          <div id="report-readonly-viewer" class="report-viewer-box hidden">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <strong style="color:#63b3ed;">معاينة التقرير (وضع المشاهدة فقط — التعديل مغلق)</strong>
              <span id="view-rep-code" class="report-code-tag">MR-0001</span>
            </div>
            <div class="wf-field">
              <label>عنوان التقرير</label>
              <input id="view-rep-title" type="text" readonly />
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div class="wf-field">
                <label>المصاب / الآيدي</label>
                <input id="view-rep-patient" type="text" readonly />
              </div>
              <div class="wf-field">
                <label>نوع الحالة</label>
                <input id="view-rep-type" type="text" readonly />
              </div>
            </div>
            <div class="wf-field">
              <label>المسعف واليونت والتاريخ</label>
              <input id="view-rep-meta" type="text" readonly />
            </div>
            <div class="wf-field">
              <label>تفاصيل الإجراءات الطبية</label>
              <textarea id="view-rep-details" rows="3" readonly></textarea>
            </div>
          </div>

          <div id="reports-list-container"></div>
        </div>

        <div id="tab-duty-list" class="moh-panel hidden">
          <h3 style="margin-top:0;color:#63b3ed;">قائمة المسعفين المتواجدين في الخدمة (On-Duty)</h3>
          <p style="font-size:13px;color:#a0aec0;">يتم تسجيل دخولك تلقائياً عند اعتماد الاسم واليونت، ويمكنك تسجيل الخروج من الخدمة في أي وقت.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button id="btn-duty-enter" type="button" class="btn-med-green">دخول الخدمة (On Duty)</button>
            <button id="btn-duty-leave" type="button" class="btn-med-red">خروج من الخدمة (Off Duty)</button>
          </div>
          <div id="duty-list-container" class="duty-list"></div>
        </div>

        <div id="tab-revive" class="moh-panel hidden">
          <div class="ems-intro-card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
              <div>
                <h3 style="margin:0 0 4px;color:#63b3ed;">نظام الإنعاش والتشخيص الطبي — جسم الإنسان التفاعلي</h3>
                <span style="font-size:12px;color:#a0aec0;">اختر منطقة مصابة من الجسم أو من القائمة لفحصها وتنفيذ العلاج أو الجراحة المصغرة</span>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button id="btn-simulate-trauma" type="button" class="btn-med-red">محاكاة حالة إصابة جديدة</button>
                <button id="btn-revive-patient" type="button" class="btn-med-green">إنعاش وإفاقة المصاب (Revive)</button>
              </div>
            </div>
            <div id="patient-vitals-bar" style="margin-top:12px;font-size:13px;color:#90cdf4;font-weight:700;">
              الحالة الحيوية: مصاب فاقد للوعي — نبض ضعيف — يحتاج فحص وتدخل طبي
            </div>
          </div>

          <div class="ems-body-system">
            <div class="ems-col-box">
              <div class="ems-col-title">مناطق الجسم والإصابات</div>
              <div id="body-parts-list"></div>
            </div>

            <div class="ems-col-box human-svg-stage">
              <div class="ems-col-title" style="width:100%;">مخطط جسم الإنسان التفاعلي</div>
              <svg viewBox="0 0 180 320" width="175" height="270">
                <circle id="zone-head" class="human-zone" cx="90" cy="36" r="22" fill="#4a5568" stroke="#cbd5e0" stroke-width="2" />
                <rect id="zone-chest" class="human-zone" x="62" y="64" width="56" height="68" rx="12" fill="#4a5568" stroke="#cbd5e0" stroke-width="2" />
                <rect id="zone-abdomen" class="human-zone" x="65" y="134" width="50" height="44" rx="10" fill="#4a5568" stroke="#cbd5e0" stroke-width="2" />
                <rect id="zone-left_arm" class="human-zone" x="34" y="68" width="22" height="88" rx="10" fill="#4a5568" stroke="#cbd5e0" stroke-width="2" />
                <rect id="zone-right_arm" class="human-zone" x="124" y="68" width="22" height="88" rx="10" fill="#4a5568" stroke="#cbd5e0" stroke-width="2" />
                <rect id="zone-left_leg" class="human-zone" x="64" y="184" width="23" height="118" rx="10" fill="#4a5568" stroke="#cbd5e0" stroke-width="2" />
                <rect id="zone-right_leg" class="human-zone" x="93" y="184" width="23" height="118" rx="10" fill="#4a5568" stroke="#cbd5e0" stroke-width="2" />
              </svg>
              <span style="font-size:11px;color:#a0aec0;">أحمر = إصابة نشطة | أخضر = تم العلاج</span>
            </div>

            <div class="ems-col-box">
              <div class="ems-col-title">سجل الفحص والعلاج الفوري</div>
              <div id="patient-medical-log" class="patient-log-box">بانتظار فحص المصاب...</div>
            </div>
          </div>

          <div id="surgery-minigame-panel" class="surgery-box hidden">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <h4 id="surgery-title" style="margin:0;color:#f0c855;">عملية جراحية مصغرة</h4>
              <button id="btn-close-surgery" type="button" class="btn-med-ghost">إغلاق العملية</button>
            </div>
            <p id="surgery-instruction" style="font-size:13px;color:#cbd5e0;margin:6px 0 10px;"></p>
            <div id="surgery-stage-container"></div>
            <div id="surgery-feedback" class="mini-feedback"></div>
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- مودال تسجيل اسم المسعف واليونت -->
  <div id="unit-modal-backdrop" class="wf-modal-backdrop">
    <div class="wf-modal-card">
      <h3>تسجيل اسم المسعف واليونت</h3>
      <p>أدخل اسمك الطبي ورقم/رمز اليونت للظهور في التقارير وقائمة المتواجدين في الخدمة.</p>
      <form id="unit-registration-form">
        <div class="wf-field">
          <label>اسم المسعف</label>
          <input id="modal-medic-name" type="text" placeholder="مثال: د. سالم الحربي" required />
        </div>
        <div class="wf-field">
          <label>اليونت الطبي (Unit)</label>
          <input id="modal-medic-unit" type="text" placeholder="مثال: EMS-04 أو وحدة وينترفيل 1" required />
        </div>
        <div class="wf-modal-actions">
          <button type="button" id="btn-cancel-unit-modal" class="btn-med-ghost">إلغاء</button>
          <button type="submit" class="btn-med-green">حفظ ودخول الخدمة</button>
        </div>
      </form>
    </div>
  </div>

  <script src="app.js"></script>
  <script>
    // =========================================================================
    // 1. إدارة القائمة المنسدلة والتنقل بين الأقسام
    // =========================================================================
    (function () {
      const menuBtn = document.getElementById("wf-menu-toggle");
      const dropdown = document.getElementById("wf-dropdown-menu");
      const navItems = document.querySelectorAll(".wf-drop-item[data-nav]");
      const sectionLabel = document.getElementById("wf-current-section-label");

      const sections = {
        heists: {
          el: document.getElementById("section-heists"),
          label: "القسم الحالي: نظام السرقات والعمليات"
        },
        health: {
          el: document.getElementById("section-health"),
          label: "القسم الحالي: نظام الصحة"
        },
        illegal_vendor: {
          el: document.getElementById("section-illegal-vendor"),
          label: "القسم الحالي: البائع الغير القانوني"
        }
      };

      function switchSection(targetKey) {
        if (!sections[targetKey]) return;
        document.body.classList.remove("vendor-focus-mode");
        Object.keys(sections).forEach((k) => {
          sections[k].el.classList.toggle("hidden", k !== targetKey);
        });
        navItems.forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.nav === targetKey);
        });
        sectionLabel.textContent = sections[targetKey].label;
        dropdown.classList.remove("open");
      }

      window.wfSwitchSection = switchSection;

      menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("open");
      });

      document.addEventListener("click", (e) => {
        if (!dropdown.contains(e.target) && !menuBtn.contains(e.target)) {
          dropdown.classList.remove("open");
        }
      });

      navItems.forEach((btn) => {
        btn.addEventListener("click", () => switchSection(btn.dataset.nav));
      });

      const backBtn = document.getElementById("btnBackToHeists");
      if (backBtn) {
        backBtn.addEventListener("click", () => switchSection("heists"));
      }
    })();

    // =========================================================================
    // 2. نظام البائع الغير القانوني (ذكاء اصطناعي + محادثة مفتوحة + 15 غرضاً)
    // =========================================================================
    (function () {
      const BM_ITEMS = [
        { id: "moonshine", name: "مونشاين مقطّر (Moonshine)", price: 120, miserOk: false },
        { id: "tobacco", name: "دخان مهرب فاخر (Smuggled Tobacco)", price: 85, miserOk: true },
        { id: "ammo", name: "رصاص خارق مهرب (Express Ammo)", price: 110, miserOk: true },
        { id: "powder", name: "بارود أسود عسكري (Black Powder)", price: 140, miserOk: false },
        { id: "opium", name: "صبغة أفيون خام (Opium Tincture)", price: 165, miserOk: false },
        { id: "bonds", name: "سندات مالية مزورة (Forged Bonds)", price: 220, miserOk: false },
        { id: "coins", name: "عملات فضية مزيفة (Counterfeit Coins)", price: 95, miserOk: true },
        { id: "venom", name: "سم أفاعٍ مركّز (Snake Venom)", price: 150, miserOk: false },
        { id: "nitro", name: "قارورة نيترو (Nitro Flask)", price: 240, miserOk: false },
        { id: "schedule", name: "جدول شحن القطارات (Rail Schedule)", price: 190, miserOk: true },
        { id: "blueprint", name: "مخطط خزنة البنك (Vault Blueprint)", price: 260, miserOk: false },
        { id: "watch", name: "ساعة جيب ذهبية مسروقة (Gold Watch)", price: 175, miserOk: true },
        { id: "stimulant", name: "منشط خيول غير قانوني (Stimulant)", price: 105, miserOk: true },
        { id: "parts", name: "قطع سلاح مقصوصة (Sawed-Off Parts)", price: 155, miserOk: false },
        { id: "ledger", name: "سجل رشاوى المأمور (Sheriff Ledger)", price: 250, miserOk: false }
      ];

      const BM_VENDORS = [
        {
          archetype: "normal",
          label: "بائع عادي",
          name: "أدريان كول — تاجر السوق الخلفية",
          photo: "https://cdn.discordapp.com/attachments/1462568880839852277/1578659088043343922/uxgypjdkytp81.png?ex=6b150058&is=6b13aed8&hm=897bbaa4bf14386f62d0eb5fa8e70ce23522bf0a0a5320e574356be89847b8fa&",
          bio: "تاجر مباشر يقدّر قيمة السلع ويعرض أسعاراً واضحة للصفقات."
        },
        {
          archetype: "miser",
          label: "بائع بخيل",
          name: "كلارنس ويت — شحيح الجيب",
          photo: "https://cdn.discordapp.com/attachments/1462568880839852277/1578658963568861295/xd7hrwa2TtAYPs4j4ggCDd-1024-80.png?ex=6b15003a&is=6b13aeba&hm=8103a33dc83c32de79f5610f623df499c2c08ec8460971633612428c720dd27b&",
          bio: "يمسك على قرشه بقوة، يرفض بعض الأغراض ويبخس في الأسعار."
        },
        {
          archetype: "thief",
          label: "بائع سارق",
          name: "كولتون كيد — خاطف الظلال",
          photo: "https://cdn.discordapp.com/attachments/1462568880839852277/1578658818538213536/latest.png?ex=6b150018&is=6b13ae98&hm=e3d1e12daae1709e7fc35501191b5afac2abf2225dc381852ecd2130cad2d7f0&",
          bio: "يحاول خطف غرضك فور تسليمه؛ أوقف مؤشر القفل المتحرك داخل المنطقة الخضراء!"
        },
        {
          archetype: "fool",
          label: "بائع غبي",
          name: "بوبو تود — ساذج الحدود",
          photo: "https://cdn.discordapp.com/attachments/1462568880839852277/1578658770580545596/latest.png?ex=6b15000c&is=6b13ae8c&hm=0f1c267e73c55215148931b718d9d03d4d0434996fa033451f0f0ba8855af9dd&",
          bio: "سهل النصب عليه ويقبل بأي غرض تسلّمه له."
        },
        {
          archetype: "normal",
          label: "بائع عادي",
          name: "هوراس بيل — وسيط المرافئ",
          photo: "https://cdn.discordapp.com/attachments/1462568880839852277/1578658643878875226/what-is-your-favorite-unique-npc-that-contributes-nothing-v0-3tnas20pa7ga1.png?ex=6b14ffee&is=6b13ae6e&hm=c5831eb12b901a0f8928eb34132b7aaedc104ddeaee87252f3f1625f76fb1d68&",
          bio: "يتداول في البضائع المهربة بهدوء ومباشرة."
        },
        {
          archetype: "miser",
          label: "بائع بخيل",
          name: "إبنيزر فينش — حارس الدراهم",
          photo: "https://media.discordapp.net/attachments/1462568880839852277/1578658604096168037/latest.png?ex=6b14ffe5&is=6b13ae65&hm=48a2a6cfefa9bd01106c21120fabd1f9568ac08d67fff1c92836f0b912bb5637&format=webp&quality=lossless&width=768&height=713",
          bio: "يرفض السلع ذات الكلفة العالية ويحاول تقليل الدفع لأقصى حد."
        }
      ];

      const startBtn = document.getElementById("btnStartVendorChat");
      const switchBtn = document.getElementById("btnSwitchVendor");
      const stageSwitchBtn = document.getElementById("btnStageSwitchVendor");
      const exitFocusBtn = document.getElementById("btnExitVendorFocus");

      const stageEl = document.getElementById("vendorStage");
      const photoEl = document.getElementById("vendorPhoto");
      const badgeEl = document.getElementById("vendorArchetypeBadge");
      const nameEl = document.getElementById("vendorName");
      const bioEl = document.getElementById("vendorBio");
      const chatBoxEl = document.getElementById("bmChatMessages");
      const chatFormEl = document.getElementById("bmChatForm");
      const chatInputEl = document.getElementById("bmChatInput");
      const playerBagEl = document.getElementById("playerBagItems");
      const vendorBagEl = document.getElementById("vendorBagItems");
      const summaryEl = document.getElementById("vendorBagSummary");
      const deliverBtn = document.getElementById("btnDeliverItem");

      const theftBox = document.getElementById("bmTheftMinigame");
      const lockCursor = document.getElementById("bmLockCursor");
      const stopLockBtn = document.getElementById("btnStopLock");
      const lockResult = document.getElementById("bmLockResult");

      if (!startBtn || !stageEl) return;

      let idx = 0;
      let currentVendor = BM_VENDORS[0];
      let selectedId = null;
      let cash = 300;
      let lockInterval = null;
      let lockPos = 0;
      let lockDir = 1;
      let pendingTheftItem = null;
      let chatHistory = [];

      let playerBag = [
        { ...BM_ITEMS[0], qty: 2 },
        { ...BM_ITEMS[1], qty: 2 },
        { ...BM_ITEMS[2], qty: 2 },
        { ...BM_ITEMS[7], qty: 1 },
        { ...BM_ITEMS[6], qty: 2 }
      ];
      let vendorBag = BM_ITEMS.slice(0, 10).map((it, i) => ({ ...it, qty: (i % 3) + 1 }));

      function addMsg(who, txt) {
        const m = document.createElement("div");
        m.className = `bm-msg ${who}`;
        m.textContent = txt;
        chatBoxEl.appendChild(m);
        chatBoxEl.scrollTop = chatBoxEl.scrollHeight;
        chatHistory.push({ who, text: txt });
        return m;
      }

      function syncDeliverBtn() {
        deliverBtn.disabled = !selectedId;
      }

      function pickOne(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
      }

      function fallbackReply(text, item = null) {
        const clean = text.trim();
        const lower = clean.toLowerCase();

        if (item) {
          if (currentVendor.archetype === "miser" && !item.miserOk) {
            return `${item.name} سعره يقص الظهر، ما يسوى عندي ولا نصف القيمة.`;
          }
          if (currentVendor.archetype === "fool") {
            return `أوه! ${item.name} هذا شكله أسطوري! أعطني أي شيء معك وأنا راضي!`;
          }
          if (currentVendor.archetype === "thief") {
            return `قرب ${item.name} مني شوي... خلني أتأكد منه قبل ما يطير من يدك!`;
          }
          return `${item.name} متوفر عندي بحدود $${item.price}، تبي تشتري ولا معك بضاعة تبي تسلّمها؟`;
        }

        if (/^(السلام|مرحبا|هلا|اهلا|أهلا|سلام)/.test(lower)) {
          if (currentVendor.archetype === "miser") return "وعليكم السلام، اختصر الكلام ولا تطوّل عشان الوقت بفلوس.";
          if (currentVendor.archetype === "thief") return "حياك الله... أيديك على جيبك وحقيبتك، السوق هنا ما فيه أمان.";
          if (currentVendor.archetype === "fool") return "أهلاً وسهلاً! يا مرحبا ألف... نسيت وش كنت بقول بس كمل كلامك!";
          return "أهلاً بك، حياك في الركن الخفي. وش اللي جايبك اليوم؟";
        }

        if (lower.includes("مونشاين") || lower.includes("moonshine")) {
          return currentVendor.archetype === "fool"
            ? "المونشاين هذا عصير عنب مطوّر صح؟ أنا أحب أي شيء يلمع داخل القارورة!"
            : "المونشاين المقطّر يمشي بسرعة عند أهل السهر، أهم شيء ما يشمّه المأمور.";
        }

        if (lower.includes("دخان") || lower.includes("tobacco")) {
          return currentVendor.archetype === "miser"
            ? "الدخان موجود بكثرة، يعني السعر لازم يكون نازل وما فيه زيادة."
            : "الدخان المهرب من أكثر الأشياء المطلوبة في السوق.";
        }

        if (lower.includes("رصاص") || lower.includes("ذخيرة") || lower.includes("ammo")) {
          return currentVendor.archetype === "fool"
            ? "الرصاص يطير بسرعة لما تضغط الزناد... صح؟ أكيد صح!"
            : "الذخيرة تلزمك وقت المواجهات والسطو، تبي منها شيء؟";
        }

        if (currentVendor.archetype === "miser") {
          return pickOne([
            `طيب وبعدين؟ كلامك عن "${clean}" ما يدخل قرش زيادة في جيبي.`,
            `اممم... "${clean}"، خلنا ندخل في المفيد ولا نضيع وقت على الفاضي.`
          ]);
        }
        if (currentVendor.archetype === "thief") {
          return pickOne([
            `حلو كلامك... بس عيني على اللي في حقيبتك أكثر من "${clean}".`,
            `ماشي معك في "${clean}"، بس لو مديت يدك بغرض للتسليم خلك منتبه للقفل!`
          ]);
        }
        if (currentVendor.archetype === "fool") {
          return pickOne([
            `والله إنك صادق في "${clean}"! حتى لو ما فهمت كل كلمة بس أنا معك!`,
            `يا سلام عليك! "${clean}" كلام كبير، عطني أي غرض من حقيبتك وأنا أصدّقك!`
          ]);
        }
        return pickOne([
          `فهمت قصدك بخصوص "${clean}"، تبي نكمل كلام ولا ناوي تسلّم غرض من حقيبتك؟`,
          `تمام، بخصوص "${clean}" أنا متابع معك؛ وش الخطوة الجاية؟`
        ]);
      }

      async function getSmartVendorReply(text, item = null) {
        try {
          const res = await fetch("/api/vendor/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: item ? `يسأل اللاعب عن الغرض: ${item.name} (${text})` : text,
              history: chatHistory,
              vendor: {
                name: currentVendor.name,
                archetype: currentVendor.archetype,
                label: currentVendor.label,
                bio: currentVendor.bio
              }
            })
          });
          if (res.ok) {
            const data = await res.json();
            if (data && data.reply) return data.reply;
          }
        } catch (_) {}
        return fallbackReply(text, item);
      }

      async function sendPlayerTalk(text, item = null) {
        addMsg("player", text);
        const typingEl = document.createElement("div");
        typingEl.className = "bm-msg vendor";
        typingEl.textContent = "يكتب...";
        chatBoxEl.appendChild(typingEl);
        chatBoxEl.scrollTop = chatBoxEl.scrollHeight;

        const reply = await getSmartVendorReply(text, item);
        typingEl.remove();
        addMsg("vendor", reply);
      }

      function renderBags() {
        playerBagEl.innerHTML = "";
        if (!playerBag.length) {
          playerBagEl.innerHTML = `<span class="hint">حقيبتي فارغة.</span>`;
        } else {
          playerBag.forEach((it) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = `bm-item-btn ${selectedId === it.id ? "selected" : ""}`;
            b.textContent = `${it.name} (${it.qty}) — $${it.price}`;
            b.onclick = () => {
              selectedId = selectedId === it.id ? null : it.id;
              syncDeliverBtn();
              renderBags();
            };
            playerBagEl.appendChild(b);
          });
        }

        vendorBagEl.innerHTML = "";
        vendorBag.forEach((it) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "bm-item-btn";
          b.textContent = `${it.name} (${it.qty}) — $${it.price}`;
          b.onclick = () => {
            sendPlayerTalk(`كم سعر ${it.name}؟`, it);
          };
          vendorBagEl.appendChild(b);
        });

        summaryEl.textContent = `رصيدك: $${cash} | عدد الأصناف غير القانونية: ${BM_ITEMS.length}`;
      }

      function openSession() {
        currentVendor = BM_VENDORS[idx % BM_VENDORS.length];
        photoEl.src = currentVendor.photo;
        photoEl.alt = currentVendor.name;
        badgeEl.textContent = currentVendor.label;
        nameEl.textContent = currentVendor.name;
        bioEl.textContent = currentVendor.bio;

        document.body.classList.add("vendor-focus-mode");
        stageEl.classList.remove("hidden");
        stageEl.style.display = "flex";
        theftBox.classList.add("hidden");
        lockResult.textContent = "";
        selectedId = null;
        syncDeliverBtn();
        renderBags();

        chatHistory = [];
        chatBoxEl.innerHTML = "";
        addMsg("vendor", "أهلا بك ماذا تريد");
        if (chatInputEl) chatInputEl.focus();
      }

      function stopLock() {
        if (lockInterval) {
          clearInterval(lockInterval);
          lockInterval = null;
        }
      }

      function startLockMinigame(item) {
        pendingTheftItem = item;
        lockPos = 0;
        lockDir = 1;
        lockResult.textContent = "";
        theftBox.classList.remove("hidden");
        stopLock();

        lockInterval = setInterval(() => {
          lockPos += lockDir * 3.5;
          if (lockPos >= 96) { lockPos = 96; lockDir = -1; }
          else if (lockPos <= 0) { lockPos = 0; lockDir = 1; }
          lockCursor.style.left = `${lockPos}%`;
        }, 22);
      }

      stopLockBtn.addEventListener("click", () => {
        if (!lockInterval || !pendingTheftItem) return;
        stopLock();
        const item = pendingTheftItem;
        pendingTheftItem = null;

        const center = lockPos + 1.5;
        if (center >= 38 && center <= 62) {
          const pay = Math.round(item.price * 1.15);
          cash += pay;
          vendorBag.push({ ...item, qty: 1 });
          lockResult.style.color = "#8ce8bf";
          lockResult.textContent = `أوقفت القفل المتحرك بنجاح! منعت السرقة وحصلت على $${pay}.`;
          addMsg("vendor", `أوقفت القفل قبل أخطف ${item.name}! خذ $${pay} وخلنا نكمل.`);
        } else {
          vendorBag.push({ ...item, qty: 1 });
          lockResult.style.color = "#ff8b84";
          lockResult.textContent = `تأخرت! التاجر خطف ${item.name}.`;
          addMsg("vendor", `هاها! خطفت ${item.name} والقفل انقفل عليك!`);
        }
        renderBags();
        setTimeout(() => theftBox.classList.add("hidden"), 1600);
      });

      deliverBtn.addEventListener("click", () => {
        if (!selectedId) return;
        const foundIdx = playerBag.findIndex((x) => x.id === selectedId);
        if (foundIdx === -1) return;

        const chosen = { ...playerBag[foundIdx], qty: 1 };
        playerBag[foundIdx].qty -= 1;
        if (playerBag[foundIdx].qty <= 0) {
          playerBag.splice(foundIdx, 1);
          selectedId = null;
        }
        syncDeliverBtn();
        renderBags();
        addMsg("player", `سلّمتك ${chosen.name}`);

        if (currentVendor.archetype === "thief") {
          addMsg("vendor", `هاته بسرعة! (يحاول خطف ${chosen.name} — أوقف القفل المتحرك!)`);
          startLockMinigame(chosen);
          return;
        }
        if (currentVendor.archetype === "fool") {
          const scam = Math.round(chosen.price * 1.8) + 50;
          cash += scam;
          vendorBag.push(chosen);
          renderBags();
          addMsg("vendor", `يا سلام! ${chosen.name} كأنه كنز! خذ $${scam} وأنا مبسوط!`);
          return;
        }
        if (currentVendor.archetype === "miser") {
          if (!chosen.miserOk) {
            const back = playerBag.find((x) => x.id === chosen.id);
            if (back) back.qty += 1;
            else playerBag.push(chosen);
            renderBags();
            addMsg("vendor", `أرفض ${chosen.name}! رجّعه لحقيبتك، ما أدفع فيه شيء.`);
            return;
          }
          const lowPay = Math.max(25, Math.round(chosen.price * 0.55));
          cash += lowPay;
          vendorBag.push(chosen);
          renderBags();
          addMsg("vendor", `باخذه منك بـ $${lowPay} بس، ولا تطلب أكثر.`);
          return;
        }

        cash += chosen.price;
        vendorBag.push(chosen);
        renderBags();
        addMsg("vendor", `استلمت ${chosen.name} وهذي $${chosen.price}. وش تحب نتكلم فيه بعد؟`);
      });

      chatFormEl.addEventListener("submit", (e) => {
        e.preventDefault();
        const txt = chatInputEl.value.trim();
        if (!txt) return;
        chatInputEl.value = "";
        sendPlayerTalk(txt);
      });

      startBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openSession();
      });

      const cycleVendor = (e) => {
        e.preventDefault();
        idx = (idx + 1) % BM_VENDORS.length;
        openSession();
      };

      switchBtn.addEventListener("click", cycleVendor);
      if (stageSwitchBtn) stageSwitchBtn.addEventListener("click", cycleVendor);

      if (exitFocusBtn) {
        exitFocusBtn.addEventListener("click", () => {
          stopLock();
          document.body.classList.remove("vendor-focus-mode");
          stageEl.classList.add("hidden");
          stageEl.style.display = "none";
        });
      }
    })();

    // =========================================================================
    // 3. نظام وزارة الصحة
    // =========================================================================
    (function () {
      const mohTabs = document.querySelectorAll(".moh-tab-btn[data-moh-tab]");
      const mohPanels = document.querySelectorAll(".moh-panel");
      const profileBadge = document.getElementById("moh-active-profile");
      const repMedicInput = document.getElementById("rep-medic");
      const nextMrPreview = document.getElementById("next-mr-preview");

      const unitModal = document.getElementById("unit-modal-backdrop");
      const openUnitModalBtn = document.getElementById("btn-open-unit-modal");
      const cancelUnitModalBtn = document.getElementById("btn-cancel-unit-modal");
      const unitForm = document.getElementById("unit-registration-form");
      const modalNameInput = document.getElementById("modal-medic-name");
      const modalUnitInput = document.getElementById("modal-medic-unit");

      let mohState = {
        medicName: "",
        medicUnit: "",
        onDuty: false,
        reportCounter: 1,
        reports: [],
        dutyRoster: [
          { name: "د. طارق المنصور", unit: "EMS-01", status: "في الخدمة" },
          { name: "المسعف راكان الشمري", unit: "EMS-02", status: "في الخدمة" }
        ],
        injuries: [
          { id: "chest", label: "الصدر والقلب", status: "injured", issue: "نزيف داخلي وطلق ناري", surgery: "vessel" },
          { id: "abdomen", label: "البطن والأحشاء", status: "injured", issue: "جرح قطعي عميق يحتاج تقطيب", surgery: "suture" },
          { id: "head", label: "الرأس والوعي", status: "healthy", issue: "مستقر", surgery: null },
          { id: "left_arm", label: "الذراع الأيسر", status: "healthy", issue: "مستقر", surgery: "suture" },
          { id: "right_arm", label: "الذراع الأيمن", status: "healthy", issue: "مستقر", surgery: null },
          { id: "left_leg", label: "الساق اليسرى", status: "healthy", issue: "مستقر", surgery: "vessel" },
          { id: "right_leg", label: "الساق اليمنى", status: "healthy", issue: "مستقر", surgery: null }
        ],
        patientLogs: ["تم استقبال الحالة في غرفة الطوارئ."]
      };

      function formatReportCode(num) {
        return `MR-${String(num).padStart(4, "0")}`;
      }

      function refreshProfileUI() {
        nextMrPreview.textContent = formatReportCode(mohState.reportCounter);
        if (mohState.medicName) {
          const dutyText = mohState.onDuty ? "On-Duty" : "Off-Duty";
          profileBadge.textContent = `المسعف: ${mohState.medicName} | اليونت: ${mohState.medicUnit || "—"} (${dutyText})`;
          repMedicInput.value = `${mohState.medicName} (${mohState.medicUnit || "بدون يونت"})`;
        } else {
          profileBadge.textContent = "المسعف: غير مسجل | اليونت: —";
        }
      }

      mohTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          mohTabs.forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          const targetId = tab.dataset.mohTab;
          mohPanels.forEach((p) => p.classList.toggle("hidden", p.id !== targetId));
          if (targetId === "tab-reports-log") renderReportsList();
          if (targetId === "tab-duty-list") renderDutyRoster();
          if (targetId === "tab-revive") renderBodySystem();
        });
      });

      openUnitModalBtn.addEventListener("click", () => {
        modalNameInput.value = mohState.medicName;
        modalUnitInput.value = mohState.medicUnit;
        unitModal.classList.add("open");
      });

      cancelUnitModalBtn.addEventListener("click", () => unitModal.classList.remove("open"));

      unitForm.addEventListener("submit", (e) => {
        e.preventDefault();
        mohState.medicName = modalNameInput.value.trim();
        mohState.medicUnit = modalUnitInput.value.trim();
        mohState.onDuty = true;
        const exists = mohState.dutyRoster.find((d) => d.name === mohState.medicName);
        if (exists) {
          exists.unit = mohState.medicUnit;
          exists.status = "في الخدمة";
        } else {
          mohState.dutyRoster.push({
            name: mohState.medicName,
            unit: mohState.medicUnit,
            status: "في الخدمة"
          });
        }
        refreshProfileUI();
        renderDutyRoster();
        unitModal.classList.remove("open");
      });

      const reportForm = document.getElementById("moh-report-form");
      const repSubmitMsg = document.getElementById("rep-submit-msg");

      reportForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = formatReportCode(mohState.reportCounter);
        mohState.reportCounter += 1;

        const newReport = {
          code,
          title: document.getElementById("rep-title").value.trim(),
          patient: document.getElementById("rep-patient").value.trim(),
          type: document.getElementById("rep-type").value,
          medic: document.getElementById("rep-medic").value.trim(),
          details: document.getElementById("rep-details").value.trim(),
          createdAt: new Date().toLocaleString("ar-EG")
        };

        mohState.reports.unshift(newReport);
        refreshProfileUI();
        reportForm.reset();
        refreshProfileUI();
        repSubmitMsg.className = "mini-feedback ok-text";
        repSubmitMsg.textContent = `تم اعتماد ورفع التقرير بنجاح برقم تسلسلي: ${code}`;
      });

      const reportsListContainer = document.getElementById("reports-list-container");
      const viewerBox = document.getElementById("report-readonly-viewer");
      const searchRepInput = document.getElementById("search-report-input");
      const searchRepBtn = document.getElementById("btn-search-report");

      function openReportReadonly(rep) {
        viewerBox.classList.remove("hidden");
        document.getElementById("view-rep-code").textContent = rep.code;
        document.getElementById("view-rep-title").value = rep.title;
        document.getElementById("view-rep-patient").value = rep.patient;
        document.getElementById("view-rep-type").value = rep.type;
        document.getElementById("view-rep-meta").value = `${rep.medic} — ${rep.createdAt}`;
        document.getElementById("view-rep-details").value = rep.details;
      }

      function renderReportsList(filterCode = "") {
        const q = filterCode.trim().toLowerCase();
        const list = q
          ? mohState.reports.filter((r) => r.code.toLowerCase().includes(q) || r.title.toLowerCase().includes(q))
          : mohState.reports;

        if (list.length === 0) {
          reportsListContainer.innerHTML = `<p style="color:#a0aec0;margin-top:12px;">لا توجد تقارير مطابقة حالياً.</p>`;
          return;
        }

        reportsListContainer.innerHTML = list
          .map(
            (r) => `
          <div class="report-list-item" data-code="${r.code}">
            <div>
              <strong>${r.title}</strong>
              <div style="font-size:12px;color:#a0aec0;">المصاب: ${r.patient} | ${r.createdAt}</div>
            </div>
            <span class="report-code-tag">${r.code}</span>
          </div>
        `
          )
          .join("");

        reportsListContainer.querySelectorAll(".report-list-item").forEach((row) => {
          row.addEventListener("click", () => {
            const found = mohState.reports.find((item) => item.code === row.dataset.code);
            if (found) openReportReadonly(found);
          });
        });
      }

      searchRepBtn.addEventListener("click", () => renderReportsList(searchRepInput.value));
      searchRepInput.addEventListener("input", () => renderReportsList(searchRepInput.value));

      const dutyListContainer = document.getElementById("duty-list-container");
      document.getElementById("btn-duty-enter").addEventListener("click", () => {
        const name = mohState.medicName || "مسعف مناوب";
        const unit = mohState.medicUnit || "EMS-00";
        mohState.medicName = name;
        mohState.medicUnit = unit;
        mohState.onDuty = true;
        const found = mohState.dutyRoster.find((d) => d.name === name);
        if (found) {
          found.status = "في الخدمة";
          found.unit = unit;
        } else {
          mohState.dutyRoster.push({ name, unit, status: "في الخدمة" });
        }
        refreshProfileUI();
        renderDutyRoster();
      });

      document.getElementById("btn-duty-leave").addEventListener("click", () => {
        mohState.onDuty = false;
        if (mohState.medicName) {
          mohState.dutyRoster = mohState.dutyRoster.filter((d) => d.name !== mohState.medicName);
        }
        refreshProfileUI();
        renderDutyRoster();
      });

      function renderDutyRoster() {
        const active = mohState.dutyRoster.filter((d) => d.status === "في الخدمة");
        if (active.length === 0) {
          dutyListContainer.innerHTML = `<p style="color:#a0aec0;">لا يوجد مسعفون مسجلون في الخدمة حالياً.</p>`;
          return;
        }
        dutyListContainer.innerHTML = active
          .map(
            (d) => `
          <div class="duty-row">
            <strong>${d.name}</strong>
            <span class="moh-unit-badge">${d.unit} • ${d.status}</span>
          </div>
        `
          )
          .join("");
      }

      const bodyPartsListEl = document.getElementById("body-parts-list");
      const patientLogEl = document.getElementById("patient-medical-log");
      const vitalsBarEl = document.getElementById("patient-vitals-bar");
      const surgeryPanel = document.getElementById("surgery-minigame-panel");
      const surgeryTitleEl = document.getElementById("surgery-title");
      const surgeryInstEl = document.getElementById("surgery-instruction");
      const surgeryStageEl = document.getElementById("surgery-stage-container");
      const surgeryFeedbackEl = document.getElementById("surgery-feedback");

      function addPatientLog(msg) {
        mohState.patientLogs.unshift(`[${new Date().toLocaleTimeString("ar-EG")}] ${msg}`);
        patientLogEl.innerHTML = mohState.patientLogs.map((l) => `<div>• ${l}</div>`).join("");
      }

      function renderBodySystem() {
        bodyPartsListEl.innerHTML = mohState.injuries
          .map((part) => {
            const cls = part.status === "injured" ? "has-injury" : part.status === "treated" ? "treated" : "";
            const stText = part.status === "injured" ? "مصاب" : part.status === "treated" ? "معالج" : "سليم";
            return `
            <div class="body-part-card ${cls}" data-part="${part.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>${part.label}</strong>
                <span style="font-size:11px;">${stText}</span>
              </div>
              <div style="font-size:12px;color:#cbd5e0;margin-top:3px;">${part.issue}</div>
            </div>
          `;
          })
          .join("");

        mohState.injuries.forEach((part) => {
          const svgZone = document.getElementById(`zone-${part.id}`);
          if (svgZone) {
            svgZone.setAttribute(
              "fill",
              part.status === "injured" ? "#c53030" : part.status === "treated" ? "#2f855a" : "#4a5568"
            );
          }
        });

        bodyPartsListEl.querySelectorAll(".body-part-card").forEach((card) => {
          card.addEventListener("click", () => inspectBodyPart(card.dataset.part));
        });

        patientLogEl.innerHTML = mohState.patientLogs.map((l) => `<div>• ${l}</div>`).join("");
      }

      function inspectBodyPart(partId) {
        const part = mohState.injuries.find((p) => p.id === partId);
        if (!part) return;
        addPatientLog(`فحص ${part.label}: ${part.issue}`);

        if (part.status === "injured") {
          openSurgeryForPart(part);
        } else {
          part.status = "treated";
          part.issue = "تم الفحص والتثبيت الميداني";
          renderBodySystem();
        }
      }

      document.querySelectorAll(".human-zone").forEach((zone) => {
        zone.addEventListener("click", () => {
          const id = zone.id.replace("zone-", "");
          inspectBodyPart(id);
        });
      });

      function openSurgeryForPart(part) {
        surgeryPanel.classList.remove("hidden");
        surgeryFeedbackEl.textContent = "";
        surgeryFeedbackEl.className = "mini-feedback";

        if (part.surgery === "vessel") {
          surgeryTitleEl.textContent = `جراحة الأوعية الدموية — ${part.label}`;
          surgeryInstEl.textContent = "اضغط على نقاط الوصل المتقطعة لتوصيل الشريان والوريد وإيقاف النزيف الداخلي.";
          surgeryStageEl.innerHTML = `
            <div class="vessel-stage">
              <div class="vessel-row">
                <div class="vessel-tube vessel-artery">شريان</div>
                <button type="button" class="vessel-gap-btn" data-v="1">وصل الشريان</button>
                <div class="vessel-tube vessel-artery">استمرار</div>
              </div>
              <div class="vessel-row">
                <div class="vessel-tube vessel-vein">وريد</div>
                <button type="button" class="vessel-gap-btn" data-v="2">وصل الوريد</button>
                <div class="vessel-tube vessel-vein">استمرار</div>
              </div>
            </div>
          `;
          let connectedCount = 0;
          surgeryStageEl.querySelectorAll(".vessel-gap-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.classList.contains("connected")) return;
              btn.classList.add("connected");
              btn.textContent = "تم الوصل ✓";
              connectedCount += 1;
              if (connectedCount === 2) {
                part.status = "treated";
                part.issue = "تم إصلاح الأوعية وإيقاف النزيف";
                surgeryFeedbackEl.className = "mini-feedback ok-text";
                surgeryFeedbackEl.textContent = `نجحت الجراحة في ${part.label}!`;
                addPatientLog(`إتمام جراحة الأوعية في ${part.label}.`);
                renderBodySystem();
              }
            });
          });
        } else {
          surgeryTitleEl.textContent = `تقطيب الجرح الجراحي — ${part.label}`;
          surgeryInstEl.textContent = "اضغط على النقاط الصفراء العلوية والسفلية لإتمام غرز الخياطة وإغلاق الجرح.";
          surgeryStageEl.innerHTML = `
            <div class="skin-wound-stage">
              <div class="wound-cut-line"></div>
              ${[25, 50, 75]
                .map(
                  (pos, idx) => `
                <div class="suture-pair" style="left:${pos}%;">
                  <button type="button" class="suture-dot" data-idx="${idx}" data-side="top"></button>
                  <div class="suture-thread" id="thread-${idx}"></div>
                  <button type="button" class="suture-dot" data-idx="${idx}" data-side="bot"></button>
                </div>
              `
                )
                .join("")}
            </div>
          `;
          const pairClicks = [0, 0, 0];
          let stitchedTotal = 0;
          surgeryStageEl.querySelectorAll(".suture-dot").forEach((dot) => {
            dot.addEventListener("click", () => {
              if (dot.classList.contains("active")) return;
              dot.classList.add("active");
              const i = Number(dot.dataset.idx);
              pairClicks[i] += 1;
              if (pairClicks[i] >= 2) {
                const th = document.getElementById(`thread-${i}`);
                if (th && !th.classList.contains("stitched")) {
                  th.classList.add("stitched");
                  stitchedTotal += 1;
                }
              }
              if (stitchedTotal === 3) {
                part.status = "treated";
                part.issue = "تم التقطيب الجراحي بنجاح";
                surgeryFeedbackEl.className = "mini-feedback ok-text";
                surgeryFeedbackEl.textContent = `تم إغلاق الجرح في ${part.label} بنجاح!`;
                addPatientLog(`إتمام التقطيب الجراحي في ${part.label}.`);
                renderBodySystem();
              }
            });
          });
        }
      }

      document.getElementById("btn-close-surgery").addEventListener("click", () => {
        surgeryPanel.classList.add("hidden");
      });

      document.getElementById("btn-simulate-trauma").addEventListener("click", () => {
        mohState.injuries[0].status = "injured";
        mohState.injuries[0].issue = "إصابة جديدة بالصدر تحتاج تدخل";
        mohState.injuries[1].status = "injured";
        mohState.injuries[1].issue = "جرح قطعي جديد في البطن";
        vitalsBarEl.textContent = "الحالة الحيوية: طارئة — توجد إصابات نشطة تتطلب فحصاً وجراحة";
        addPatientLog("تم تسجيل إصابة طارئة جديدة على المصاب.");
        renderBodySystem();
      });

      document.getElementById("btn-revive-patient").addEventListener("click", () => {
        mohState.injuries.forEach((p) => {
          p.status = "treated";
          p.issue = "مستقر بعد الإنعاش";
        });
        vitalsBarEl.textContent = "الحالة الحيوية: مستقر ومُنعش بالكامل — النبض والتنفس طبيعيان";
        addPatientLog("تم إنعاش المصاب وإفاقته بنجاح.");
        renderBodySystem();
      });

      refreshProfileUI();
      renderReportsList();
      renderDutyRoster();
      renderBodySystem();
    })();

    // =========================================================================
    // 4. نظام وضع التجربة التفاعلي للسرقات
    // =========================================================================
    (function () {
      const selectEl = document.getElementById("trial-heist-select");
      const startBtn = document.getElementById("btn-start-trial");
      const nextBtn = document.getElementById("btn-next-trial-step");
      const finishBtn = document.getElementById("btn-finish-trial");
      const statusEl = document.getElementById("trial-status");
      const arenaEl = document.getElementById("trial-arena");
      const fillEl = document.getElementById("trial-progress-fill");
      const gameContentEl = document.getElementById("trial-minigame-content");

      if (!selectEl || !startBtn || !nextBtn || !finishBtn || !statusEl || !arenaEl || !gameContentEl) return;

      let activeRun = null;
      let activeCleanup = null;

      const HEIST_PLANS = {
        "valentine-bank": {
          heistName: "سرقة بنك فالنتين",
          simulatedLoot: 1500,
          steps: [
            { key: "brute_force", label: "اختراق الأحرف المتحركة والتقاط الحرف الأحمر" },
            { key: "data_crack", label: "كسر البيانات وإيقاف المستطيلات على الخط الأحمر" },
            { key: "fingerprint", label: "تهكير واستنساخ البصمة" },
            { key: "lockpick", label: "فك القفل المتحرك" },
            { key: "vault_ring", label: "قفل الخزنة الدائري الصعب" },
            { key: "numbers", label: "ترتيب الأرقام (1 إلى 16)" },
            { key: "memory", label: "ذاكرة المربعات الخضراء" },
            { key: "ropes", label: "توصيل وتحريك الأحبال" }
          ]
        },
        "armadillo-train": {
          heistName: "سطو قطار أرماديلو",
          simulatedLoot: 2800,
          steps: [
            { key: "data_crack", label: "كسر البيانات وإيقاف المستطيلات على الخط الأحمر" },
            { key: "brute_force", label: "اختراق الأحرف المتحركة والتقاط الحرف الأحمر" },
            { key: "fingerprint", label: "اختراق بصمة المقصورة" },
            { key: "ropes", label: "توصيل وتحريك الأحبال" },
            { key: "vault_ring", label: "قفل عربة الذهب الدائري" },
            { key: "lockpick", label: "فك القفل المتحرك" },
            { key: "numbers", label: "ترتيب أرقام الفرامل" },
            { key: "breach", label: "كسر الباب والهروب" }
          ]
        }
      };

      function clearCurrentGame() {
        if (typeof activeCleanup === "function") {
          activeCleanup();
          activeCleanup = null;
        }
        gameContentEl.innerHTML = "";
      }

      function updateProgressBar() {
        if (!activeRun) {
          fillEl.style.width = "0%";
          return;
        }
        const pct = Math.round(((activeRun.currentStep + 1) / activeRun.totalSteps) * 100);
        fillEl.style.width = `${pct}%`;
      }

      function renderStatus(extraMessage = "") {
        if (!activeRun) {
          statusEl.textContent = extraMessage || "الحالة: انتهت التجربة.";
          nextBtn.disabled = true;
          finishBtn.disabled = true;
          arenaEl.style.display = "none";
          clearCurrentGame();
          updateProgressBar();
          return;
        }
        const stepObj = activeRun.steps[activeRun.currentStep];
        statusEl.innerHTML = `
          <strong>${activeRun.heistName}</strong> — المرحلة ${activeRun.currentStep + 1} من ${activeRun.totalSteps}: <span>${stepObj.label}</span><br/>
          <small>غنائم تقديرية (غير محفوظة): $${activeRun.simulatedLoot}</small>
          ${extraMessage ? `<br/><small>${extraMessage}</small>` : ""}
        `;
        nextBtn.disabled = false;
        finishBtn.disabled = false;
        arenaEl.style.display = "block";
        updateProgressBar();
        launchStepMinigame(stepObj.key);
      }

      function completeCurrentStep(successMsg) {
        if (!activeRun) return;
        if (activeRun.currentStep < activeRun.totalSteps - 1) {
          activeRun.currentStep += 1;
          renderStatus(`تم اجتياز المرحلة بنجاح! ${successMsg || ""}`);
        } else {
          renderStatus(`أنهيت جميع مراحل "${activeRun.heistName}" بنجاح! اضغط "إنهاء التجربة".`);
        }
      }

      function launchStepMinigame(key) {
        clearCurrentGame();
        if (key === "brute_force") renderBruteForceFallingGame();
        else if (key === "data_crack") renderDataCrackBarsGame();
        else if (key === "fingerprint") renderFingerprintGame();
        else if (key === "lockpick") renderLockpickGame();
        else if (key === "vault_ring") renderVaultRingGame();
        else if (key === "numbers") renderNumbersGame();
        else if (key === "memory") renderMemoryGame();
        else if (key === "ropes") renderRopesGame();
        else renderBreachGame();
      }

      function renderBruteForceFallingGame() {
        const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
        let caught = 0;
        const needed = 4;
        let timeLeft = 20;
        const items = [];
        let keyHandler = null;

        gameContentEl.innerHTML = `
          <div class="bf-box">
            <div class="bf-header">
              <span class="bf-title-ar">اختراق النظام — التقاط الحرف الأحمر</span>
              <span>الهدف: <strong id="bf-caught">0</strong> / ${needed} | الوقت: <strong id="bf-time">${timeLeft}s</strong></span>
            </div>
            <div class="mini-sub">تنزل الأحرف بسرعة للأسفل؛ اضغط على <strong>الحرف الأحمر</strong> أو اضغط <strong>Enter</strong> لالتقاطه.</div>
            <div class="bf-stage" id="bf-stage">
              <div class="bf-scan-line"></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-gold" id="bf-enter-btn">التقاط الحرف الأحمر (Enter)</button>
            </div>
            <div class="mini-feedback" id="bf-fb"></div>
          </div>
        `;

        const stage = document.getElementById("bf-stage");
        const caughtEl = document.getElementById("bf-caught");
        const timeEl = document.getElementById("bf-time");
        const fbEl = document.getElementById("bf-fb");
        const enterBtn = document.getElementById("bf-enter-btn");

        function spawnLetter(forceRed = false) {
          if (!stage) return;
          const el = document.createElement("div");
          const isRed = forceRed || items.filter((x) => x.isRed).length === 0;
          const ch = letters[Math.floor(Math.random() * letters.length)];
          const xPct = 8 + Math.random() * 82;
          const speed = isRed ? 2.7 + Math.random() * 1.1 : 3.2 + Math.random() * 1.6;

          el.className = `bf-falling-char ${isRed ? "red-target" : ""}`;
          el.textContent = ch;
          el.style.left = `${xPct}%`;
          el.style.top = `-36px`;

          const obj = { el, y: -36, speed, isRed, hit: false };

          function handleHit(e) {
            if (e) e.stopPropagation();
            if (obj.hit) return;
            if (obj.isRed) {
              obj.hit = true;
              caught += 1;
              if (caughtEl) caughtEl.textContent = String(caught);
              el.remove();
              const idx = items.indexOf(obj);
              if (idx !== -1) items.splice(idx, 1);

              if (caught >= needed) {
                cleanupAll();
                completeCurrentStep("تم التقاط جميع الأحرف الحمراء بنجاح!");
              } else if (fbEl) {
                fbEl.className = "mini-feedback ok-text";
                fbEl.textContent = `ممتاز! تم التقاط حرف أحمر (${caught}/${needed}).`;
              }
            } else if (fbEl) {
              fbEl.className = "mini-feedback err-text";
              fbEl.textContent = "هذا ليس الحرف الأحمر! التقط الحرف الأحمر فقط.";
            }
          }

          el.addEventListener("click", handleHit);
          obj.triggerHit = handleHit;
          stage.appendChild(el);
          items.push(obj);
        }

        function captureCurrentRed() {
          const redObj = items.find((x) => x.isRed && !x.hit);
          if (redObj && redObj.triggerHit) {
            redObj.triggerHit();
          }
        }

        enterBtn.addEventListener("click", captureCurrentRed);

        keyHandler = (e) => {
          if (e.key === "Enter" && document.getElementById("bf-stage")) {
            e.preventDefault();
            captureCurrentRed();
          }
        };
        document.addEventListener("keydown", keyHandler);

        spawnLetter(true);
        const spawnTimer = setInterval(() => {
          spawnLetter(false);
        }, 680);

        const moveTimer = setInterval(() => {
          for (let i = items.length - 1; i >= 0; i--) {
            const it = items[i];
            it.y += it.speed * 2.2;
            it.el.style.top = `${it.y}px`;
            if (it.y > 235) {
              it.el.remove();
              items.splice(i, 1);
            }
          }
          if (!items.some((x) => x.isRed)) {
            spawnLetter(true);
          }
        }, 24);

        const clockTimer = setInterval(() => {
          timeLeft -= 1;
          if (timeEl) timeEl.textContent = `${timeLeft}s`;
          if (timeLeft <= 0) {
            cleanupAll();
            if (fbEl) {
              fbEl.className = "mini-feedback err-text";
              fbEl.textContent = "انتهى الوقت! أعد تشغيل المرحلة للمحاولة مرة أخرى.";
            }
          }
        }, 1000);

        function cleanupAll() {
          clearInterval(spawnTimer);
          clearInterval(moveTimer);
          clearInterval(clockTimer);
          if (keyHandler) document.removeEventListener("keydown", keyHandler);
          items.forEach((x) => x.el.remove());
          items.length = 0;
        }

        activeCleanup = cleanupAll;
      }

      function renderDataCrackBarsGame() {
        const colsCount = 7;
        let activeCol = 0;
        let lockedCount = 0;
        let keyHandler = null;

        gameContentEl.innerHTML = `
          <div class="dc-box">
            <div class="dc-title-ar">كسر البيانات — إيقاف المستطيلات على الخط الأحمر</div>
            <div class="mini-sub">المستطيلات تتحرك للأعلى والأسفل؛ أوقف كل مستطيل عند <strong>الخط الأحمر الثابت</strong> بالضغط عليه أو بـ <strong>Enter</strong>.</div>
            <div class="dc-arena">
              <div class="dc-red-line"></div>
              <div class="dc-bars-row" id="dc-bars-row">
                ${Array.from({ length: colsCount }, (_, idx) => `
                  <div class="dc-bar-col">
                    <div class="dc-mover ${idx === 0 ? "active-col" : ""}" id="dc-mover-${idx}" data-col="${idx}"></div>
                  </div>
                `).join("")}
              </div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-gold" id="dc-stop-btn">تثبيت المستطيل (Enter)</button>
              <span>المثبّت: <strong id="dc-count">0</strong> / ${colsCount}</span>
            </div>
            <div class="mini-feedback" id="dc-fb"></div>
          </div>
        `;

        const fbEl = document.getElementById("dc-fb");
        const countEl = document.getElementById("dc-count");
        const stopBtn = document.getElementById("dc-stop-btn");

        const movers = Array.from({ length: colsCount }, (_, idx) => ({
          idx,
          el: document.getElementById(`dc-mover-${idx}`),
          y: 25 + ((idx * 23) % 120),
          dir: idx % 2 === 0 ? 1 : -1,
          speed: 2.2 + (idx % 3) * 0.65,
          locked: false
        }));

        const moveTimer = setInterval(() => {
          movers.forEach((m) => {
            if (m.locked || !m.el) return;
            m.y += m.dir * m.speed;
            if (m.y >= 152) { m.y = 152; m.dir = -1; }
            else if (m.y <= 8) { m.y = 8; m.dir = 1; }
            m.el.style.top = `${m.y}px`;
          });
        }, 20);

        function tryLockCol(colIndex) {
          const target = movers[colIndex];
          if (!target || target.locked) return;

          const diff = Math.abs(target.y - 81);
          if (diff <= 24) {
            target.locked = true;
            target.y = 81;
            target.el.style.top = "81px";
            target.el.classList.remove("active-col");
            target.el.classList.add("locked-ok");
            lockedCount += 1;
            if (countEl) countEl.textContent = String(lockedCount);

            if (lockedCount >= colsCount) {
              cleanupAll();
              completeCurrentStep("تم تثبيت جميع المستطيلات على الخط الأحمر بنجاح!");
              return;
            }

            const nextFree = movers.find((x) => !x.locked);
            if (nextFree) {
              activeCol = nextFree.idx;
              nextFree.el.classList.add("active-col");
            }
            if (fbEl) {
              fbEl.className = "mini-feedback ok-text";
              fbEl.textContent = `تثبيت دقيق (${lockedCount}/${colsCount})!`;
            }
          } else if (fbEl) {
            fbEl.className = "mini-feedback err-text";
            fbEl.textContent = "بعيد عن الخط الأحمر! انتظر حتى يمر المستطيل فوق الخط الأحمر.";
          }
        }

        movers.forEach((m) => {
          m.el.addEventListener("click", () => tryLockCol(m.idx));
        });

        stopBtn.addEventListener("click", () => tryLockCol(activeCol));

        keyHandler = (e) => {
          if (e.key === "Enter" && document.getElementById("dc-bars-row")) {
            e.preventDefault();
            tryLockCol(activeCol);
          }
        };
        document.addEventListener("keydown", keyHandler);

        function cleanupAll() {
          clearInterval(moveTimer);
          if (keyHandler) document.removeEventListener("keydown", keyHandler);
        }

        activeCleanup = cleanupAll;
      }

      function renderFingerprintGame() {
        const patterns = [
          `<path d="M35 80 C35 35, 125 35, 125 80 C125 125, 45 135, 45 90" fill="none" stroke="#9be7c4" stroke-width="4"/>`,
          `<circle cx="80" cy="85" r="34" fill="none" stroke="#9be7c4" stroke-width="4"/><circle cx="80" cy="85" r="16" fill="none" stroke="#9be7c4" stroke-width="3"/>`,
          `<path d="M30 55 Q80 25 130 55 M30 85 Q80 55 130 85 M30 115 Q80 85 130 115" fill="none" stroke="#9be7c4" stroke-width="4"/>`,
          `<path d="M55 35 L105 135 M105 35 L55 135 M80 25 L80 145" fill="none" stroke="#9be7c4" stroke-width="4"/>`
        ];
        const targetIdx = Math.floor(Math.random() * patterns.length);
        let picked = [];
        let timeLeft = 25;

        gameContentEl.innerHTML = `
          <div class="mini-title">تهكير واستنساخ البصمة</div>
          <div class="mini-sub">اختر الأنماط المطابقة للبصمة المستهدفة لإتمام التطابق.</div>
          <div class="fp-terminal">
            <div class="fp-topbar">
              <span>FINGERPRINT HACKER v1.85</span>
              <span class="fp-clock" id="fp-timer">${timeLeft}s</span>
            </div>
            <div class="fp-workspace">
              <div class="fp-panel-box">
                <div class="fp-panel-label">TARGET PRINT</div>
                <div class="fp-target-view">
                  <svg class="fp-target-svg" viewBox="0 0 160 190">${patterns[targetIdx]}</svg>
                </div>
                <div class="fp-slots-row">
                  <div class="fp-slot" id="fp-slot-0"></div>
                  <div class="fp-slot" id="fp-slot-1"></div>
                </div>
              </div>
              <div class="fp-panel-box">
                <div class="fp-panel-label">PATTERNS</div>
                <div class="fp-components-grid">
                  ${patterns
                    .map(
                      (p, i) => `
                    <button type="button" class="fp-comp-btn" data-fp="${i}">
                      <svg viewBox="0 0 160 190" style="width:100%;height:100%;">${p}</svg>
                    </button>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>
            <div class="fp-actions">
              <button type="button" class="btn btn-gold" id="fp-verify-btn">مطابقة البصمة</button>
            </div>
          </div>
          <div class="mini-feedback" id="fp-fb"></div>
        `;

        const timerEl = document.getElementById("fp-timer");
        const fbEl = document.getElementById("fp-fb");
        const interval = setInterval(() => {
          timeLeft -= 1;
          if (timerEl) timerEl.textContent = `${timeLeft}s`;
          if (timeLeft <= 0) {
            clearInterval(interval);
            if (fbEl) {
              fbEl.className = "mini-feedback err-text";
              fbEl.textContent = "انتهى الوقت! أعد المحاولة.";
            }
          }
        }, 1000);

        gameContentEl.querySelectorAll(".fp-comp-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.fp);
            btn.classList.toggle("picked");
            if (picked.includes(idx)) picked = picked.filter((x) => x !== idx);
            else if (picked.length < 2) picked.push(idx);
            [0, 1].forEach((s) => {
              const slot = document.getElementById(`fp-slot-${s}`);
              if (slot) {
                slot.innerHTML = picked[s] !== undefined ? `<svg viewBox="0 0 160 190">${patterns[picked[s]]}</svg>` : "";
                slot.classList.toggle("filled", picked[s] !== undefined);
              }
            });
          });
        });

        document.getElementById("fp-verify-btn").addEventListener("click", () => {
          if (picked.includes(targetIdx)) {
            clearInterval(interval);
            completeCurrentStep("تمت مطابقة البصمة.");
          } else if (fbEl) {
            fbEl.className = "mini-feedback err-text";
            fbEl.textContent = "البصمة غير مطابقة للهدف، اختر النمط الصحيح.";
          }
        });

        activeCleanup = () => clearInterval(interval);
      }

      function renderLockpickGame() {
        let pos = 0;
        let dir = 1;
        gameContentEl.innerHTML = `
          <div class="mini-title">فك القفل المتحرك</div>
          <div class="mini-sub">أوقف المؤشر الذهبي داخل المنطقة الخضراء.</div>
          <div class="lockpick-track">
            <div class="lock-zone"></div>
            <div class="lock-pin" id="lp-pin"></div>
          </div>
          <button type="button" class="btn btn-gold" id="lp-stop-btn">تثبيت القفل</button>
          <div class="mini-feedback" id="lp-fb"></div>
        `;
        const pin = document.getElementById("lp-pin");
        const fb = document.getElementById("lp-fb");
        const timer = setInterval(() => {
          pos += dir * 2.5;
          if (pos >= 94) { pos = 94; dir = -1; }
          else if (pos <= 0) { pos = 0; dir = 1; }
          if (pin) pin.style.left = `${pos}%`;
        }, 20);

        document.getElementById("lp-stop-btn").addEventListener("click", () => {
          if (pos >= 39 && pos <= 54) {
            clearInterval(timer);
            completeCurrentStep("تم فتح القفل المتحرك.");
          } else if (fb) {
            fb.className = "mini-feedback err-text";
            fb.textContent = "خارج المنطقة الخضراء! حاول مرة أخرى.";
          }
        });

        activeCleanup = () => clearInterval(timer);
      }

      function renderVaultRingGame() {
        let angle = 0;
        let progress = 0;
        gameContentEl.innerHTML = `
          <div class="mini-title">قفل الخزنة الدائري الصعب</div>
          <div class="mini-sub">أدر المؤشر نحو الزاوية المستهدفة (180°) واضغط تثبيت لإكمال المعايرة.</div>
          <div class="vault-lock-panel">
            <div class="vault-lock-header">
              <span>الزاوية الحالية: <strong id="vr-angle">0°</strong></span>
              <span>التقدم: <strong id="vr-prog">0%</strong></span>
            </div>
            <div class="vault-lock-stage">
              <div class="vault-cylinder-core"></div>
              <div class="vault-pick-line" id="vr-line" style="transform:rotate(0deg);">
                <div class="vault-pick-tip"></div>
              </div>
              <div class="vault-center-cap"></div>
            </div>
            <div class="vault-meter-bar"><div class="vault-meter-fill" id="vr-bar"></div></div>
            <div class="vault-alert-box" id="vr-alert">اضغط "معايرة وتثبيت" عندما يقترب المؤشر من 180°</div>
            <div class="vault-lock-footer">
              <button type="button" class="btn btn-gold" id="vr-btn">معايرة وتثبيت</button>
            </div>
          </div>
        `;
        const angEl = document.getElementById("vr-angle");
        const progEl = document.getElementById("vr-prog");
        const lineEl = document.getElementById("vr-line");
        const barEl = document.getElementById("vr-bar");
        const alertEl = document.getElementById("vr-alert");

        const timer = setInterval(() => {
          angle = (angle + 4) % 360;
          if (lineEl) lineEl.style.transform = `rotate(${angle}deg)`;
          if (angEl) angEl.textContent = `${angle}°`;
        }, 30);

        document.getElementById("vr-btn").addEventListener("click", () => {
          const diff = Math.abs(angle - 180);
          if (diff <= 28) {
            progress = Math.min(100, progress + 35);
            if (progEl) progEl.textContent = `${progress}%`;
            if (barEl) barEl.style.width = `${progress}%`;
            if (alertEl) alertEl.textContent = `معايرة دقيقة (${progress}%)`;
            if (progress >= 100) {
              clearInterval(timer);
              completeCurrentStep("تم فتح القفل الدائري.");
            }
          } else if (alertEl) {
            alertEl.textContent = `الزاوية ${angle}° بعيدة عن 180° — أعد المحاولة!`;
          }
        });

        activeCleanup = () => clearInterval(timer);
      }

      function renderNumbersGame() {
        let nextNum = 1;
        let timeLeft = 12;
        const nums = Array.from({ length: 16 }, (_, i) => i + 1).sort(() => Math.random() - 0.5);

        gameContentEl.innerHTML = `
          <div class="mini-title">ترتيب الأرقام (1 إلى 16)</div>
          <div class="mini-sub">اضغط على الأرقام بالترتيب التصاعدي قبل انتهاء 12 ثانية.</div>
          <div class="num-game-wrap">
            <div class="num-hud">
              <span>الرقم التالي: <strong id="num-next">1</strong></span>
              <span>الوقت: <strong id="num-time">12s</strong></span>
            </div>
            <div class="num-timer-bar"><div class="num-timer-fill" id="num-bar"></div></div>
            <div class="num-grid">
              ${nums.map((n) => `<button type="button" class="num-tile" data-n="${n}">${n}</button>`).join("")}
            </div>
            <div class="mini-feedback" id="num-fb"></div>
          </div>
        `;

        const nextEl = document.getElementById("num-next");
        const timeEl = document.getElementById("num-time");
        const barEl = document.getElementById("num-bar");
        const fbEl = document.getElementById("num-fb");

        const timer = setInterval(() => {
          timeLeft -= 0.2;
          if (timeEl) timeEl.textContent = `${Math.max(0, timeLeft).toFixed(1)}s`;
          if (barEl) barEl.style.width = `${Math.max(0, (timeLeft / 12) * 100)}%`;
          if (timeLeft <= 0) {
            clearInterval(timer);
            if (fbEl) {
              fbEl.className = "mini-feedback err-text";
              fbEl.textContent = "انتهى الوقت! أعد المحاولة.";
            }
          }
        }, 200);

        gameContentEl.querySelectorAll(".num-tile").forEach((tile) => {
          tile.addEventListener("click", () => {
            const val = Number(tile.dataset.n);
            if (val === nextNum) {
              tile.classList.add("done");
              nextNum += 1;
              if (nextEl) nextEl.textContent = String(nextNum);
              if (nextNum > 16) {
                clearInterval(timer);
                completeCurrentStep("تم ترتيب جميع الأرقام.");
              }
            }
          });
        });

        activeCleanup = () => clearInterval(timer);
      }

      function renderMemoryGame() {
        const size = 4;
        const greenSet = new Set([0, 5, 10, 15]);
        const foundSet = new Set();

        gameContentEl.innerHTML = `
          <div class="mini-title">ذاكرة المربعات الخضراء</div>
          <div class="mini-sub">احفظ مواقع المربعات الخضراء ثم اضغط عليها جميعاً.</div>
          <div class="mem-grid" style="grid-template-columns:repeat(${size},1fr);">
            ${Array.from({ length: 16 }, (_, i) => `<div class="mem-cell ${greenSet.has(i) ? "green-reveal" : ""}" data-m="${i}"></div>`).join("")}
          </div>
          <div class="mini-feedback" id="mem-fb">يتم عرض المربعات الخضراء...</div>
        `;

        const fbEl = document.getElementById("mem-fb");
        const cells = gameContentEl.querySelectorAll(".mem-cell");

        const hideTimeout = setTimeout(() => {
          cells.forEach((c) => c.classList.remove("green-reveal"));
          if (fbEl) fbEl.textContent = "الآن اختر المربعات الخضراء الـ 4!";
        }, 1800);

        cells.forEach((cell) => {
          cell.addEventListener("click", () => {
            const idx = Number(cell.dataset.m);
            if (greenSet.has(idx)) {
              cell.classList.add("green-found");
              foundSet.add(idx);
              if (foundSet.size === greenSet.size) {
                clearTimeout(hideTimeout);
                completeCurrentStep("تم اجتياز اختبار الذاكرة.");
              }
            } else {
              cell.classList.add("red-wrong");
              setTimeout(() => cell.classList.remove("red-wrong"), 400);
            }
          });
        });

        activeCleanup = () => clearTimeout(hideTimeout);
      }

      function renderRopesGame() {
        let links = 0;
        gameContentEl.innerHTML = `
          <div class="mini-title">توصيل وتحريك الأحبال</div>
          <div class="mini-sub">اضغط على نقاط التوصيل لإتمام الربط (2 توصيلات مطلوبة).</div>
          <div class="rope-canvas-wrap">
            <div class="rope-node" style="left:25%;top:35%;" data-r="1"></div>
            <div class="rope-node" style="left:75%;top:35%;" data-r="2"></div>
            <div class="rope-node" style="left:25%;top:70%;" data-r="3"></div>
            <div class="rope-node" style="left:75%;top:70%;" data-r="4"></div>
          </div>
          <div class="mini-feedback" id="rope-fb">التوصيلات المكتملة: 0 / 2</div>
        `;
        const fbEl = document.getElementById("rope-fb");
        gameContentEl.querySelectorAll(".rope-node").forEach((node) => {
          node.addEventListener("click", () => {
            if (node.classList.contains("selected")) return;
            node.classList.add("selected");
            links += 1;
            if (fbEl) fbEl.textContent = `التوصيلات المكتملة: ${Math.min(2, Math.floor(links / 2) + (links % 2))} / 2`;
            if (links >= 4) {
              completeCurrentStep("تم توصيل الأحبال بنجاح.");
            }
          });
        });
      }

      function renderBreachGame() {
        let pct = 0;
        gameContentEl.innerHTML = `
          <div class="mini-title">كسر الباب والهروب</div>
          <div class="mini-sub">اضغط متكرراً لكسر الباب وإتمام العملية.</div>
          <div class="breach-bar-wrap"><div class="breach-bar-fill" id="br-fill"></div></div>
          <button type="button" class="btn btn-gold" id="br-btn">كسر القفل</button>
        `;
        const fill = document.getElementById("br-fill");
        document.getElementById("br-btn").addEventListener("click", () => {
          pct = Math.min(100, pct + 25);
          if (fill) fill.style.width = `${pct}%`;
          if (pct >= 100) completeCurrentStep("تم كسر الباب بنجاح!");
        });
      }

      startBtn.addEventListener("click", async () => {
        const heistId = selectEl.value;
        const plan = HEIST_PLANS[heistId] || HEIST_PLANS["valentine-bank"];
        activeRun = {
          heistId,
          heistName: plan.heistName,
          currentStep: 0,
          totalSteps: plan.steps.length,
          steps: plan.steps,
          simulatedLoot: plan.simulatedLoot
        };
        renderStatus(`تم بدء "${plan.heistName}" في وضع التجربة بدون أدوات.`);

        try {
          await fetch(`/api/heists/${heistId}/trial/start`, {
            method: "POST",
            headers: { "Content-Type": "application/json" }
          });
        } catch (_) {}
      });

      nextBtn.addEventListener("click", async () => {
        if (!activeRun) return;
        if (activeRun.currentStep < activeRun.totalSteps - 1) {
          activeRun.currentStep += 1;
          renderStatus();
        } else {
          renderStatus("وصلت إلى المرحلة الأخيرة في التجربة.");
        }
        try {
          await fetch("/api/heists/trial/next-step", {
            method: "POST",
            headers: { "Content-Type": "application/json" }
          });
        } catch (_) {}
      });

      finishBtn.addEventListener("click", async () => {
        const finishedName = activeRun ? activeRun.heistName : "العملية";
        activeRun = null;
        renderStatus(`انتهت تجربة "${finishedName}" بنجاح! لم يتم خصم أدوات أو حفظ مكافآت حقيقية.`);
        try {
          await fetch("/api/heists/trial/finish", {
            method: "POST",
            headers: { "Content-Type": "application/json" }
          });
        } catch (_) {}
      });
    })();
  </script>
</body>
</html>
