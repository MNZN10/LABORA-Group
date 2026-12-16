/* =========================================================
   1. STATE APLIKASI DAN PENYIMPANAN LOKAL
   ========================================================= */
const MATERIALS = window.LABORA_MATERIALS;
const STORAGE_KEY = "labora-web-state";
const HOME_QUOTES = [
  "Belajarlah dengan giat, karena masa depanmu nggak bisa dibayar pakai *paylater*.",
  "Niatnya mau nyicil belajar dari jauh hari, eh ujung-ujungnya pakai sistem kebut semalam juga.",
  "Otak udah penuh sama rumus, tapi pas ujian yang keluar malah kenangan masa lalu.",
  "Tetap semangat belajar, ingat cicilan dan keinginan *checkout* keranjang masih banyak.",
  "Katanya kalau rajin belajar nanti sukses, ini udah belajar 15 menit kok belum kaya ya?",
  "Jangan menyerah, ingat: orang lain aja bisa, masa kamu nggak? Ya udah, kalau nggak bisa berarti kita sama.",
  "Motivasi terbesarku hari ini adalah takut dimarahin orang tua dan takut ngulang semester depan.",
  "Belajar itu kayak lagi nungguin *chat* dari gebetan: harus sabar, walaupun sering nggak ngerti maksudnya apa.",
  "Ingat, kesuksesan berawal dari mimpi. Jadi, ayo kita tidur dulu biar mimpinya makin panjang!",
  "Fokus belajar dulu, urusan jodoh biar Tuhan yang atur soalnya kalau ngatur jadwal belajar aja masih berantakan.",
  "Mimpi setinggi langit, tapi bangun kesiangan",
  "Belajar pelan-pelan aja, yang penting nggak berhenti kecuali kalau pas udah jam makan siang.",
  "Otaku sebenarnya pintar, cuma sering buffering kalau ketemu angka yang ada hurufnya.",
  "Niatnya buka buku buat belajar, eh malah ketiduran sambil megang pulpen biar kelihatan rajin.",
  "Semangat belajar! Ingat, skincare dan tiket konser nggak bisa dibeli pakai doa doang.",
  "Kadang rasa malas itu bukan musuh, tapi sinyal kalau tubuh butuh rebahan sebentar tapi jangan kebablasan sampai besok.",
  "Belajar itu memang berat, makanya jangan dipikul sendirian; ajak teman biar bisa bingung bareng-bareng.",
  "Percayalah, orang-orang sukses di luar sana dulunya juga pernah ngantuk pas baca materi pelajaran.",
  "Hari ini belajar dulu biar pusingnya dicicil, daripada numpuk pas H-1 ujian.",
  "Jangan takut salah pas lagi belajar, yang bahaya itu kalau salah jurusan tapi udah semester akhir.",
  "Tetap gas belajar walaupun sinyal otak lagi edge, siapa tahu tiba-tiba nyambung pas ngerjain soal."
];
const EXPERIMENT_FEEDBACK = {
  good: [
    "Keren banget!",
    "Bangga sama kamu!",
    "Akhirnya tembus juga!",
    "Gokil, selamat ya!",
    "Mantap jiwa!",
    "Menyala abangku!",
    "Usaha gak khianatin hasil!",
    "Salut sama kerja kerasmu!",
    "Pecah telur akhirnya!",
    "Juara banget sih!"
  ],
  fair: [
    "Usahanya udah keren banget!",
    "Gak apa-apa, coba lagi!",
    "Tetap semangat, udah maksimal!",
    "Prosesnya tetap patut diapresiasi.",
    "Gagal itu biasa, lanjut!",
    "Bangga sama perjuanganmu!",
    "Belum rezeki, gas lagi!",
    "Yang penting udah berani coba.",
    "Istirahat dulu, nanti gas lagi.",
    "Tetap keren kok usahanya!"
  ],
  poor: [
    "Hargai usahanya, perbaiki hasilnya.",
    "Namanya juga belajar, santai!",
    "Gapapa jelek, yang penting nyoba.",
    "Mulai dari sini dulu aja.",
    "Evaluasi bareng, terus gas lagi!",
    "Tetap apresiasi niat baikmu.",
    "Masih banyak waktu buat perbaiki.",
    "Jangan nyerah, baru permulaan!",
    "Oke buat percobaan pertama.",
    "Prosesnya tetap aku hargai."
  ]
};
const AVATARS = [
  { file: "01_kodok_kacamata.webp", label: "Kodok berkacamata" },
  { file: "02_kucing_kupluk.webp", label: "Kucing berkupluk" },
  { file: "03_axolotl_headphone.webp", label: "Axolotl ber-headphone" },
  { file: "04_kapibara_jeruk.webp", label: "Kapibara dan jeruk" },
  { file: "05_monster_biru.webp", label: "Monster biru" },
  { file: "06_hantu_lucu.webp", label: "Hantu lucu" },
  { file: "07_naga_hijau.webp", label: "Naga hijau" },
  { file: "08_jamur_merah.webp", label: "Jamur merah" },
  { file: "09_robot_retro.webp", label: "Robot retro" },
  { file: "10_gadis_cepol.webp", label: "Gadis bercepol" },
  { file: "11_beruang_syal.webp", label: "Beruang bersyal" },
  { file: "12_anak_laki_beanie.webp", label: "Anak laki-laki berbeanie" },
  { file: "13_panda_merah.webp", label: "Panda merah" },
  { file: "14_gadis_rambut_pink.webp", label: "Gadis berambut pink" },
  { file: "15_alien_ungu.webp", label: "Alien ungu" },
  { file: "16_anjing_hoodie.webp", label: "Anjing ber-hoodie" }
];
const DEFAULT_AVATAR = AVATARS[0].file;
const FLUID_PRESETS = [
  { value: "glycerin", label: "Gliserin", densityKgM3: 1260 },
  { value: "engine-oil", label: "Oli Mesin", densityKgM3: 870 },
  { value: "cooking-oil", label: "Minyak Goreng", densityKgM3: 920 },
  { value: "syrup", label: "Sirup", densityKgM3: 1300 },
  { value: "manual", label: "Isi Manual", densityKgM3: null }
];
const BALL_PRESETS = [
  { value: "steel", label: "Baja", densityKgM3: 7850 },
  { value: "glass", label: "Kaca", densityKgM3: 2500 },
  { value: "aluminium", label: "Aluminium", densityKgM3: 2700 },
  { value: "manual", label: "Isi Manual", densityKgM3: null }
];
const ELECTRON_MASS_KG = 9.11e-31;
const ELECTRON_CHARGE_C = 1.6e-19;
const PLANCK_CONSTANT_J_S = 6.63e-34;
const INNER_LATTICE_REFERENCE_NM = 0.213;
const OUTER_LATTICE_REFERENCE_NM = 0.123;
const PENDULUM_DEFAULT_GRAVITY_M_PER_S2 = 9.8;
const main = document.querySelector("#app-main");
const nav = document.querySelector("#bottom-nav");
let scrollRevealObserver = null;
let scrollResetPending = false;
let viscosityCharts = [];
let elasticityCharts = [];
let diffractionCharts = [];
let pendulumCharts = [];
let pendingViscositySubmission = null;

function randomHomeQuote() {
  return HOME_QUOTES[Math.floor(Math.random() * HOME_QUOTES.length)];
}

function isSavedViscosityRecord(record) {
  if (!record || typeof record !== "object") return false;
  const numericValues = [
    record.fluidDensityKgM3,
    record.temperatureC,
    record.ballDensityKgM3,
    record.ballDiameterMm,
    record.tubeDiameterCm,
    record.distanceCm,
    record.fallTimeS,
    record.gravityMPerS2,
    record.radiusM,
    record.radiusSquaredM2,
    record.terminalVelocityMPerS,
    record.viscosityPaS
  ];
  return record.materialId === 1
    && typeof record.fluidLabel === "string"
    && typeof record.ballLabel === "string"
    && typeof record.wallCorrection === "boolean"
    && numericValues.every((value) => typeof value === "number" && Number.isFinite(value))
    && (record.correctedViscosityPaS === null
      || (typeof record.correctedViscosityPaS === "number" && Number.isFinite(record.correctedViscosityPaS)));
}

function isSavedElasticityRecord(record) {
  if (!record || typeof record !== "object") return false;
  const numericValues = [
    record.spanLengthM,
    record.widthM,
    record.thicknessM,
    record.mirrorDistanceM,
    record.leverArmM,
    record.gravityMPerS2,
    record.massKg,
    record.initialScaleM,
    record.finalScaleM,
    record.weightN,
    record.scaleShiftM,
    record.deflectionM,
    record.elasticModulusPa
  ];
  return record.materialId === 2
    && (record.loadPhase === undefined || record.loadPhase === "loading" || record.loadPhase === "unloading")
    && numericValues.every((value) => typeof value === "number" && Number.isFinite(value));
}

function isSavedDiffractionRecord(record) {
  if (!record || typeof record !== "object") return false;
  const numericValues = [
    record.tubeLengthMm,
    record.acceleratingVoltageKV,
    record.acceleratingVoltageV,
    record.innerDiameterMm,
    record.outerDiameterMm,
    record.deBroglieWavelengthNm,
    record.thetaInnerDeg,
    record.thetaOuterDeg,
    record.latticeSpacingInnerNm,
    record.latticeSpacingOuterNm,
    record.inverseSqrtVoltageVMinusHalf
  ];
  return record.materialId === 4
    && numericValues.every((value) => typeof value === "number" && Number.isFinite(value))
    && record.tubeLengthMm > 0
    && record.acceleratingVoltageKV > 0
    && record.innerDiameterMm > 0
    && record.outerDiameterMm > record.innerDiameterMm
    && record.deBroglieWavelengthNm > 0
    && record.thetaInnerDeg > 0
    && record.thetaOuterDeg > 0
    && record.latticeSpacingInnerNm > 0
    && record.latticeSpacingOuterNm > 0;
}

function isSavedPendulumRecord(record) {
  if (!record || typeof record !== "object") return false;
  const numericValues = [
    record.oscillationCount,
    record.referenceGravityMPerS2,
    record.lengthM,
    record.averageTimeS,
    record.periodS,
    record.periodSquaredS2,
    record.experimentalGravityMPerS2
  ];
  return record.materialId === 3
    && ["length", "mass", "angle"].includes(record.variationMode)
    && numericValues.every((value) => typeof value === "number" && Number.isFinite(value))
    && Number.isInteger(record.oscillationCount)
    && record.oscillationCount > 0
    && record.referenceGravityMPerS2 > 0
    && record.lengthM > 0
    && (record.variationMode === "length"
      || (record.massKg !== null && record.initialAngleDeg !== null))
    && (record.massKg === null || (Number.isFinite(record.massKg) && record.massKg > 0))
    && (record.initialAngleDeg === null
      || (Number.isFinite(record.initialAngleDeg) && record.initialAngleDeg > 0 && record.initialAngleDeg <= 90))
    && Array.isArray(record.timesS)
    && record.timesS.length > 0
    && record.timesS.length <= 3
    && record.timesS.every((value) => Number.isFinite(value) && value > 0)
    && record.averageTimeS > 0
    && record.periodS > 0
    && record.periodSquaredS2 > 0
    && record.experimentalGravityMPerS2 > 0;
}

function readSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const savedProgress = saved.progressVersion === 1 && Array.isArray(saved.completed)
      ? saved.completed.filter((id) => Number.isInteger(id) && id >= 1 && id <= MATERIALS.length)
      : [];
    return {
      name: typeof saved.name === "string" ? saved.name : "",
      avatar: AVATARS.some((avatar) => avatar.file === saved.avatar) ? saved.avatar : DEFAULT_AVATAR,
      theme: saved.theme === "dark" ? "dark" : "light",
      progressVersion: saved.progressVersion === 1 ? 1 : 0,
      completed: savedProgress,
      experimentSessionsCompleted: Number.isSafeInteger(saved.experimentSessionsCompleted)
        && saved.experimentSessionsCompleted >= 0
        ? saved.experimentSessionsCompleted
        : 0,
      viscositySessionHasNewData: saved.viscositySessionHasNewData === true,
      elasticitySessionHasNewData: saved.elasticitySessionHasNewData === true,
      diffractionSessionHasNewData: saved.diffractionSessionHasNewData === true,
      pendulumSessionHasNewData: saved.pendulumSessionHasNewData === true,
      viscosityRecords: Array.isArray(saved.viscosityRecords)
        ? saved.viscosityRecords.filter(isSavedViscosityRecord)
        : [],
      elasticityRecords: Array.isArray(saved.elasticityRecords)
        ? saved.elasticityRecords.filter(isSavedElasticityRecord)
        : [],
      diffractionRecords: Array.isArray(saved.diffractionRecords)
        ? saved.diffractionRecords.filter(isSavedDiffractionRecord)
        : [],
      pendulumRecords: Array.isArray(saved.pendulumRecords)
        ? saved.pendulumRecords.filter(isSavedPendulumRecord)
        : [],
      pendulumVariationMode: ["length", "mass", "angle"].includes(saved.pendulumVariationMode)
        ? saved.pendulumVariationMode
        : "length",
      pendulumOscillationCount: Number.isInteger(saved.pendulumOscillationCount)
        && saved.pendulumOscillationCount > 0
        ? saved.pendulumOscillationCount
        : 10,
      pendulumGravityReferenceMPerS2: typeof saved.pendulumGravityReferenceMPerS2 === "number"
        && Number.isFinite(saved.pendulumGravityReferenceMPerS2)
        && saved.pendulumGravityReferenceMPerS2 > 0
        ? saved.pendulumGravityReferenceMPerS2
        : PENDULUM_DEFAULT_GRAVITY_M_PER_S2,
      diffractionTubeLengthMm: typeof saved.diffractionTubeLengthMm === "number"
        && Number.isFinite(saved.diffractionTubeLengthMm)
        && saved.diffractionTubeLengthMm > 0
        ? saved.diffractionTubeLengthMm
        : null,
      viscosityTheoryPaS: typeof saved.viscosityTheoryPaS === "number"
        && Number.isFinite(saved.viscosityTheoryPaS)
        && saved.viscosityTheoryPaS > 0
        && !measurementDecimalPlacesError(String(saved.viscosityTheoryPaS))
        ? saved.viscosityTheoryPaS
        : null,
      elasticityTheoryPa: typeof saved.elasticityTheoryPa === "number"
        && Number.isFinite(saved.elasticityTheoryPa)
        && saved.elasticityTheoryPa > 0
        ? saved.elasticityTheoryPa
        : null
    };
  } catch (error) {
    console.warn("Data Labora tersimpan tidak dapat dibaca.", error);
    return {
      name: "",
      avatar: DEFAULT_AVATAR,
      theme: "light",
      completed: [],
      experimentSessionsCompleted: 0,
      viscositySessionHasNewData: false,
      elasticitySessionHasNewData: false,
      diffractionSessionHasNewData: false,
      pendulumSessionHasNewData: false,
      viscosityRecords: [],
      elasticityRecords: [],
      diffractionRecords: [],
      pendulumRecords: [],
      pendulumVariationMode: "length",
      pendulumOscillationCount: 10,
      pendulumGravityReferenceMPerS2: PENDULUM_DEFAULT_GRAVITY_M_PER_S2,
      diffractionTubeLengthMm: null,
      viscosityTheoryPaS: null,
      elasticityTheoryPa: null
    };
  }
}

const savedState = readSavedState();
const state = {
  name: savedState.name,
  avatar: savedState.avatar,
  theme: savedState.theme,
  completed: new Set(savedState.completed),
  experimentSessionsCompleted: savedState.experimentSessionsCompleted,
  viscositySessionHasNewData: savedState.viscositySessionHasNewData,
  elasticitySessionHasNewData: savedState.elasticitySessionHasNewData,
  diffractionSessionHasNewData: savedState.diffractionSessionHasNewData,
  pendulumSessionHasNewData: savedState.pendulumSessionHasNewData,
  viscosityRecords: savedState.viscosityRecords,
  elasticityRecords: savedState.elasticityRecords,
  diffractionRecords: savedState.diffractionRecords,
  pendulumRecords: savedState.pendulumRecords,
  pendulumVariationMode: savedState.pendulumVariationMode,
  pendulumOscillationCount: savedState.pendulumOscillationCount,
  pendulumGravityReferenceMPerS2: savedState.pendulumGravityReferenceMPerS2,
  diffractionTubeLengthMm: savedState.diffractionTubeLengthMm,
  viscosityTheoryPaS: savedState.viscosityTheoryPaS,
  elasticityTheoryPa: savedState.elasticityTheoryPa,
  screen: savedState.name ? "home" : "welcome",
  activeTab: "home",
  homeQuote: randomHomeQuote(),
  selectedMaterial: null,
  search: "",
  experimentFeedback: "",
  elasticityExperimentFeedback: "",
  diffractionExperimentFeedback: "",
  pendulumExperimentFeedback: "",
  pdfStatus: "idle",
  pdfError: ""
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      name: state.name,
      avatar: state.avatar,
      theme: state.theme,
      progressVersion: 1,
      completed: [...state.completed],
      experimentSessionsCompleted: state.experimentSessionsCompleted,
      viscositySessionHasNewData: state.viscositySessionHasNewData,
      elasticitySessionHasNewData: state.elasticitySessionHasNewData,
      diffractionSessionHasNewData: state.diffractionSessionHasNewData,
      pendulumSessionHasNewData: state.pendulumSessionHasNewData,
      viscosityRecords: state.viscosityRecords,
      elasticityRecords: state.elasticityRecords,
      diffractionRecords: state.diffractionRecords,
      pendulumRecords: state.pendulumRecords,
      pendulumVariationMode: state.pendulumVariationMode,
      pendulumOscillationCount: state.pendulumOscillationCount,
      pendulumGravityReferenceMPerS2: state.pendulumGravityReferenceMPerS2,
      diffractionTubeLengthMm: state.diffractionTubeLengthMm,
      viscosityTheoryPaS: state.viscosityTheoryPaS,
      elasticityTheoryPa: state.elasticityTheoryPa
    }));
  } catch (error) {
    console.warn("Perubahan Labora tidak dapat disimpan di browser.", error);
  }
}

if (savedState.progressVersion !== 1) saveState();

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  document.querySelector('meta[name="theme-color"]')
    .setAttribute("content", state.theme === "dark" ? "#171d29" : "#F7EEDB");
}

function updateThemeButtons() {
  const icon = state.theme === "dark" ? "☀️" : "🌙";
  const label = state.theme === "dark" ? "Mode cerah" : "Mode gelap";
  const accessibleLabel = `Beralih ke ${label.toLocaleLowerCase("id")}`;
  document.querySelectorAll(".theme-button").forEach((button) => {
    button.setAttribute("aria-label", accessibleLabel);
    button.title = accessibleLabel;
    button.children[0].textContent = icon;
    button.children[1].textContent = label;
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function completedCount() {
  return state.completed.size;
}

function points() {
  return completedCount() * 100;
}

function materialPdfUrl(item) {
  return `materi/${encodeURIComponent(item.title.toLocaleLowerCase("id"))}.pdf`;
}

/* =========================================================
   2. KOMPONEN HTML KECIL
   Ubah fungsi-fungsi ini untuk menyesuaikan komponen bersama.
   ========================================================= */
function themeButton() {
  const icon = state.theme === "dark" ? "☀️" : "🌙";
  const label = state.theme === "dark" ? "Mode cerah" : "Mode gelap";
  return `<button class="theme-button" type="button" data-action="theme" aria-label="Beralih ke ${label.toLocaleLowerCase("id")}" title="Beralih ke ${label.toLocaleLowerCase("id")}"><span aria-hidden="true">${icon}</span><span>${label}</span></button>`;
}

function materialIcon(item) {
  const icon = item.logo
    ? `<img class="material-logo" src="${escapeHtml(item.logo)}" alt="" loading="lazy" decoding="async">`
    : escapeHtml(item.icon);
  return `<span class="material-icon${item.logo ? " has-logo" : ""}" aria-hidden="true">${icon}</span>`;
}

function pageHeader(title, description, eyebrow = "LABORA") {
  return `
    <header class="hero-header library-header">
      <div class="header-actions">${themeButton()}</div>
      <p class="eyebrow">${eyebrow}</p>
      <h1>${title}</h1>
      <p class="header-copy">${description}</p>
    </header>`;
}

function moduleRow(item, showStatus = false) {
  const done = state.completed.has(item.id);
  return `
    <button class="material-row" type="button" data-action="open-material" data-id="${item.id}">
      ${materialIcon(item)}
      <span class="material-title">
        ${escapeHtml(item.title)}
        <span class="material-subtitle">${escapeHtml(item.subtitle)}</span>
      </span>
      ${showStatus && done ? '<span class="completed-mark" aria-label="Selesai">✓</span>' : '<span class="row-arrow" aria-hidden="true">›</span>'}
    </button>`;
}

/* =========================================================
   3. HALAMAN AWAL DAN BERANDA
   ========================================================= */
function renderWelcome() {
  return `
    <section class="screen welcome-screen">
      <header class="welcome-header">
        <div class="header-actions">${themeButton()}</div>
        <div class="brand-mark" aria-hidden="true">📚</div>
        <p class="eyebrow" style="margin-top:20px">RUANG BELAJAR DIGITAL</p>
        <h1>Selamat datang!</h1>
        <p class="header-copy">Masukkan nama Anda sebelum mulai menjelajahi 16 modul pembelajaran.</p>
      </header>
      <div class="welcome-header-spacer" aria-hidden="true"></div>
      <div class="welcome-form-wrap">
        <form class="card welcome-card" data-form="welcome">
          <label class="field-label" for="learner-name">Siapa nama Anda?</label>
          <input class="text-input" id="learner-name" name="name" maxlength="40" autocomplete="given-name" placeholder="Ketik nama panggilan..." />
          <div class="avatar-picker">
            <p class="field-label avatar-picker-label" id="avatar-picker-label">Pilih avatar</p>
            <div class="avatar-grid" role="group" aria-labelledby="avatar-picker-label">
              ${AVATARS.map((avatar) => `
                <button class="avatar-option ${state.avatar === avatar.file ? "is-selected" : ""}"
                  type="button" data-action="select-avatar" data-avatar="${avatar.file}"
                  aria-label="Pilih avatar ${avatar.label}" aria-pressed="${state.avatar === avatar.file}">
                  <img src="avatar/${avatar.file}" alt="" loading="lazy" />
                </button>`).join("")}
            </div>
          </div>
          <button class="primary-button" type="submit">Mulai Belajar <span aria-hidden="true">→</span></button>
          <button class="text-button" type="button" data-action="skip-name">Lewati (Masuk sebagai Pelajar)</button>
        </form>
      </div>
    </section>`;
}

function renderHome() {
  const count = completedCount();
  const percent = Math.round(count / MATERIALS.length * 100);
  return `
    <section class="screen">
      <header class="home-hero">
        <div class="home-hero-top">
          <span class="home-brand"><span aria-hidden="true">📚</span>Labora.exp</span>
          ${themeButton()}
        </div>
        <p class="eyebrow">MEDIA PEMBELAJARAN</p>
        <h1>LABORA</h1>
        <p class="home-hero-copy">${escapeHtml(state.homeQuote).replace(/\*([^*]+)\*/g, "<em>$1</em>")}</p>
      </header>
      <div class="home-hero-spacer" aria-hidden="true"></div>
      <div class="page-frame home-content-frame">
        <div class="dashboard-head">
          <div class="dashboard-toolbar">
            <button class="card profile-card" type="button" data-action="edit-name" aria-label="Ubah nama pengguna">
              <span>
                <span class="profile-name">${escapeHtml(state.name || "Pelajar")}</span>
                <span class="profile-role">STUDENT · UBAH PROFIL</span>
              </span>
              <span class="avatar" aria-hidden="true"><img src="avatar/${state.avatar}" alt="" /></span>
            </button>
          </div>
          <div class="stats-grid">
            <div class="card progress-card">
              <div class="progress-ring" style="--progress:${percent}%"><strong>${percent}%</strong></div>
              <span class="progress-label">PROGRESS</span>
            </div>
            <div class="card stat-card"><span>TOTAL POIN</span><strong>${points().toLocaleString("id-ID")} Pts</strong></div>
            <div class="card stat-card"><span>MATERI SELESAI</span><strong>${count}/${MATERIALS.length} Selesai</strong></div>
          </div>
        </div>
        <div class="content-pad" style="padding-top:0">
          <div class="section-heading">
            <h2>Modul belajar</h2>
            <small>3 modul utama</small>
          </div>
          <div class="module-list">${MATERIALS.slice(0, 3).map((item) => moduleRow(item, true)).join("")}</div>
          <button class="primary-button" style="margin-top:16px" type="button" data-action="show-materials">
            Jelajahi 16 materi <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>`;
}

/* =========================================================
   4. HALAMAN KUIS DAN PERINGKAT
   ========================================================= */
function renderQuiz() {
  return `
    <section class="screen content-pad page-frame">
      <div class="page-toolbar">
        <div>
          <p class="eyebrow">LATIHAN MANDIRI</p>
          <h1 class="page-title">Kuis &amp; Evaluasi</h1>
        </div>
        ${themeButton()}
      </div>
      <p class="page-description">Pilih modul untuk mengulang materi sebelum evaluasi.</p>
      ${MATERIALS.slice(0, 3).map((item) => `
        <button class="card quiz-card" type="button" data-action="open-material" data-id="${item.id}">
          ${materialIcon(item)}
          <span class="quiz-card-copy">
            <strong>Modul ${item.id}: ${escapeHtml(item.title)}</strong>
            <p>${escapeHtml(item.subtitle)}</p>
          </span>
          <span class="row-arrow" aria-hidden="true">▶</span>
        </button>`).join("")}
      <p class="muted" style="font-size:12px;line-height:1.6;margin-top:16px">
        Evaluasi akan tersedia setelah materi dan soal kuis ditambahkan.
      </p>
    </section>`;
}

function renderRanking() {
  const count = completedCount();
  const achievements = [
    { title: "Eksperimen Pertama", description: "Selesaikan satu sesi eksperimen dengan data baru.", earned: state.experimentSessionsCompleted >= 1 },
    { title: "Eksperimen ke-3", description: "Selesaikan 3 sesi eksperimen.", earned: state.experimentSessionsCompleted >= 3 },
    { title: "Eksperimen ke-6", description: "Selesaikan 6 sesi eksperimen.", earned: state.experimentSessionsCompleted >= 6 },
    { title: "Eksperimen ke-9", description: "Selesaikan 9 sesi eksperimen.", earned: state.experimentSessionsCompleted >= 9 },
    { title: "Eksperimen ke-14", description: "Selesaikan 14 sesi eksperimen.", earned: state.experimentSessionsCompleted >= 14 },
    { title: "Tamat 16 Materi", description: `Selesaikan seluruh ${MATERIALS.length} materi.`, earned: count >= MATERIALS.length }
  ];
  return `
    <section class="screen content-pad page-frame">
      <div class="page-toolbar">
        <div>
          <p class="eyebrow">PENCAPAIAN BELAJAR</p>
          <h1 class="page-title">Peringkat</h1>
        </div>
        ${themeButton()}
      </div>
      <div class="card rank-card">
        <span class="trophy" aria-hidden="true">🏆</span>
        <span>
          <strong>${escapeHtml(state.name || "Pelajar")}</strong>
          <p>${points().toLocaleString("id-ID")} Pts · ${state.experimentSessionsCompleted} sesi eksperimen · peringkat pelajar</p>
        </span>
      </div>
      <div class="section-heading" style="margin-top:25px"><h2>Pencapaian</h2></div>
      <div class="achievement-list">
        ${achievements.map((achievement) => `
          <article class="card achievement-card ${achievement.earned ? "is-earned" : ""}">
            <span class="achievement-icon" aria-hidden="true">${achievement.earned ? "🏅" : "🔒"}</span>
            <span><strong>${achievement.title}</strong><p>${achievement.description}</p></span>
          </article>`).join("")}
      </div>
    </section>`;
}

/* =========================================================
   5. DAFTAR MATERI DAN DETAIL MATERI
   ========================================================= */
function renderMaterials() {
  const query = state.search.trim().toLocaleLowerCase("id");
  const filtered = MATERIALS.filter((item) =>
    `${item.title} ${item.subtitle}`.toLocaleLowerCase("id").includes(query)
  );
  return `
    <section class="screen">
      ${pageHeader("Pilih materi yang ingin dipelajari", "Cari dan buka salah satu dari 16 materi.", "PERPUSTAKAAN MATERI")}
      <div class="library-header-spacer" aria-hidden="true"></div>
      <div class="content-pad">
        <label class="search-wrap">
          <input class="search-input" type="search" data-search placeholder="Cari dari 16 materi..." value="${escapeHtml(state.search)}" aria-label="Cari materi" />
        </label>
        <div class="material-grid">
          ${filtered.map((item) => {
            const isComplete = state.completed.has(item.id);
            return `
              <button class="material-pill" type="button" data-action="open-material" data-id="${item.id}" aria-label="${escapeHtml(item.title)}${isComplete ? ", selesai" : ""}">
                ${materialIcon(item)}<span class="material-pill-title">${escapeHtml(item.title)}</span>
                ${isComplete ? '<span class="completed-mark" aria-hidden="true">✓</span>' : ""}
              </button>`;
          }).join("")}
        </div>
        ${filtered.length ? "" : '<p class="empty-state">Materi tidak ditemukan. Coba kata kunci lain.</p>'}
        <button class="primary-button" style="margin-top:18px" type="button" data-action="open-material" data-id="1">
          Mulai dari Materi 1
        </button>
      </div>
    </section>`;
}

function renderLesson() {
  const index = MATERIALS.findIndex((item) => item.id === state.selectedMaterial);
  const item = MATERIALS[index];
  if (!item) {
    state.screen = "home";
    return renderHome();
  }
  const isComplete = state.completed.has(item.id);
  const previous = MATERIALS[index - 1];
  const next = MATERIALS[index + 1];
  const expectedPdfPath = `materi/${item.title.toLocaleLowerCase("id")}.pdf`;
  let lessonContent;
  if (state.pdfStatus === "checking") {
    lessonContent = '<div class="card lesson-body pdf-message">Memeriksa PDF materi...</div>';
  } else if (state.pdfStatus === "available" || state.pdfStatus === "local") {
    lessonContent = `
      <div class="card lesson-pdf">
        <iframe src="${materialPdfUrl(item)}#toolbar=1&navpanes=0" title="PDF ${escapeHtml(item.title)}"></iframe>
      </div>
      ${state.pdfStatus === "local" ? `
        <p class="pdf-local-note">
          Membuka PDF lokal. Jika tidak tampil, gunakan Live Server atau
          <a href="${materialPdfUrl(item)}" target="_blank" rel="noopener">buka PDF di tab baru</a>.
        </p>` : ""}`;
  } else {
    let pdfMessage;
    if (state.pdfStatus === "local") {
      pdfMessage = `Agar PDF dapat diperiksa otomatis, jalankan web melalui Live Server atau GitHub Pages. Nama file yang diperlukan: ${expectedPdfPath}`;
    } else if (state.pdfStatus === "missing") {
      pdfMessage = `PDF belum ditemukan. Tambahkan file bernama ${expectedPdfPath} untuk menampilkannya di sini.`;
    } else if (state.pdfStatus === "error") {
      pdfMessage = `PDF tidak dapat diperiksa: ${state.pdfError}`;
    } else {
      pdfMessage = "";
    }
    lessonContent = `
      <article class="card lesson-body">
        ${pdfMessage ? `<p class="pdf-notice">${escapeHtml(pdfMessage)}</p>` : ""}
        ${escapeHtml(item.content)}
      </article>`;
  }
  return `
    <section class="screen" style="display:flex;min-height:calc(100vh - 96px);flex-direction:column">
      <header class="lesson-header">
        <div class="lesson-top-actions">
          <button class="back-button" type="button" data-action="back">← Kembali</button>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="module-badge">Modul ${item.id} / 16</span>
            ${themeButton()}
          </div>
        </div>
        <div class="lesson-heading">
          ${materialIcon(item)}
          <div><h1>${escapeHtml(item.title)}</h1><p>${escapeHtml(item.subtitle)}</p></div>
        </div>
      </header>
      <div class="lesson-header-spacer" aria-hidden="true"></div>
      ${lessonContent}
      <div class="lesson-actions">
        <div class="button-row lesson-action-row">
          <button class="primary-button" type="button" data-action="complete" data-id="${item.id}" ${isComplete ? "disabled" : ""}>
            ${isComplete ? "Materi selesai ✓" : "Tandai Materi Selesai"}
          </button>
          <button class="secondary-button" type="button" data-action="start-data" data-id="${item.id}">
            Mulai Ambil Data
          </button>
        </div>
        <div class="button-row">
          <button class="secondary-button" type="button" data-action="lesson-step" data-id="${previous ? previous.id : ""}" ${previous ? "" : "disabled"}>
            ← Sebelumnya
          </button>
          <button class="primary-button" type="button" data-action="lesson-step" data-id="${next ? next.id : ""}" ${next ? "" : "disabled"}>
            Selanjutnya →
          </button>
        </div>
      </div>
    </section>`;
}

function renderDataCapture() {
  const item = MATERIALS.find((material) => material.id === state.selectedMaterial);
  if (!item) {
    state.screen = "home";
    return renderHome();
  }
  const captureContent = item.id === 1
    ? renderViscosityDataForm()
    : item.id === 2
      ? renderElasticityDataForm()
      : item.id === 3
        ? renderPendulumDataForm()
      : item.id === 4
        ? renderElectronDiffractionForm()
      : `<article class="card data-capture-placeholder">
        <p class="eyebrow">AREA PENGAMBILAN DATA · MATERI ${item.id}</p>
        <h2>${escapeHtml(item.title)}</h2>
        <p>Area ini siap dikustomisasi untuk tampilan pengambilan data materi ini.</p>
      </article>`;
  return `
    <section class="screen data-capture-screen" style="display:flex;min-height:calc(100vh - 96px);flex-direction:column">
      <header class="lesson-header">
        <div class="lesson-top-actions">
          <button class="back-button" type="button" data-action="back-to-lesson">← Kembali</button>
          <div>${themeButton()}</div>
        </div>
        <div class="lesson-heading">
          ${materialIcon(item)}
          <div><h1>Ambil Data</h1><p>${escapeHtml(item.title)}</p></div>
        </div>
      </header>
      <div class="lesson-header-spacer" aria-hidden="true"></div>
      ${captureContent}
    </section>`;
}

function renderElectronDiffractionForm() {
  const analysis = electronDiffractionAnalysis(state.diffractionRecords);
  const hasRecords = state.diffractionRecords.length > 0;
  const canFinish = Boolean(
    analysis.quality && analysis.innerRegression && analysis.outerRegression
  );

  return `
    <div class="content-pad viscosity-data-content">
      <form class="viscosity-form" data-form="diffraction-data">
        <fieldset class="data-form-section">
          <legend>A. Konstanta &amp; parameter alat</legend>
          <label class="form-field" for="diffraction-tube-length">
            <span>Panjang tabung / jarak target ke layar (L)</span>
            <span class="input-with-unit">
              <input id="diffraction-tube-length" name="tubeLengthMm" type="text" inputmode="decimal"
                autocomplete="off" data-diffraction-number value="${state.diffractionTubeLengthMm ?? ""}" required>
              <span>mm</span>
            </span>
          </label>
          <div class="form-field">
            <span>Massa elektron (m)</span>
            <span class="diffraction-constant-value">9,11 × 10⁻³¹ kg</span>
          </div>
          <div class="form-field">
            <span>Muatan elektron (e)</span>
            <span class="diffraction-constant-value">1,60 × 10⁻¹⁹ C</span>
          </div>
          <div class="form-field">
            <span>Konstanta Planck (h)</span>
            <span class="diffraction-constant-value">6,63 × 10⁻³⁴ J·s</span>
          </div>
        </fieldset>

        <fieldset class="data-form-section">
          <legend>B. Tambah pengukuran</legend>
          <label class="form-field" for="diffraction-voltage">
            <span>Tegangan pemercepat (V)</span>
            <span class="input-with-unit">
              <input id="diffraction-voltage" name="acceleratingVoltageKV" type="text" inputmode="decimal"
                autocomplete="off" data-diffraction-number required>
              <span>kV</span>
            </span>
          </label>
          <label class="form-field" for="diffraction-inner-diameter">
            <span>Diameter cincin dalam (D₁)</span>
            <span class="input-with-unit">
              <input id="diffraction-inner-diameter" name="innerDiameterMm" type="text" inputmode="decimal"
                autocomplete="off" data-diffraction-number required>
              <span>mm</span>
            </span>
          </label>
          <label class="form-field" for="diffraction-outer-diameter">
            <span>Diameter cincin luar (D₂)</span>
            <span class="input-with-unit">
              <input id="diffraction-outer-diameter" name="outerDiameterMm" type="text" inputmode="decimal"
                autocomplete="off" data-diffraction-number required>
              <span>mm</span>
            </span>
          </label>
        </fieldset>
        <p class="viscosity-precision-guidance">
          Nilai tegangan dalam kV dikonversi ke volt saat dihitung. Gunakan bilangan bulat atau maksimal 2 angka desimal.
          Sudut memakai geometri layar, 2θ = arctan(D/(2L)), dan jarak kisi dihitung dengan hukum Bragg orde pertama.
        </p>
        <div class="viscosity-feedback" data-diffraction-feedback role="status" aria-live="polite" hidden></div>
        <button class="primary-button" type="submit">Hitung &amp; Tambah Data</button>
      </form>

      <section class="viscosity-result-container" data-diffraction-results aria-labelledby="diffraction-results-title">
        ${renderDiffractionAnalysis(analysis)}
      </section>

      <section class="viscosity-table-section" aria-labelledby="diffraction-table-title">
        <div class="viscosity-table-heading">
          <div>
            <p class="eyebrow">RIWAYAT PENGUKURAN</p>
            <h2 id="diffraction-table-title">Data Difraksi Elektron</h2>
            <p class="table-scroll-hint">Geser tabel ke samping untuk melihat semua hasil.</p>
          </div>
          <div class="table-management">
            <button class="secondary-button" type="button" data-action="reset-diffraction-records" ${hasRecords ? "" : "disabled"}>Hapus Semua</button>
            <button class="primary-button" type="button" data-action="export-diffraction-xlsx" ${hasRecords ? "" : "disabled"}>Export ke Excel (.xlsx)</button>
          </div>
        </div>
        <div class="viscosity-table-scroll">
          <table class="viscosity-table diffraction-table">
            <thead>
              <tr>
                <th>No.</th><th>L (mm)</th><th>V (kV)</th><th>D₁ (mm)</th><th>D₂ (mm)</th>
                <th>λ teori (nm)</th><th>θ₁ (°)</th><th>θ₂ (°)</th><th>d₁ exp (nm)</th><th>d₂ exp (nm)</th>
                <th>1/√V (V⁻⁰·⁵)</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody data-diffraction-table-body>${renderDiffractionTableRows()}</tbody>
          </table>
        </div>
      </section>

      <section class="viscosity-chart-section" aria-labelledby="diffraction-chart-title">
        <h2 id="diffraction-chart-title">Regresi Diameter Cincin</h2>
        <p>Hubungan diameter cincin terhadap 1/√V menguji prediksi panjang gelombang de Broglie.</p>
        <div class="viscosity-chart-grid">
          <article class="viscosity-chart-card">
            <h3>D₁ dan D₂ terhadap 1/√V</h3>
            <p>Titik menunjukkan data percobaan; garis putus-putus menunjukkan regresi linear.</p>
            <div class="regression-summary" data-diffraction-regression-summary>
              ${analysis.regressionSummary}
            </div>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-diffraction-chart-status>Grafik tampil setelah minimal dua tegangan berbeda disimpan.</p>
              <canvas data-diffraction-chart aria-label="Grafik diameter cincin difraksi terhadap kebalikan akar tegangan" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>Tegangan V terhadap Diameter D</h3>
            <p>Grafik titik D₁ dan D₂ terhadap tegangan pemercepat untuk melihat perubahan diameter cincin.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-diffraction-voltage-chart-status>Grafik tampil setelah data pengukuran disimpan.</p>
              <canvas data-diffraction-voltage-chart aria-label="Grafik tegangan pemercepat terhadap diameter cincin difraksi" role="img" hidden></canvas>
            </div>
          </article>
        </div>
      </section>

      <div class="viscosity-finish-actions">
        <p data-diffraction-finish-status role="status" aria-live="polite">
          ${canFinish
            ? "Data siap dianalisis. Tekan Selesai untuk melihat ringkasan eksperimen."
            : state.diffractionRecords.length
              ? "Tambahkan data pada minimal dua tegangan berbeda agar regresi dan ringkasan eksperimen dapat dihitung."
              : "Tambahkan data pengukuran untuk memulai analisis."}
        </p>
        <button class="primary-button" type="button" data-action="finish-diffraction-experiment" ${canFinish && state.diffractionSessionHasNewData ? "" : "disabled"}>Selesai</button>
      </div>
    </div>`;
}

function renderPendulumDataForm() {
  const analysis = analyzePendulumExperiment(state.pendulumRecords);
  const latest = state.pendulumRecords[state.pendulumRecords.length - 1];
  const hasRecords = state.pendulumRecords.length > 0;
  const canFinish = Boolean(analysis.quality);
  return `
    <div class="content-pad viscosity-data-content">
      <form class="viscosity-form" data-form="pendulum-data" novalidate>
        <fieldset class="data-form-section">
          <legend>A. Parameter eksperimen</legend>
          <label class="form-field" for="pendulum-variation-mode">
            <span>Mode variasi</span>
            <select id="pendulum-variation-mode" name="variationMode">
              <option value="length" ${state.pendulumVariationMode === "length" ? "selected" : ""}>Variasi panjang tali (utama)</option>
              <option value="mass" ${state.pendulumVariationMode === "mass" ? "selected" : ""}>Uji pengaruh massa</option>
              <option value="angle" ${state.pendulumVariationMode === "angle" ? "selected" : ""}>Uji pengaruh sudut</option>
            </select>
          </label>
          <label class="form-field" for="pendulum-oscillation-count">
            <span>Jumlah ayunan (n)</span>
            <span class="input-with-unit">
              <input id="pendulum-oscillation-count" name="oscillationCount" type="text" inputmode="numeric"
                autocomplete="off" data-pendulum-number value="${state.pendulumOscillationCount}">
              <span>kali</span>
            </span>
          </label>
          <label class="form-field" for="pendulum-gravity-reference">
            <span>Gravitasi referensi (g_ref)</span>
            <span class="input-with-unit">
              <input id="pendulum-gravity-reference" name="referenceGravityMPerS2" type="text" inputmode="decimal"
                autocomplete="off" data-pendulum-number value="${state.pendulumGravityReferenceMPerS2}">
              <span>m/s²</span>
            </span>
          </label>
          <label class="form-field" for="pendulum-length">
            <span>Panjang tali (L)</span>
            <span class="input-with-unit">
              <input id="pendulum-length" name="lengthValue" type="text" inputmode="decimal" autocomplete="off"
                data-pendulum-number value="${latest ? latest.lengthM * 100 : ""}">
              <select name="lengthUnit" aria-label="Satuan panjang tali">
                <option value="cm" selected>cm</option><option value="m">m</option>
              </select>
            </span>
          </label>
          <label class="form-field" for="pendulum-mass">
            <span>Massa beban (m)</span>
            <span class="input-with-unit">
              <input id="pendulum-mass" name="massValue" type="text" inputmode="decimal" autocomplete="off"
                data-pendulum-number value="${latest?.massKg === null || latest?.massKg === undefined ? "" : latest.massKg * 1000}">
              <select name="massUnit" aria-label="Satuan massa beban">
                <option value="g" selected>g</option><option value="kg">kg</option>
              </select>
            </span>
          </label>
          <label class="form-field" for="pendulum-angle">
            <span>Sudut simpangan awal (θ)</span>
            <span class="input-with-unit">
              <input id="pendulum-angle" name="initialAngleDeg" type="text" inputmode="decimal" autocomplete="off"
                data-pendulum-number value="${latest?.initialAngleDeg ?? ""}">
              <span>°</span>
            </span>
          </label>
        </fieldset>

        <fieldset class="data-form-section">
          <legend>B. Waktu pengukuran n ayunan</legend>
          ${[1, 2, 3].map((repeat) => `
            <label class="form-field" for="pendulum-time-${repeat}">
              <span>Waktu t${repeat}</span>
              <span class="input-with-unit">
                <input id="pendulum-time-${repeat}" name="time${repeat}S" type="text" inputmode="decimal"
                  autocomplete="off" data-pendulum-number>
                <span>s</span>
              </span>
            </label>`).join("")}
        </fieldset>
        <p class="viscosity-precision-guidance" data-pendulum-mode-guidance>
          Variasi panjang: ubah L, jaga parameter lain tetap. Isi satu sampai tiga waktu pengukuran; panjang dikonversi ke meter dan massa ke kilogram.
        </p>
        <div class="viscosity-feedback" data-pendulum-feedback role="alert" aria-live="polite" hidden></div>
        <button class="primary-button" type="submit">Hitung &amp; Tambah Data</button>
      </form>

      <section class="viscosity-result-container" data-pendulum-analysis aria-labelledby="pendulum-analysis-title">
        ${renderPendulumAnalysis(analysis)}
      </section>

      <section class="viscosity-table-section" aria-labelledby="pendulum-table-title">
        <div class="viscosity-table-heading">
          <div>
            <p class="eyebrow">RIWAYAT PENGUKURAN</p>
            <h2 id="pendulum-table-title">Data Eksperimen Bandul</h2>
            <p class="table-scroll-hint">Geser tabel ke samping untuk melihat semua hasil.</p>
          </div>
          <div class="table-management">
            <button class="secondary-button" type="button" data-action="reset-pendulum-records" ${hasRecords ? "" : "disabled"}>Hapus Semua</button>
            <button class="primary-button" type="button" data-action="export-pendulum-xlsx" ${hasRecords ? "" : "disabled"}>Export ke Excel (.xlsx)</button>
          </div>
        </div>
        <div class="viscosity-table-scroll">
          <table class="viscosity-table pendulum-table">
            <thead>
              <tr>
                <th>No.</th><th>Mode</th><th>n</th><th>g_ref (m/s²)</th><th>L (m)</th><th>m (kg)</th><th>θ (°)</th>
                <th>t1 (s)</th><th>t2 (s)</th><th>t3 (s)</th><th>t_avg (s)</th><th>T (s)</th><th>T² (s²)</th><th>g_exp (m/s²)</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody data-pendulum-table-body>${renderPendulumTableRows()}</tbody>
          </table>
        </div>
      </section>

      <section class="viscosity-chart-section" aria-labelledby="pendulum-chart-title">
        <h2 id="pendulum-chart-title">Grafik Eksperimen Bandul</h2>
        <p>Grafik diperbarui otomatis dari data tersimpan. Untuk uji kontrol, pertahankan parameter lain tetap.</p>
        <div class="viscosity-chart-grid">
          <article class="viscosity-chart-card">
            <h3>1. Kuadrat Periode T² terhadap Panjang L</h3>
            <p>Regresi linear data variasi panjang; slope digunakan untuk menghitung gravitasi eksperimen.</p>
            <div class="regression-summary" data-pendulum-regression-summary>${analysis.regressionSummary}</div>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-pendulum-chart-status="length-period-squared">Grafik tampil setelah data variasi panjang disimpan.</p>
              <canvas data-pendulum-chart="length-period-squared" aria-label="Kuadrat periode terhadap panjang tali dengan regresi linear" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>2. Periode T terhadap Panjang L</h3>
            <p>Titik pengukuran dibandingkan dengan kurva akar T = 2π√(L/g_ref).</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-pendulum-chart-status="length-period">Grafik tampil setelah data variasi panjang disimpan.</p>
              <canvas data-pendulum-chart="length-period" aria-label="Periode ayunan terhadap panjang tali" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>3. Periode T terhadap Massa m</h3>
            <p>Garis mendatar menunjukkan rata-rata periode untuk kondisi panjang dan sudut yang sama.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-pendulum-chart-status="mass-period">Grafik tampil setelah mode uji massa memiliki data.</p>
              <canvas data-pendulum-chart="mass-period" aria-label="Periode ayunan terhadap massa beban" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>4. Periode T terhadap Sudut θ</h3>
            <p>Kurva teori menunjukkan perubahan kecil di bawah 15° dan kenaikan periode pada sudut lebih besar.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-pendulum-chart-status="angle-period">Grafik tampil setelah mode uji sudut memiliki data.</p>
              <canvas data-pendulum-chart="angle-period" aria-label="Periode ayunan terhadap sudut simpangan awal" role="img" hidden></canvas>
            </div>
          </article>
        </div>
      </section>

      <div class="viscosity-finish-actions">
        <p data-pendulum-finish-status role="status" aria-live="polite">
          ${canFinish
            ? "Data siap dianalisis. Tekan Selesai untuk melihat ringkasan eksperimen."
            : hasRecords
              ? "Tambahkan sedikitnya dua data mode panjang dengan L berbeda agar slope dan g dari grafik dapat dihitung."
              : "Tambahkan data pengukuran untuk memulai analisis."}
        </p>
        <button class="primary-button" type="button" data-action="finish-pendulum-experiment" ${canFinish && state.pendulumSessionHasNewData ? "" : "disabled"}>Selesai</button>
      </div>
    </div>`;
}

function renderPendulumTableRows() {
  if (!state.pendulumRecords.length) {
    return '<tr><td class="table-empty" colspan="15">Belum ada data pengukuran.</td></tr>';
  }
  const modeLabels = {
    length: "Panjang",
    mass: "Massa",
    angle: "Sudut"
  };
  return state.pendulumRecords.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${modeLabels[record.variationMode]}</td>
      <td>${record.oscillationCount}</td>
      <td>${formatMeasurement(record.referenceGravityMPerS2)}</td>
      <td>${formatMeasurement(record.lengthM)}</td>
      <td>${record.massKg === null ? "—" : formatMeasurement(record.massKg)}</td>
      <td>${record.initialAngleDeg === null ? "—" : formatMeasurement(record.initialAngleDeg)}</td>
      <td>${record.timesS[0] === undefined ? "—" : formatMeasurement(record.timesS[0])}</td>
      <td>${record.timesS[1] === undefined ? "—" : formatMeasurement(record.timesS[1])}</td>
      <td>${record.timesS[2] === undefined ? "—" : formatMeasurement(record.timesS[2])}</td>
      <td>${formatMeasurement(record.averageTimeS)}</td>
      <td>${formatMeasurement(record.periodS)}</td>
      <td>${formatMeasurement(record.periodSquaredS2)}</td>
      <td>${formatMeasurement(record.experimentalGravityMPerS2)}</td>
      <td><button class="text-button delete-record-button" type="button" data-action="delete-pendulum-record" data-index="${index}" aria-label="Hapus baris percobaan ${index + 1}">Hapus Baris</button></td>
    </tr>`).join("");
}

function renderPendulumAnalysis(analysis) {
  const formatMetric = (value, unit = "") => Number.isFinite(value)
    ? `${formatMeasurement(value)}${unit ? ` ${unit}` : ""}`
    : "—";
  const metric = (label, value, note = "") => `
    <article class="viscosity-result-metric">
      <span>${label}</span>
      <strong>${value}</strong>
      ${note ? `<small>${note}</small>` : ""}
    </article>`;
  const latest = analysis.latestRecord;
  const uncertaintyNote = analysis.gravityUncertaintyMPerS2 === null
    ? "Tambahkan lebih dari satu data untuk mengestimasi ketidakpastian rata-rata."
    : `Ketidakpastian rata-rata (s/√N) = ±${formatMeasurement(analysis.gravityUncertaintyMPerS2)} m/s².`;
  return `
    <article class="viscosity-result-card">
      <div class="result-card-heading">
        <div>
          <p class="eyebrow">ANALISIS EKSPERIMEN</p>
          <h2 id="pendulum-analysis-title">Hasil Eksperimen Bandul</h2>
        </div>
      </div>
      <div class="viscosity-result-metrics">
        ${metric("Rata-rata waktu t_avg", formatMetric(latest?.averageTimeS, "s"))}
        ${metric("Periode T", formatMetric(latest?.periodS, "s"))}
        ${metric("Kuadrat periode T²", formatMetric(latest?.periodSquaredS2, "s²"))}
        ${metric("Gravitasi g_exp (data terakhir)", formatMetric(latest?.experimentalGravityMPerS2, "m/s²"))}
        ${metric("Slope T² terhadap L", formatMetric(analysis.slope, "s²/m"), `R² = ${formatMetric(analysis.regression?.rSquared)}`)}
        ${metric("Gravitasi dari grafik", formatMetric(analysis.gravityFromGraphMPerS2, "m/s²"))}
        ${metric("Rata-rata gravitasi tabel", formatMetric(analysis.averageGravityMPerS2, "m/s²"), uncertaintyNote)}
        ${metric("Galat g grafik terhadap g_ref", formatMetric(analysis.errorPercent, "%"), `g_ref rata-rata = ${formatMetric(analysis.referenceGravityMPerS2, "m/s²")}`)}
      </div>
      <div class="regression-summary pendulum-conclusion">
        <strong>Kesimpulan kontrol</strong>
        <p>Uji massa: ${analysis.controls.massConclusion}</p>
        <p>Uji sudut: ${analysis.controls.angleConclusion}</p>
        <small>Galat g grafik dibandingkan dengan g_ref rata-rata. Kategori hasil: bagus &lt;5%, kurang bagus 5–10%, jelek &gt;10%.</small>
      </div>
    </article>`;
}

function renderDiffractionTableRows() {
  if (!state.diffractionRecords.length) {
    return '<tr><td class="table-empty" colspan="12">Belum ada data pengukuran.</td></tr>';
  }
  return state.diffractionRecords.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${formatMeasurement(record.tubeLengthMm)}</td>
      <td>${formatMeasurement(record.acceleratingVoltageKV)}</td>
      <td>${formatMeasurement(record.innerDiameterMm)}</td>
      <td>${formatMeasurement(record.outerDiameterMm)}</td>
      <td>${formatMeasurement(record.deBroglieWavelengthNm)}</td>
      <td>${formatMeasurement(record.thetaInnerDeg)}</td>
      <td>${formatMeasurement(record.thetaOuterDeg)}</td>
      <td>${formatMeasurement(record.latticeSpacingInnerNm)}</td>
      <td>${formatMeasurement(record.latticeSpacingOuterNm)}</td>
      <td>${formatChartNumber(record.inverseSqrtVoltageVMinusHalf)}</td>
      <td><button class="text-button delete-record-button" type="button" data-action="delete-diffraction-record" data-index="${index}" aria-label="Hapus baris percobaan ${index + 1}">Hapus Baris</button></td>
    </tr>`).join("");
}

function renderDiffractionSummary() {
  const records = state.diffractionRecords;
  const analysis = electronDiffractionAnalysis(records);
  if (!analysis.quality || !analysis.innerRegression || !analysis.outerRegression) {
    return `
      <section class="screen experiment-summary-screen">
        <div class="content-pad experiment-summary-content">
          <article class="card experiment-summary-card">
            <p class="eyebrow">RINGKASAN EKSPERIMEN</p>
            <h1>Data dengan tegangan berbeda diperlukan.</h1>
            <p>Simpan pengukuran pada minimal dua nilai tegangan yang berbeda untuk menghitung slope dan mengevaluasi hipotesis de Broglie.</p>
            <button class="secondary-button" type="button" data-action="back-to-diffraction-data">Kembali ke pengambilan data</button>
          </article>
        </div>
      </section>`;
  }

  const qualityLabels = {
    good: "Bagus (Sangat Akurat)",
    fair: "Kurang Bagus (Cukup/Dapat Diterima)",
    poor: "Jelek (Kurang Akurat)"
  };
  const qualityDescriptions = {
    good: "Galat kedua jarak kisi kecil dan hasil pengukuran dekat dengan nilai referensi. Periksa juga linearitas regresi untuk menilai dukungan terhadap model de Broglie.",
    fair: "Hasil masih cukup dekat dengan nilai referensi. Periksa ketelitian pembacaan cincin dan kemungkinan galat sistematis pada jarak alat.",
    poor: "Sedikitnya satu jarak kisi menyimpang lebih dari 10% dari nilai referensi. Periksa kembali pengukuran, tegangan, dan jarak target ke layar."
  };
  const feedback = state.diffractionExperimentFeedback
    || EXPERIMENT_FEEDBACK[analysis.quality][0];
  const averageWavelengthNm = records.reduce(
    (total, record) => total + record.deBroglieWavelengthNm,
    0
  ) / records.length;
  const innerSpacings = records.map((record) => record.latticeSpacingInnerNm);
  const outerSpacings = records.map((record) => record.latticeSpacingOuterNm);
  const detailRows = records.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${formatMeasurement(record.acceleratingVoltageKV)} kV</td>
      <td>${formatMeasurement(record.innerDiameterMm)} mm</td>
      <td>${formatMeasurement(record.outerDiameterMm)} mm</td>
      <td>${formatMeasurement(record.deBroglieWavelengthNm)} nm</td>
      <td>${formatMeasurement(record.thetaInnerDeg)}°</td>
      <td>${formatMeasurement(record.latticeSpacingInnerNm)} nm</td>
      <td>${formatMeasurement(viscosityDeviationPercent(record.latticeSpacingInnerNm, INNER_LATTICE_REFERENCE_NM))}%</td>
      <td>${formatMeasurement(record.thetaOuterDeg)}°</td>
      <td>${formatMeasurement(record.latticeSpacingOuterNm)} nm</td>
      <td>${formatMeasurement(viscosityDeviationPercent(record.latticeSpacingOuterNm, OUTER_LATTICE_REFERENCE_NM))}%</td>
    </tr>`).join("");

  return `
    <section class="screen experiment-summary-screen">
      <div class="content-pad experiment-summary-content">
        <article class="experiment-feedback-card is-${analysis.quality}" role="status">
          <p class="eyebrow">HASIL EKSPERIMEN</p>
          <h1>${escapeHtml(feedback)}</h1>
        </article>

        <section class="experiment-summary-card" aria-labelledby="diffraction-summary-title">
          <div class="experiment-summary-heading">
            <div>
              <p class="eyebrow">KATEGORI HASIL · ${qualityLabels[analysis.quality]}</p>
              <h2 id="diffraction-summary-title">Ringkasan Eksperimen Difraksi Elektron</h2>
            </div>
            <span class="result-correction-badge">${records.length} percobaan</span>
          </div>
          <p class="experiment-summary-note">
            Kategori akurasi memakai galat terbesar dari d₁ dan d₂ terhadap nilai referensi.
            Bagus: &lt;5%; kurang bagus: 5–10%; jelek: &gt;10%.
          </p>
          <p class="experiment-quality-explanation">${qualityDescriptions[analysis.quality]}</p>
          <div class="experiment-summary-metrics">
            <article class="experiment-summary-metric">
              <span>Rata-rata panjang gelombang de Broglie</span>
              <strong>${formatMeasurement(averageWavelengthNm)} <small>nm</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Rata-rata jarak kisi 1 (d₁)</span>
              <strong>${formatMeasurement(analysis.averageInnerNm)} <small>nm</small></strong>
              <span>Referensi ${formatMeasurement(INNER_LATTICE_REFERENCE_NM)} nm · galat ${formatMeasurement(analysis.innerErrorPercent)}%</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Rata-rata jarak kisi 2 (d₂)</span>
              <strong>${formatMeasurement(analysis.averageOuterNm)} <small>nm</small></strong>
              <span>Referensi ${formatMeasurement(OUTER_LATTICE_REFERENCE_NM)} nm · galat ${formatMeasurement(analysis.outerErrorPercent)}%</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Galat terbesar terhadap referensi</span>
              <strong>${formatMeasurement(analysis.errorPercent)}<small>%</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Slope D₁ terhadap 1/√V</span>
              <strong>${formatMeasurement(analysis.innerRegression.slope)} <small>mm·V⁰·⁵</small></strong>
              <span>R² = ${formatMeasurement(analysis.innerRegression.rSquared)}</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Slope D₂ terhadap 1/√V</span>
              <strong>${formatMeasurement(analysis.outerRegression.slope)} <small>mm·V⁰·⁵</small></strong>
              <span>R² = ${formatMeasurement(analysis.outerRegression.rSquared)}</span>
            </article>
          </div>
          <div class="experiment-quality-explanation">
            <strong>Kesimpulan hipotesis de Broglie</strong>
            <p>${analysis.conclusion}</p>
            <p>Kriteria dukungan: galat kedua jarak kisi ≤10%, slope positif, dan R² kedua regresi ≥0,90.</p>
          </div>
          <p class="experiment-summary-note">
            d₁ rata-rata ${formatMeasurement(analysis.averageInnerNm)} nm dibandingkan referensi
            ${formatMeasurement(INNER_LATTICE_REFERENCE_NM)} nm; d₂ rata-rata
            ${formatMeasurement(analysis.averageOuterNm)} nm dibandingkan referensi
            ${formatMeasurement(OUTER_LATTICE_REFERENCE_NM)} nm.
          </p>
        </section>

        <section class="experiment-summary-table-section" aria-labelledby="diffraction-summary-table-title">
          <h2 id="diffraction-summary-table-title">Rincian hasil tiap percobaan</h2>
          <div class="experiment-summary-table-scroll">
            <table class="experiment-summary-table diffraction-summary-table">
              <thead>
                <tr>
                  <th scope="col">Percobaan</th>
                  <th scope="col">V</th>
                  <th scope="col">D₁</th>
                  <th scope="col">D₂</th>
                  <th scope="col">λ teori</th>
                  <th scope="col">θ₁</th>
                  <th scope="col">d₁ exp</th>
                  <th scope="col">Galat d₁</th>
                  <th scope="col">θ₂</th>
                  <th scope="col">d₂ exp</th>
                  <th scope="col">Galat d₂</th>
                </tr>
              </thead>
              <tbody>${detailRows}</tbody>
            </table>
          </div>
        </section>

        <div class="experiment-summary-actions">
          <button class="primary-button" type="button" data-action="back-to-diffraction-data">Kembali ke eksperimen</button>
        </div>
      </div>
    </section>`;
}

function renderPendulumSummary() {
  const records = state.pendulumRecords;
  const analysis = analyzePendulumExperiment(records);
  if (!analysis.quality) {
    return `
      <section class="screen experiment-summary-screen">
        <div class="content-pad experiment-summary-content">
          <article class="card experiment-summary-card">
            <p class="eyebrow">RINGKASAN EKSPERIMEN</p>
            <h1>Variasi panjang tali diperlukan.</h1>
            <p>Tambahkan sedikitnya dua data mode panjang dengan L berbeda untuk menghitung slope T² terhadap L dan gravitasi dari grafik.</p>
            <button class="secondary-button" type="button" data-action="back-to-pendulum-data">Kembali ke pengambilan data</button>
          </article>
        </div>
      </section>`;
  }

  const qualityLabels = {
    good: "Bagus (Sangat Akurat)",
    fair: "Kurang Bagus (Cukup/Dapat Diterima)",
    poor: "Jelek (Kurang Akurat)"
  };
  const qualityDescriptions = {
    good: "Gravitasi dari regresi dekat dengan nilai referensi. Periksa R² dan ketidakpastian tabel untuk menilai konsistensi data.",
    fair: "Hasil masih cukup dekat dengan gravitasi referensi. Periksa pengukuran waktu, panjang tali, dan kondisi simpangan awal.",
    poor: "Hasil menyimpang lebih dari 10% dari gravitasi referensi. Periksa kembali jumlah ayunan, satuan panjang, dan pencatatan waktu."
  };
  const feedback = state.pendulumExperimentFeedback || EXPERIMENT_FEEDBACK[analysis.quality][0];
  const detailRows = records.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${record.variationMode === "length" ? "Panjang" : record.variationMode === "mass" ? "Massa" : "Sudut"}</td>
      <td>${record.oscillationCount}</td>
      <td>${formatMeasurement(record.lengthM)} m</td>
      <td>${record.massKg === null ? "—" : `${formatMeasurement(record.massKg)} kg`}</td>
      <td>${record.initialAngleDeg === null ? "—" : `${formatMeasurement(record.initialAngleDeg)}°`}</td>
      <td>${record.timesS[0] === undefined ? "—" : `${formatMeasurement(record.timesS[0])} s`}</td>
      <td>${record.timesS[1] === undefined ? "—" : `${formatMeasurement(record.timesS[1])} s`}</td>
      <td>${record.timesS[2] === undefined ? "—" : `${formatMeasurement(record.timesS[2])} s`}</td>
      <td>${formatMeasurement(record.averageTimeS)} s</td>
      <td>${formatMeasurement(record.periodS)} s</td>
      <td>${formatMeasurement(record.periodSquaredS2)} s²</td>
      <td>${formatMeasurement(record.experimentalGravityMPerS2)} m/s²</td>
    </tr>`).join("");
  return `
    <section class="screen experiment-summary-screen">
      <div class="content-pad experiment-summary-content">
        <article class="experiment-feedback-card is-${analysis.quality}" role="status">
          <p class="eyebrow">HASIL EKSPERIMEN</p>
          <h1>${escapeHtml(feedback)}</h1>
        </article>
        <section class="experiment-summary-card" aria-labelledby="pendulum-summary-title">
          <div class="experiment-summary-heading">
            <div>
              <p class="eyebrow">KATEGORI HASIL · ${qualityLabels[analysis.quality]}</p>
              <h2 id="pendulum-summary-title">Ringkasan Eksperimen Bandul Sederhana</h2>
            </div>
            <span class="result-correction-badge">${records.length} percobaan</span>
          </div>
          <p class="experiment-summary-note">
            Galat g grafik = |g grafik − g_ref| ÷ g_ref × 100%. Bagus: &lt;5%; kurang bagus: 5–10%; jelek: &gt;10%.
            Ketidakpastian rata-rata g tabel dihitung sebagai simpangan baku rata-rata (s/√N).
          </p>
          <p class="experiment-quality-explanation">${qualityDescriptions[analysis.quality]}</p>
          <div class="experiment-summary-metrics">
            <article class="experiment-summary-metric">
              <span>Slope T² terhadap L</span>
              <strong>${formatMeasurement(analysis.slope)} <small>s²/m</small></strong>
              <span>R² = ${formatMeasurement(analysis.regression.rSquared)}</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Gravitasi dari grafik</span>
              <strong>${formatMeasurement(analysis.gravityFromGraphMPerS2)} <small>m/s²</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Rata-rata gravitasi tabel</span>
              <strong>${formatMeasurement(analysis.averageGravityMPerS2)} <small>m/s²</small></strong>
              <span>± ${analysis.gravityUncertaintyMPerS2 === null ? "—" : formatMeasurement(analysis.gravityUncertaintyMPerS2)} m/s²</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Gravitasi referensi rata-rata</span>
              <strong>${formatMeasurement(analysis.referenceGravityMPerS2)} <small>m/s²</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Galat g grafik</span>
              <strong>${formatMeasurement(analysis.errorPercent)}<small>%</small></strong>
            </article>
          </div>
          <p class="experiment-quality-explanation"><strong>Kontrol massa:</strong> ${analysis.controls.massConclusion}</p>
          <p class="experiment-quality-explanation"><strong>Kontrol sudut:</strong> ${analysis.controls.angleConclusion}</p>
        </section>
        <section class="experiment-summary-table-section" aria-labelledby="pendulum-summary-table-title">
          <h2 id="pendulum-summary-table-title">Rincian hasil tiap percobaan</h2>
          <div class="experiment-summary-table-scroll">
            <table class="experiment-summary-table pendulum-summary-table">
              <thead>
                <tr>
                  <th scope="col">Percobaan</th><th scope="col">Mode</th><th scope="col">n</th><th scope="col">L</th>
                  <th scope="col">m</th><th scope="col">θ</th><th scope="col">t1</th><th scope="col">t2</th><th scope="col">t3</th><th scope="col">t_avg</th>
                  <th scope="col">T</th><th scope="col">T²</th><th scope="col">g_exp</th>
                </tr>
              </thead>
              <tbody>${detailRows}</tbody>
            </table>
          </div>
        </section>
        <div class="experiment-summary-actions">
          <button class="primary-button" type="button" data-action="back-to-pendulum-data">Kembali ke eksperimen</button>
        </div>
      </div>
    </section>`;
}

function renderExperimentSummary() {
  const records = state.viscosityRecords;
  const analysis = analyzeViscosityExperiment(records, state.viscosityTheoryPaS);
  if (!analysis.quality) {
    return `
      <section class="screen experiment-summary-screen">
        <div class="content-pad experiment-summary-content">
          <article class="card experiment-summary-card">
            <p class="eyebrow">RINGKASAN EKSPERIMEN</p>
            <h1>Nilai teori dan hasil percobaan diperlukan.</h1>
            <p>Masukkan η teori yang sesuai, lalu simpan minimal satu percobaan untuk menghitung galat relatif.</p>
            <button class="secondary-button" type="button" data-action="back-to-data">Kembali ke pengambilan data</button>
          </article>
        </div>
      </section>`;
  }

  const averageViscosity = analysis.averageViscosity;
  const minimumViscosity = Math.min(...records.map((record) => record.viscosityPaS));
  const maximumViscosity = Math.max(...records.map((record) => record.viscosityPaS));
  const correctedRecords = records.filter((record) => record.correctedViscosityPaS !== null);
  const averageCorrectedViscosity = correctedRecords.length
    ? correctedRecords.reduce((total, record) => total + record.correctedViscosityPaS, 0) / correctedRecords.length
    : null;
  const feedback = state.experimentFeedback || EXPERIMENT_FEEDBACK[analysis.quality][0];
  const qualityLabels = {
    good: "Bagus (Sangat Akurat)",
    fair: "Kurang Bagus (Cukup/Dapat Diterima)",
    poor: "Jelek (Kurang Akurat)"
  };
  const qualityDescriptions = {
    good: "Hasil dekat dengan nilai teori dan sangat presisi. Selisih kecil dapat berasal dari keterbatasan ketelitian alat ukur.",
    fair: "Hasil masih dapat diterima. Periksa kemungkinan galat sistematis atau kesalahan pembacaan, lalu jelaskan penyebabnya dalam pembahasan.",
    poor: "Hasil melenceng jauh dari nilai teori. Ulangi pengambilan data dan periksa kembali alat serta kalibrasinya."
  };

  const detailRows = records.map((record, index) => {
    return `
      <tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(record.fluidLabel)}</td>
        <td>${formatMeasurement(record.temperatureC)} °C</td>
        <td>${formatMeasurement(record.viscosityPaS)}</td>
      </tr>`;
  }).join("");

  return `
    <section class="screen experiment-summary-screen">
      <div class="content-pad experiment-summary-content">
        <article class="card experiment-feedback-card is-${analysis.quality}" role="status">
          <p class="eyebrow">HASIL EKSPERIMEN</p>
          <h1>${escapeHtml(feedback)}</h1>
        </article>

        <section class="card experiment-summary-card" aria-labelledby="experiment-summary-title">
          <div class="experiment-summary-heading">
            <div>
              <p class="eyebrow">KATEGORI HASIL · ${qualityLabels[analysis.quality]}</p>
              <h2 id="experiment-summary-title">Ringkasan Hasil Pengambilan Data</h2>
            </div>
            <span class="result-correction-badge">${records.length} percobaan</span>
          </div>
          <p class="experiment-summary-note">
            Persentase kesalahan = |rata-rata η yang diperoleh − η teori| ÷ η teori × 100%.
            Bagus: &lt;5%; kurang bagus: 5–10%; jelek: &gt;10%.
          </p>
          <p class="experiment-quality-explanation">${qualityDescriptions[analysis.quality]}</p>
          <div class="experiment-summary-metrics">
            <article class="experiment-summary-metric">
              <span>Rata-rata η yang diperoleh</span>
              <strong>${formatMeasurement(averageViscosity)} <small>Pa·s</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>η teori</span>
              <strong>${formatMeasurement(state.viscosityTheoryPaS)} <small>Pa·s</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Rentang η yang diperoleh</span>
              <strong>${formatMeasurement(minimumViscosity)}–${formatMeasurement(maximumViscosity)} <small>Pa·s</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Kesalahan relatif</span>
              <strong>${formatMeasurement(analysis.errorPercent)}<small>%</small></strong>
            </article>
            ${averageCorrectedViscosity === null ? "" : `
              <article class="experiment-summary-metric">
                <span>Rata-rata η terkoreksi</span>
                <strong>${formatMeasurement(averageCorrectedViscosity)} <small>Pa·s</small></strong>
              </article>`}
          </div>
          <p class="experiment-summary-note">
            |${formatMeasurement(averageViscosity)} − ${formatMeasurement(state.viscosityTheoryPaS)}| ÷
            ${formatMeasurement(state.viscosityTheoryPaS)} × 100% =
            ${formatMeasurement(analysis.errorPercent)}%.
          </p>
        </section>

        <section class="experiment-summary-table-section" aria-labelledby="experiment-summary-table-title">
          <h2 id="experiment-summary-table-title">Rincian η yang diperoleh</h2>
          <div class="experiment-summary-table-scroll">
            <table class="experiment-summary-table">
              <thead>
                <tr>
                  <th scope="col">Percobaan</th>
                  <th scope="col">Fluida</th>
                  <th scope="col">Suhu</th>
                  <th scope="col">η yang diperoleh (Pa·s)</th>
                </tr>
              </thead>
              <tbody>${detailRows}</tbody>
            </table>
          </div>
        </section>

        <div class="experiment-summary-actions">
          <button class="primary-button" type="button" data-action="back-to-data">Kembali ke eksperimen</button>
        </div>
      </div>
    </section>`;
}

function renderElasticitySummary() {
  const records = state.elasticityRecords;
  const analysis = analyzeElasticityExperiment(records, state.elasticityTheoryPa);
  if (!analysis.quality) {
    return `
      <section class="screen experiment-summary-screen">
        <div class="content-pad experiment-summary-content">
          <article class="card experiment-summary-card">
            <p class="eyebrow">RINGKASAN EKSPERIMEN</p>
            <h1>Nilai teori dan hasil percobaan diperlukan.</h1>
            <p>Masukkan E teori dan simpan minimal satu percobaan untuk menghitung galat relatif.</p>
            <button class="secondary-button" type="button" data-action="back-to-elasticity-data">Kembali ke pengambilan data</button>
          </article>
        </div>
      </section>`;
  }

  const averageModulus = analysis.averageModulus;
  const minimumModulus = Math.min(...records.map((record) => record.elasticModulusPa));
  const maximumModulus = Math.max(...records.map((record) => record.elasticModulusPa));
  const qualityLabels = {
    good: "Bagus (Sangat Akurat)",
    fair: "Kurang Bagus (Cukup/Dapat Diterima)",
    poor: "Jelek (Kurang Akurat)"
  };
  const qualityDescriptions = {
    good: "Hasil dekat dengan nilai teori dan sangat presisi. Selisih kecil dapat berasal dari keterbatasan ketelitian alat ukur.",
    fair: "Hasil masih dapat diterima. Periksa kemungkinan galat sistematis atau kesalahan pembacaan dalam pembahasan.",
    poor: "Hasil melenceng jauh dari nilai teori. Ulangi pengambilan data dan periksa kembali alat serta kalibrasinya."
  };
  const feedback = state.elasticityExperimentFeedback || EXPERIMENT_FEEDBACK[analysis.quality][0];
  const detailRows = records.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${record.loadPhase === "unloading" ? "Pengurangan" : "Penambahan"}</td>
      <td>${formatMeasurement(record.massKg)} kg</td>
      <td>${formatMeasurement(record.weightN)} N</td>
      <td>${formatMeasurement(record.scaleShiftM)} m</td>
      <td>${formatMeasurement(record.deflectionM)} m</td>
      <td>${formatMeasurement(record.elasticModulusPa)} Pa</td>
      <td>${formatMeasurement(viscosityDeviationPercent(record.elasticModulusPa, state.elasticityTheoryPa))}%</td>
    </tr>`).join("");

  return `
    <section class="screen experiment-summary-screen">
      <div class="content-pad experiment-summary-content">
        <article class="experiment-feedback-card is-${analysis.quality}" role="status">
          <p class="eyebrow">HASIL EKSPERIMEN</p>
          <h1>${escapeHtml(feedback)}</h1>
        </article>

        <section class="experiment-summary-card" aria-labelledby="elasticity-summary-title">
          <div class="experiment-summary-heading">
            <div>
              <p class="eyebrow">KATEGORI HASIL · ${qualityLabels[analysis.quality]}</p>
              <h2 id="elasticity-summary-title">Eksperimen Elastisitas</h2>
            </div>
            <span class="result-correction-badge">${records.length} percobaan</span>
          </div>
          <p class="experiment-summary-note">Galat relatif = |rata-rata E yang diperoleh − E teori| ÷ E teori × 100%. Bagus: &lt;5%; kurang bagus: 5–10%; jelek: &gt;10%.</p>
          <p class="experiment-quality-explanation">${qualityDescriptions[analysis.quality]}</p>
          <div class="experiment-summary-metrics">
            <article class="experiment-summary-metric">
              <span>Rata-rata modulus elastisitas</span>
              <strong>${formatMeasurement(averageModulus)} <small>Pa</small></strong>
              <span>${formatMeasurement(averageModulus / 1e9)} GPa</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Modulus elastisitas teori</span>
              <strong>${formatMeasurement(state.elasticityTheoryPa)} <small>Pa</small></strong>
              <span>${formatMeasurement(state.elasticityTheoryPa / 1e9)} GPa</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Rentang modulus elastisitas</span>
              <strong>${formatMeasurement(minimumModulus)}–${formatMeasurement(maximumModulus)} <small>Pa</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Kesalahan relatif</span>
              <strong>${formatMeasurement(analysis.errorPercent)}<small>%</small></strong>
            </article>
          </div>
          <p class="experiment-summary-note">
            |${formatMeasurement(averageModulus)} − ${formatMeasurement(state.elasticityTheoryPa)}| ÷
            ${formatMeasurement(state.elasticityTheoryPa)} × 100% = ${formatMeasurement(analysis.errorPercent)}%.
          </p>
        </section>

        <section class="experiment-summary-table-section" aria-labelledby="elasticity-summary-table-title">
          <h2 id="elasticity-summary-table-title">Rincian hasil tiap percobaan</h2>
          <div class="experiment-summary-table-scroll">
            <table class="experiment-summary-table">
              <thead>
                <tr>
                  <th scope="col">Percobaan</th>
                  <th scope="col">Fase</th>
                  <th scope="col">Massa (kg)</th>
                  <th scope="col">Gaya (N)</th>
                  <th scope="col">ΔS (m)</th>
                  <th scope="col">y (m)</th>
                  <th scope="col">E (Pa)</th>
                  <th scope="col">Galat (%)</th>
                </tr>
              </thead>
              <tbody>${detailRows}</tbody>
            </table>
          </div>
        </section>

        <div class="experiment-summary-actions">
          <button class="primary-button" type="button" data-action="back-to-elasticity-data">Kembali ke eksperimen</button>
        </div>
      </div>
    </section>`;
}

function renderViscosityDataForm() {
  const tableRows = renderViscosityTableRows();
  const canFinishExperiment = state.viscosityRecords.length > 0 && state.viscosityTheoryPaS !== null;

  return `
    <div class="content-pad viscosity-data-content">
      <form class="viscosity-form" data-form="viscosity-data">
        <fieldset class="data-form-section">
          <legend><span class="data-section-badge">A</span><span>Parameter Fluida</span></legend>
          <div class="form-field">
            <label for="fluid-type">Jenis Cairan</label>
            <select id="fluid-type" name="fluidType" data-density-preset="fluid" required>
              ${FLUID_PRESETS.map((preset) => `
                <option value="${preset.value}" ${preset.value === "glycerin" ? "selected" : ""}>${preset.label}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="fluid-density">Rapat Massa Fluida (ρ<sub>f</sub>)</label>
            <div class="density-input-row">
              <input id="fluid-density" name="fluidDensity" data-density-input="fluid" data-viscosity-number type="number" min="0.000001" step="any" value="1260.00" required aria-describedby="fluid-density-help" />
              <select name="fluidDensityUnit" data-density-unit="fluid" data-last-unit="kg/m3" aria-label="Satuan rapat massa fluida">
                <option value="kg/m3" selected>kg/m³</option>
                <option value="g/cm3">g/cm³</option>
              </select>
            </div>
            <small id="fluid-density-help">Nilai awal referensi, dapat disesuaikan.</small>
          </div>
          <div class="form-field">
            <label for="fluid-temperature">Suhu Fluida (T)</label>
            <div class="input-with-unit">
              <input id="fluid-temperature" name="temperatureC" data-viscosity-number type="number" step="any" required />
              <span>°C</span>
            </div>
          </div>
        </fieldset>

        <fieldset class="data-form-section">
          <legend><span class="data-section-badge">B</span><span>Parameter Bola</span></legend>
          <div class="form-field">
            <label for="ball-material">Bahan Bola</label>
            <select id="ball-material" name="ballMaterial" data-density-preset="ball" required>
              ${BALL_PRESETS.map((preset) => `
                <option value="${preset.value}" ${preset.value === "steel" ? "selected" : ""}>${preset.label}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="ball-density">Rapat Massa Bola (ρ<sub>b</sub>)</label>
            <div class="density-input-row">
              <input id="ball-density" name="ballDensity" data-density-input="ball" data-viscosity-number type="number" min="0.000001" step="any" value="7850.00" required aria-describedby="ball-density-help" />
              <select name="ballDensityUnit" data-density-unit="ball" data-last-unit="kg/m3" aria-label="Satuan rapat massa bola">
                <option value="kg/m3" selected>kg/m³</option>
                <option value="g/cm3">g/cm³</option>
              </select>
            </div>
            <small id="ball-density-help">Nilai awal referensi, dapat disesuaikan.</small>
          </div>
          <div class="form-field">
            <label for="ball-diameter">Diameter Bola (d)</label>
            <div class="input-with-unit">
              <input id="ball-diameter" name="ballDiameterMm" data-viscosity-number type="number" min="0.000001" step="any" required />
              <span>mm</span>
            </div>
          </div>
        </fieldset>

        <fieldset class="data-form-section">
          <legend><span class="data-section-badge">C</span><span>Parameter Tabung dan Data Pengukuran</span></legend>
          <div class="form-field">
            <label for="tube-diameter">Diameter Dalam Tabung (D)</label>
            <div class="input-with-unit">
              <input id="tube-diameter" name="tubeDiameterCm" data-viscosity-number type="number" min="0.000001" step="any" required />
              <span>cm</span>
            </div>
          </div>
          <label class="checkbox-field">
            <input name="wallCorrection" type="checkbox" />
            <span>Gunakan Faktor Koreksi Dinding Tabung (Ladenburg)</span>
          </label>
          <div class="form-field">
            <label for="travel-distance">Jarak Tempuh (h)</label>
            <div class="input-with-unit">
              <input id="travel-distance" name="distanceCm" data-viscosity-number type="number" min="0.000001" step="any" required />
              <span>cm</span>
            </div>
          </div>
          <div class="form-field">
            <label for="fall-time">Waktu Jatuh (t)</label>
            <div class="input-with-unit">
              <input id="fall-time" name="fallTimeS" data-viscosity-number type="number" min="0.000001" step="any" required />
              <span>s</span>
            </div>
          </div>
          <div class="form-field">
            <label for="gravity">Percepatan Gravitasi (g)</label>
            <select id="gravity" name="gravityMPerS2" required>
              <option value="9.80" selected>9,80 m/s²</option>
              <option value="10.00">10,00 m/s²</option>
            </select>
          </div>
        </fieldset>

        <div class="viscosity-feedback" data-viscosity-feedback role="alert" hidden></div>
        <p class="viscosity-precision-guidance">Input angka boleh berupa bilangan bulat atau desimal dengan maksimal 2 angka di belakang koma. Contoh: 2 atau 2,35.</p>
        <button class="primary-button" type="submit">Hitung &amp; Simpan ke Tabel</button>
      </form>

      <section class="card viscosity-theory-card" aria-labelledby="viscosity-theory-label">
        <div>
          <label id="viscosity-theory-label" for="viscosity-theory">Nilai η teori</label>
          <p>Masukkan nilai acuan dari literatur atau sumber praktikum dalam Pa·s.</p>
        </div>
        <div class="input-with-unit">
          <input id="viscosity-theory" data-viscosity-theory data-viscosity-number type="number" min="0.000001" step="any"
            value="${state.viscosityTheoryPaS ?? ""}" aria-describedby="viscosity-theory-help viscosity-theory-error" />
          <span>Pa·s</span>
        </div>
        <small id="viscosity-theory-help">Masukkan bilangan bulat atau desimal dengan maksimal 2 angka di belakang koma. Galat relatif memakai rata-rata η yang diperoleh terhadap nilai ini.</small>
        <small id="viscosity-theory-error" data-viscosity-theory-error hidden></small>
      </section>

      <div class="viscosity-result-container" data-viscosity-result>
        ${renderViscosityResultCard(state.viscosityRecords[state.viscosityRecords.length - 1])}
      </div>

      <section class="viscosity-table-section" aria-labelledby="viscosity-table-title">
        <div class="viscosity-table-heading">
          <div>
            <h2 id="viscosity-table-title">Tabel Riwayat Percobaan</h2>
            <p class="table-scroll-hint">Geser tabel ke samping untuk melihat semua parameter.</p>
          </div>
          <div class="table-management">
            <button class="secondary-button" type="button" data-action="reset-viscosity-records" ${state.viscosityRecords.length ? "" : "disabled"}>
              Reset Data
            </button>
            <button class="primary-button" type="button" data-action="export-viscosity-xlsx" ${state.viscosityRecords.length ? "" : "disabled"}>
              Export ke Excel (.xlsx)
            </button>
          </div>
        </div>
        <div class="viscosity-table-scroll">
          <table class="viscosity-table">
            <thead>
              <tr>
                <th scope="col">Nomor Percobaan</th>
                <th scope="col">Fluida</th>
                <th scope="col">ρ<sub>f</sub> (kg/m³)</th>
                <th scope="col">T (°C)</th>
                <th scope="col">Bola</th>
                <th scope="col">ρ<sub>b</sub> (kg/m³)</th>
                <th scope="col">d (mm)</th>
                <th scope="col">D (cm)</th>
                <th scope="col">h (cm)</th>
                <th scope="col">t (s)</th>
                <th scope="col">g (m/s²)</th>
                <th scope="col">r (m)</th>
                <th scope="col">r² (m²)</th>
                <th scope="col">v (m/s)</th>
                <th scope="col">η standar (Pa·s)</th>
                <th scope="col">η koreksi (Pa·s)</th>
                <th scope="col">Aksi</th>
              </tr>
            </thead>
            <tbody data-viscosity-table-body>${tableRows}</tbody>
          </table>
        </div>
      </section>

      <section class="viscosity-chart-section" aria-labelledby="viscosity-chart-title">
        <h2 id="viscosity-chart-title">Panel Grafik Interaktif</h2>
        <p>Grafik diperbarui otomatis setiap kali riwayat percobaan berubah.</p>
        <div class="viscosity-chart-grid">
          <article class="viscosity-chart-card">
            <h3>1. Jarak Tempuh (h) terhadap Waktu (t)</h3>
            <p>Digunakan untuk mengamati kelinieran kecepatan terminal.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-chart-status="distance-time">Grafik akan tampil setelah data percobaan disimpan.</p>
              <canvas data-viscosity-chart="distance-time" aria-label="Jarak tempuh terhadap waktu" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>2. Kecepatan Terminal (v) terhadap r²</h3>
            <p>Slope regresi dan viskositas grafik dihitung per kondisi pengukuran.</p>
            <div class="regression-summary" data-regression-summary>${renderRegressionSummary()}</div>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-chart-status="velocity-radius">Grafik akan tampil setelah data percobaan disimpan.</p>
              <canvas data-viscosity-chart="velocity-radius" aria-label="Kecepatan terminal terhadap kuadrat jari-jari bola" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>3. Kecepatan Terminal (v) terhadap Selisih Rapat Massa</h3>
            <p>Selisih rapat massa dihitung sebagai ρ<sub>b</sub> − ρ<sub>f</sub>.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-chart-status="velocity-density">Grafik akan tampil setelah data percobaan disimpan.</p>
              <canvas data-viscosity-chart="velocity-density" aria-label="Kecepatan terminal terhadap selisih rapat massa" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>4. Koefisien Viskositas (η) terhadap Suhu (T)</h3>
            <p>Menampilkan viskositas standar dan nilai terkoreksi jika tersedia.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-chart-status="viscosity-temperature">Grafik akan tampil setelah data percobaan disimpan.</p>
              <canvas data-viscosity-chart="viscosity-temperature" aria-label="Koefisien viskositas terhadap suhu fluida" role="img" hidden></canvas>
            </div>
          </article>
        </div>
      </section>
      <div class="viscosity-finish-actions">
        <p ${canFinishExperiment ? "hidden" : ""}>Masukkan η teori dan simpan minimal satu percobaan untuk melihat ringkasan.</p>
        <button class="primary-button" type="button" data-action="finish-viscosity-experiment" ${canFinishExperiment ? "" : "disabled"}>
          Selesai
        </button>
      </div>
    </div>`;
}

function renderElasticityDataForm() {
    const latestRecord = state.elasticityRecords[state.elasticityRecords.length - 1];
    const canFinishExperiment = state.elasticityRecords.length > 0 && state.elasticityTheoryPa !== null;
    return `
      <div class="content-pad viscosity-data-content">
        <form class="viscosity-form" data-form="elasticity-data">
          <fieldset class="data-form-section">
            <legend>A. Dimensi &amp; konstanta</legend>
              <label class="form-field" for="elasticity-span-length">
                <span>Jarak tumpuan batang (L)</span>
                <span class="input-with-unit">
                  <input id="elasticity-span-length" name="spanLengthM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="spanLengthMUnit" data-elasticity-unit="spanLengthM" data-unit-kind="length" aria-label="Satuan jarak tumpuan">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-width">
                <span>Lebar penampang (b)</span>
                <span class="input-with-unit">
                  <input id="elasticity-width" name="widthM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="widthMUnit" data-elasticity-unit="widthM" data-unit-kind="length" aria-label="Satuan lebar penampang">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-thickness">
                <span>Tebal/tinggi penampang (d)</span>
                <span class="input-with-unit">
                  <input id="elasticity-thickness" name="thicknessM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="thicknessMUnit" data-elasticity-unit="thicknessM" data-unit-kind="length" aria-label="Satuan tebal penampang">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-mirror-distance">
                <span>Jarak cermin ke skala (D)</span>
                <span class="input-with-unit">
                  <input id="elasticity-mirror-distance" name="mirrorDistanceM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="mirrorDistanceMUnit" data-elasticity-unit="mirrorDistanceM" data-unit-kind="length" aria-label="Satuan jarak cermin ke skala">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-lever-arm">
                <span>Panjang lengan tuas optik (r)</span>
                <span class="input-with-unit">
                  <input id="elasticity-lever-arm" name="leverArmM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="leverArmMUnit" data-elasticity-unit="leverArmM" data-unit-kind="length" aria-label="Satuan panjang lengan tuas">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-gravity">
                <span>Percepatan gravitasi (g)</span>
                <select id="elasticity-gravity" name="gravityMPerS2" required>
                  <option value="9.80" selected>9,80 m/s²</option>
                  <option value="10.00">10,00 m/s²</option>
                </select>
              </label>
          </fieldset>

          <fieldset class="data-form-section">
            <legend>B. Data pengamatan</legend>
              <label class="form-field" for="elasticity-mass">
                <span>Massa beban (m)</span>
                <span class="input-with-unit">
                  <input id="elasticity-mass" name="massKg" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="massKgUnit" data-elasticity-unit="massKg" data-unit-kind="mass" aria-label="Satuan massa beban">
                    <option value="kg" selected>kg</option><option value="g">g</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-scale-start">
                <span>Skala awal teropong (S₀)</span>
                <span class="input-with-unit">
                  <input id="elasticity-scale-start" name="initialScaleM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="initialScaleMUnit" data-elasticity-unit="initialScaleM" data-unit-kind="length" aria-label="Satuan skala awal">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-scale-end">
                <span>Skala akhir teropong (S₁)</span>
                <span class="input-with-unit">
                  <input id="elasticity-scale-end" name="finalScaleM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="finalScaleMUnit" data-elasticity-unit="finalScaleM" data-unit-kind="length" aria-label="Satuan skala akhir">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
          </fieldset>

          <p class="viscosity-precision-guidance">Pilih satuan sebelum mengisi. Nilai akan dikonversi ke SI saat dihitung. Input menerima bilangan bulat atau koma/titik desimal dengan maksimal 2 angka di belakangnya. Fase pembebanan terdeteksi otomatis dari perubahan massa; data pertama dianggap sebagai penambahan beban dan massa yang sama mengikuti fase sebelumnya.</p>
          <div class="viscosity-feedback" data-elasticity-feedback role="status" aria-live="polite" hidden></div>
          <button class="primary-button" type="submit">Hitung &amp; Simpan Data</button>
        </form>

        <section class="card viscosity-theory-card" aria-labelledby="elasticity-theory-label">
          <div>
            <label id="elasticity-theory-label" for="elasticity-theory">Nilai E teori</label>
            <p>Masukkan modulus Young acuan dari literatur atau sumber praktikum dalam GPa.</p>
          </div>
          <div class="input-with-unit">
            <input id="elasticity-theory" data-elasticity-theory type="text" inputmode="decimal" autocomplete="off"
              value="${state.elasticityTheoryPa === null ? "" : state.elasticityTheoryPa / 1e9}"
              aria-describedby="elasticity-theory-help elasticity-theory-error">
            <span>GPa</span>
          </div>
          <small id="elasticity-theory-help">Bilangan bulat atau 1–2 angka desimal; koma dan titik diterima.</small>
          <small id="elasticity-theory-error" data-elasticity-theory-error hidden></small>
        </section>

        <section class="viscosity-result-container" data-elasticity-result aria-live="polite">
          ${renderElasticityResultCard(latestRecord)}
        </section>

        <section class="viscosity-table-section" aria-labelledby="elasticity-table-title">
          <div class="viscosity-table-heading">
            <div>
              <p class="eyebrow">RIWAYAT PENGUKURAN</p>
              <h2 id="elasticity-table-title">Data Elastisitas</h2>
            </div>
            <div class="table-management">
              <button class="secondary-button" type="button" data-action="reset-elasticity-records" ${state.elasticityRecords.length ? "" : "disabled"}>
                Hapus Semua
              </button>
              <button class="primary-button" type="button" data-action="export-elasticity-xlsx" ${state.elasticityRecords.length ? "" : "disabled"}>
                Export ke Excel (.xlsx)
              </button>
            </div>
          </div>
          <div class="viscosity-table-scroll">
            <table class="viscosity-table">
              <thead>
                <tr>
                  <th>No.</th><th>Fase</th><th>L (m)</th><th>b (m)</th><th>d (m)</th><th>D (m)</th><th>r (m)</th><th>g (m/s²)</th>
                  <th>m (kg)</th><th>S₀ (m)</th><th>S₁ (m)</th><th>F (N)</th><th>ΔS (m)</th><th>y (m)</th><th>E (Pa)</th><th>E (GPa)</th><th>Aksi</th>
                </tr>
              </thead>
              <tbody data-elasticity-table-body>${renderElasticityTableRows()}</tbody>
            </table>
          </div>
        </section>

        <section class="viscosity-chart-section" aria-labelledby="elasticity-chart-title">
          <h2 id="elasticity-chart-title">Grafik Elastisitas</h2>
          <p>Grafik diperbarui otomatis dari riwayat pengukuran. Data dikelompokkan berdasarkan parameter yang harus tetap.</p>
          <div class="viscosity-chart-grid">
            <article class="viscosity-chart-card">
              <h3>1. Lendutan Batang (y) terhadap Gaya Beban (F)</h3>
              <p>Gradien y terhadap F digunakan untuk memperoleh E jika L, b, dan d tetap.</p>
              <div class="regression-summary" data-elasticity-chart-summary="force-deflection">Tambahkan minimal dua data dengan gaya berbeda untuk menghitung E dari gradien.</div>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="force-deflection">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="force-deflection" aria-label="Lendutan batang terhadap gaya beban" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>2. Pergeseran Skala (ΔS) terhadap Massa Beban (m)</h3>
              <p>Gradien ΔS terhadap m digunakan untuk menghitung E langsung dari pengukuran skala.</p>
              <div class="regression-summary" data-elasticity-chart-summary="scale-mass">Tambahkan minimal dua data dengan massa berbeda pada kondisi yang sama.</div>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="scale-mass">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="scale-mass" aria-label="Pergeseran skala terhadap massa beban" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>3. Pembacaan Skala (S₁) terhadap Massa (m)</h3>
              <p>Membandingkan pembacaan akhir saat penambahan dan pengurangan beban untuk melihat histeresis.</p>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="loading-unloading">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="loading-unloading" aria-label="Pembacaan skala terhadap massa saat penambahan dan pengurangan beban" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>4. Lendutan (y) terhadap Panjang Tumpuan Pangkat Tiga (L³)</h3>
              <p>Untuk membandingkan percobaan dengan b, d, dan F yang sama.</p>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="span-cubed">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="span-cubed" aria-label="Lendutan terhadap panjang tumpuan pangkat tiga" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>5. Lendutan (y) terhadap Kebalikan Tebal Pangkat Tiga (1/d³)</h3>
              <p>Untuk membandingkan percobaan dengan F, L, dan b yang sama.</p>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="inverse-thickness-cubed">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="inverse-thickness-cubed" aria-label="Lendutan terhadap kebalikan tebal pangkat tiga" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>6. Lendutan (y) terhadap Kebalikan Lebar (1/b)</h3>
              <p>Untuk membandingkan percobaan dengan F, L, dan d yang sama.</p>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="inverse-width">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="inverse-width" aria-label="Lendutan terhadap kebalikan lebar penampang" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>7. Tegangan (σ) terhadap Regangan (ε)</h3>
              <p>Menggunakan model balok ditumpu dua titik dengan beban di tengah; gradien garis elastis adalah E.</p>
              <div class="regression-summary" data-elasticity-chart-summary="stress-strain">Tambahkan minimal dua pengukuran untuk menghitung gradien σ terhadap ε.</div>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="stress-strain">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="stress-strain" aria-label="Tegangan terhadap regangan" role="img" hidden></canvas>
              </div>
            </article>
          </div>
        </section>

        <div class="viscosity-finish-actions">
          <p data-elasticity-finish-hint ${canFinishExperiment ? "hidden" : ""}>Masukkan E teori dan simpan minimal satu percobaan untuk melihat ringkasan.</p>
          <button class="primary-button" type="button" data-action="finish-elasticity-experiment" ${canFinishExperiment ? "" : "disabled"}>
            Selesai
          </button>
        </div>
      </div>`;
}

function renderViscosityResultCard(record) {
  if (!record) {
    return `
      <article class="card viscosity-result-card is-empty">
        <p class="eyebrow">KARTU HASIL UTAMA</p>
        <h2>Belum ada hasil perhitungan</h2>
        <p>Isi parameter dan simpan percobaan untuk melihat hasil serta langkah perhitungannya.</p>
      </article>`;
  }

  const densityDifference = record.ballDensityKgM3 - record.fluidDensityKgM3;
  const diameterM = record.ballDiameterMm / 1000;
  const tubeDiameterM = record.tubeDiameterCm / 100;
  const distanceM = record.distanceCm / 100;
  const viscosityPoise = record.viscosityPaS * 10;
  const correctedPoise = record.correctedViscosityPaS === null
    ? null
    : record.correctedViscosityPaS * 10;
  const correctionFactor = 1 + 2.4 * (diameterM / tubeDiameterM);
  const steps = [
    `Konversi SI: d = ${formatMeasurement(record.ballDiameterMm)} mm ÷ 1000 = ${formatMeasurement(diameterM)} m; D = ${formatMeasurement(record.tubeDiameterCm)} cm ÷ 100 = ${formatMeasurement(tubeDiameterM)} m; h = ${formatMeasurement(record.distanceCm)} cm ÷ 100 = ${formatMeasurement(distanceM)} m.`,
    `Jari-jari: r = d ÷ 2 = ${formatMeasurement(diameterM)} ÷ 2 = ${formatMeasurement(record.radiusM)} m.`,
    `Kuadrat jari-jari: r² = (${formatMeasurement(record.radiusM)})² = ${formatMeasurement(record.radiusSquaredM2)} m².`,
    `Kecepatan terminal: v = h ÷ t = ${formatMeasurement(distanceM)} ÷ ${formatMeasurement(record.fallTimeS)} = ${formatMeasurement(record.terminalVelocityMPerS)} m/s.`,
    `Selisih rapat massa: ρb − ρf = ${formatMeasurement(record.ballDensityKgM3)} − ${formatMeasurement(record.fluidDensityKgM3)} = ${formatMeasurement(densityDifference)} kg/m³.`,
    `Viskositas standar: η = [2 × r² × g × (ρb − ρf)] ÷ (9 × v) = ${formatMeasurement(record.viscosityPaS)} Pa·s = ${formatMeasurement(viscosityPoise)} P.`
  ];
  if (record.correctedViscosityPaS !== null) {
    steps.push(
      `Faktor Ladenburg = 1 + 2,4 × (d ÷ D) = ${formatMeasurement(correctionFactor)}.`,
      `Viskositas terkoreksi: ηkoreksi = η ÷ Faktor Ladenburg = ${formatMeasurement(record.correctedViscosityPaS)} Pa·s = ${formatMeasurement(correctedPoise)} P.`
    );
  } else {
    steps.push("Viskositas terkoreksi tidak dihitung karena koreksi dinding tabung tidak diaktifkan.");
  }

  return `
    <article class="card viscosity-result-card">
      <div class="result-card-heading">
        <div>
          <p class="eyebrow">KARTU HASIL UTAMA</p>
          <h2>Hasil Percobaan ${state.viscosityRecords.length}</h2>
        </div>
        <span class="result-correction-badge">${record.wallCorrection ? "Koreksi Ladenburg" : "Tanpa koreksi"}</span>
      </div>
      <div class="viscosity-result-metrics">
        <div class="viscosity-result-metric">
          <span>Kecepatan Terminal (v)</span>
          <strong>${formatMeasurement(record.terminalVelocityMPerS)} <small>m/s</small></strong>
        </div>
        <div class="viscosity-result-metric">
          <span>Viskositas Standar (η)</span>
          <strong>${formatMeasurement(record.viscosityPaS)} <small>Pa·s</small></strong>
          <small>${formatMeasurement(viscosityPoise)} P</small>
        </div>
        <div class="viscosity-result-metric">
          <span>Viskositas Terkoreksi</span>
          ${record.correctedViscosityPaS === null
    ? '<strong>Belum dihitung</strong><small>Aktifkan koreksi Ladenburg pada formulir.</small>'
    : `<strong>${formatMeasurement(record.correctedViscosityPaS)} <small>Pa·s</small></strong><small>${formatMeasurement(correctedPoise)} P</small>`}
        </div>
      </div>
      <details class="calculation-details" open>
        <summary>Rincian rumus dan langkah perhitungan</summary>
        <ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
        <p>Konversi satuan: 1 Pa·s = 10 P (Poise).</p>
      </details>
    </article>`;
}

function formatMeasurement(value) {
  return new Intl.NumberFormat("id-ID", { maximumSignificantDigits: 6 }).format(value);
}

function formatChartNumber(value) {
  if (!Number.isFinite(value) || value === 0 || (Math.abs(value) >= 1e-3 && Math.abs(value) < 1e6)) {
    return formatMeasurement(value);
  }

  const [mantissa, exponentText] = value.toExponential(5).split("e");
  const exponent = Number(exponentText);
  const exponentSuperscript = String(exponent).replace(/[0-9-]/g, (character) => ({
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
    "-": "⁻"
  })[character]);
  return `${formatMeasurement(Number(mantissa))}×10${exponentSuperscript}`;
}

function linearRegression(points) {
  if (points.length < 2) return null;
  const meanX = points.reduce((total, point) => total + point.x, 0) / points.length;
  const meanY = points.reduce((total, point) => total + point.y, 0) / points.length;
  const varianceX = points.reduce((total, point) => total + (point.x - meanX) ** 2, 0);
  if (varianceX === 0) return null;
  const covariance = points.reduce((total, point) => total + (point.x - meanX) * (point.y - meanY), 0);
  const slope = covariance / varianceX;
  const intercept = meanY - slope * meanX;
  const totalVariation = points.reduce((total, point) => total + (point.y - meanY) ** 2, 0);
  const residualVariation = points.reduce(
    (total, point) => total + (point.y - (slope * point.x + intercept)) ** 2,
    0
  );
  return {
    slope,
    intercept,
    rSquared: totalVariation === 0
      ? (residualVariation === 0 ? 1 : 0)
      : Math.max(0, 1 - residualVariation / totalVariation),
    minX: points.reduce((minimum, point) => Math.min(minimum, point.x), Infinity),
    maxX: points.reduce((maximum, point) => Math.max(maximum, point.x), -Infinity)
  };
}

function electronDiffractionAnalysis(records) {
  const average = (values) => values.length
    ? values.reduce((total, value) => total + value, 0) / values.length
    : null;
  const averageInnerNm = average(records.map((record) => record.latticeSpacingInnerNm));
  const averageOuterNm = average(records.map((record) => record.latticeSpacingOuterNm));
  const innerErrorPercent = averageInnerNm === null
    ? null
    : Math.abs(averageInnerNm - INNER_LATTICE_REFERENCE_NM) / INNER_LATTICE_REFERENCE_NM * 100;
  const outerErrorPercent = averageOuterNm === null
    ? null
    : Math.abs(averageOuterNm - OUTER_LATTICE_REFERENCE_NM) / OUTER_LATTICE_REFERENCE_NM * 100;
  const errorPercent = innerErrorPercent === null || outerErrorPercent === null
    ? null
    : Math.max(innerErrorPercent, outerErrorPercent);
  const quality = errorPercent === null
    ? null
    : errorPercent < 5
      ? "good"
      : errorPercent <= 10
        ? "fair"
        : "poor";
  const innerPoints = records.map((record) => ({
    x: record.inverseSqrtVoltageVMinusHalf,
    y: record.innerDiameterMm
  }));
  const outerPoints = records.map((record) => ({
    x: record.inverseSqrtVoltageVMinusHalf,
    y: record.outerDiameterMm
  }));
  const innerRegression = linearRegression(innerPoints);
  const outerRegression = linearRegression(outerPoints);
  const hasRegression = Boolean(innerRegression && outerRegression);
  const supportsHypothesis = hasRegression
    && innerRegression.slope > 0
    && outerRegression.slope > 0
    && innerRegression.rSquared >= 0.9
    && outerRegression.rSquared >= 0.9
    && innerErrorPercent <= 10
    && outerErrorPercent <= 10;

  let conclusion = "Tambahkan data pengukuran untuk menghitung jarak kisi dan mengevaluasi hipotesis.";
  if (records.length && !hasRegression) {
    conclusion = "Rata-rata jarak kisi sudah dihitung. Tambahkan pengukuran pada minimal dua tegangan berbeda untuk memperoleh slope dan menguji hubungan diameter dengan 1/√V.";
  } else if (hasRegression && supportsHypothesis) {
    conclusion = "Data mendukung hipotesis de Broglie: diameter cincin meningkat secara linear terhadap 1/√V, dan kedua jarak kisi rata-rata mendekati nilai referensi (galat ≤10%, R² ≥0,90).";
  } else if (hasRegression) {
    conclusion = "Data belum cukup mendukung hipotesis berdasarkan kriteria yang ditetapkan (galat tiap kisi ≤10%, slope positif, dan R² tiap regresi ≥0,90). Periksa pengukuran dan parameter alat.";
  }

  const regressionSummary = hasRegression
    ? `D₁: slope ${formatMeasurement(innerRegression.slope)} mm·V⁰·⁵, R² ${formatMeasurement(innerRegression.rSquared)} · D₂: slope ${formatMeasurement(outerRegression.slope)} mm·V⁰·⁵, R² ${formatMeasurement(outerRegression.rSquared)}.`
    : "Tambahkan minimal dua tegangan berbeda untuk menghitung slope regresi.";

  return {
    quality,
    errorPercent,
    averageInnerNm,
    averageOuterNm,
    innerErrorPercent,
    outerErrorPercent,
    innerRegression,
    outerRegression,
    conclusion,
    regressionSummary
  };
}

function pendulumMean(values) {
  return values.length
    ? values.reduce((total, value) => total + value, 0) / values.length
    : null;
}

function pendulumControlGroups(records, mode, fixedFields) {
  const grouped = new Map();
  records.filter((record) => record.variationMode === mode).forEach((record) => {
    const key = fixedFields.map((field) => record[field]).join("|");
    if (!grouped.has(key)) {
      grouped.set(key, {
        records: [],
        referenceGravityMPerS2: record.referenceGravityMPerS2,
        lengthM: record.lengthM,
        massKg: record.massKg,
        initialAngleDeg: record.initialAngleDeg
      });
    }
    grouped.get(key).records.push(record);
  });
  return Array.from(grouped.values());
}

function pendulumControlAssessments(records) {
  const massGroups = pendulumControlGroups(
    records,
    "mass",
    ["lengthM", "initialAngleDeg", "referenceGravityMPerS2"]
  ).map((group) => {
    const periods = group.records.map((record) => record.periodS);
    const masses = group.records.map((record) => record.massKg);
    const meanPeriod = pendulumMean(periods);
    const spreadPercent = meanPeriod
      ? (Math.max(...periods) - Math.min(...periods)) / meanPeriod * 100
      : null;
    return {
      ...group,
      meanPeriod,
      spreadPercent,
      hasMassVariation: new Set(masses).size >= 2,
      independent: spreadPercent !== null && spreadPercent <= 5
    };
  }).filter((group) => group.hasMassVariation);
  const angleGroups = pendulumControlGroups(
    records,
    "angle",
    ["lengthM", "massKg", "referenceGravityMPerS2"]
  ).map((group) => {
    const smallPeriods = group.records
      .filter((record) => record.initialAngleDeg < 15)
      .map((record) => record.periodS);
    const largePeriods = group.records
      .filter((record) => record.initialAngleDeg >= 15)
      .map((record) => record.periodS);
    const smallMean = pendulumMean(smallPeriods);
    const largeMean = pendulumMean(largePeriods);
    const increasePercent = smallMean && largeMean !== null
      ? (largeMean - smallMean) / smallMean * 100
      : null;
    return {
      ...group,
      smallMean,
      largeMean,
      increasePercent,
      crossesThreshold: smallMean !== null && largeMean !== null,
      risesAboveThreshold: increasePercent !== null && increasePercent > 1
    };
  });
  const angleComparisons = angleGroups.filter((group) => group.crossesThreshold);
  let massConclusion = "Belum ada data mode massa untuk menguji independensi periode.";
  if (massGroups.length) {
    const allIndependent = massGroups.every((group) => group.independent);
    massConclusion = allIndependent
      ? `Periode relatif tidak dipengaruhi massa pada kondisi terkontrol (rentang T tiap kelompok ≤5%; ${massGroups.length} kelompok).`
      : `Independensi massa belum terdukung: sedikitnya satu kelompok memiliki rentang T >5%. Periksa pengulangan waktu dan parameter kontrol.`;
  } else if (records.some((record) => record.variationMode === "mass")) {
    massConclusion = "Tambahkan sedikitnya dua massa berbeda pada L dan θ yang sama untuk menguji independensi massa.";
  }

  let angleConclusion = "Belum ada data mode sudut untuk menguji batas sudut kecil.";
  if (angleComparisons.length) {
    const allRise = angleComparisons.every((group) => group.risesAboveThreshold);
    angleConclusion = allRise
      ? "Periode meningkat pada pengukuran ≥15° dibanding <15°, sesuai batas pendekatan sudut kecil. "
        + `Kenaikan rata-rata ${formatMeasurement(pendulumMean(angleComparisons.map((group) => group.increasePercent)))}%.`
      : "Kenaikan periode di atas 15° belum tampak konsisten. Periksa kondisi kontrol dan ketelitian pengukuran.";
  } else {
    const angleRecords = records.filter((record) => record.variationMode === "angle");
    if (angleRecords.length) {
      const hasSmall = angleRecords.some((record) => record.initialAngleDeg < 15);
      const hasLarge = angleRecords.some((record) => record.initialAngleDeg >= 15);
      angleConclusion = hasSmall && !hasLarge
        ? "Seluruh data masih di bawah 15°; tambahkan pengukuran ≥15° untuk membandingkan kedua daerah sudut."
        : !hasSmall && hasLarge
          ? "Data berada pada ≥15°; tambahkan pengukuran di bawah 15° sebagai pembanding batas sudut kecil."
          : "Tambahkan variasi sudut pada L dan massa yang sama untuk membandingkan T di bawah dan di atas 15°.";
    }
  }
  return { massGroups, angleGroups, massConclusion, angleConclusion };
}

function analyzePendulumExperiment(records) {
  const lengthRecords = records.filter((record) => record.variationMode === "length");
  const lengthPoints = lengthRecords.map((record) => ({
    x: record.lengthM,
    y: record.periodSquaredS2
  }));
  const regression = linearRegression(lengthPoints);
  const slope = regression && regression.slope > 0 ? regression.slope : null;
  const gravityFromGraphMPerS2 = slope ? 4 * Math.PI ** 2 / slope : null;
  const averageGravityMPerS2 = pendulumMean(
    records.map((record) => record.experimentalGravityMPerS2)
  );
  const gravityUncertaintyMPerS2 = records.length > 1
    ? Math.sqrt(records.reduce(
      (total, record) => total + (record.experimentalGravityMPerS2 - averageGravityMPerS2) ** 2,
      0
    ) / (records.length - 1)) / Math.sqrt(records.length)
    : null;
  const referenceGravityMPerS2 = pendulumMean(
    records.map((record) => record.referenceGravityMPerS2)
  );
  const errorPercent = gravityFromGraphMPerS2 !== null && referenceGravityMPerS2
    ? Math.abs(gravityFromGraphMPerS2 - referenceGravityMPerS2) / referenceGravityMPerS2 * 100
    : null;
  const quality = errorPercent === null
    ? null
    : errorPercent < 5
      ? "good"
      : errorPercent <= 10
        ? "fair"
        : "poor";
  const controls = pendulumControlAssessments(records);
  const latestRecord = records[records.length - 1] || null;
  return {
    lengthRecords,
    regression,
    slope,
    gravityFromGraphMPerS2,
    averageGravityMPerS2,
    gravityUncertaintyMPerS2,
    referenceGravityMPerS2,
    errorPercent,
    quality,
    controls,
    latestRecord,
    regressionSummary: slope
      ? `Slope = ${formatMeasurement(slope)} s²/m · g grafik = ${formatMeasurement(gravityFromGraphMPerS2)} m/s² · R² = ${formatMeasurement(regression.rSquared)}`
      : "Tambahkan minimal dua data mode panjang dengan L berbeda untuk menghitung slope dan g dari grafik."
  };
}

function renderDiffractionAnalysis(analysis) {
  const formatMetric = (value, unit = "") => Number.isFinite(value)
    ? `${formatMeasurement(value)}${unit ? ` ${unit}` : ""}`
    : "—";
  const metric = (label, value, note = "") => `
    <article class="viscosity-result-metric">
      <span>${label}</span>
      <strong>${value}</strong>
      ${note ? `<small>${note}</small>` : ""}
    </article>`;
  const regressionDetails = analysis.innerRegression && analysis.outerRegression
    ? `<small>R² D₁: ${formatMetric(analysis.innerRegression.rSquared)} · R² D₂: ${formatMetric(analysis.outerRegression.rSquared)}</small>`
    : "";
  return `
    <article class="viscosity-result-card">
      <div class="result-card-heading">
        <div>
          <p class="eyebrow">ANALISIS EKSPERIMEN</p>
          <h2 id="diffraction-results-title">Hasil Difraksi Elektron</h2>
        </div>
      </div>
      <div class="viscosity-result-metrics">
        ${metric("Rata-rata jarak kisi 1 (d₁)", formatMetric(analysis.averageInnerNm, "nm"), `Referensi 0,213 nm · galat ${formatMetric(analysis.innerErrorPercent, "%")}`)}
        ${metric("Rata-rata jarak kisi 2 (d₂)", formatMetric(analysis.averageOuterNm, "nm"), `Referensi 0,123 nm · galat ${formatMetric(analysis.outerErrorPercent, "%")}`)}
        ${metric("Slope D₁ terhadap 1/√V", formatMetric(analysis.innerRegression?.slope, "mm·V⁰·⁵"))}
        ${metric("Slope D₂ terhadap 1/√V", formatMetric(analysis.outerRegression?.slope, "mm·V⁰·⁵"))}
      </div>
      <div class="regression-summary diffraction-conclusion" data-diffraction-conclusion>
        <strong>Kesimpulan hipotesis de Broglie</strong>
        <p>${analysis.conclusion}</p>
        ${regressionDetails}
        <small>Kriteria dukungan: galat kedua jarak kisi ≤10%, slope positif, dan R² kedua regresi ≥0,90.</small>
      </div>
    </article>`;
}

function viscosityRegressionGroups() {
  const grouped = new Map();
  state.viscosityRecords.forEach((record) => {
    const key = [
      record.temperatureC,
      record.fluidDensityKgM3,
      record.ballDensityKgM3,
      record.gravityMPerS2
    ].join("|");
    if (!grouped.has(key)) {
      grouped.set(key, {
        temperatureC: record.temperatureC,
        fluidDensityKgM3: record.fluidDensityKgM3,
        ballDensityKgM3: record.ballDensityKgM3,
        gravityMPerS2: record.gravityMPerS2,
        fluidLabel: record.fluidLabel,
        ballLabel: record.ballLabel,
        records: []
      });
    }
    grouped.get(key).records.push(record);
  });

  return Array.from(grouped.values()).map((group) => {
    const points = group.records.map((record) => ({
      x: record.radiusSquaredM2,
      y: record.terminalVelocityMPerS
    }));
    const regression = linearRegression(points);
    const densityDifference = group.ballDensityKgM3 - group.fluidDensityKgM3;
    return {
      ...group,
      points,
      regression,
      densityDifference,
      viscosityGraphPaS: regression && regression.slope > 0
        ? (2 * group.gravityMPerS2 * densityDifference) / (9 * regression.slope)
        : null
    };
  });
}

function renderRegressionSummary() {
  const groups = viscosityRegressionGroups();
  const validGroups = groups
    .filter((group) => group.viscosityGraphPaS !== null && Number.isFinite(group.viscosityGraphPaS));
  if (!validGroups.length) {
    if (groups.some((group) => group.regression)) {
      return "<p>Slope regresi harus positif agar η grafik bernilai fisik. Periksa kembali data pengukuran pada kondisi yang sama.</p>";
    }
    return '<p>Untuk menghitung slope dan η grafik, tambahkan minimal dua percobaan dengan kondisi T, rapat massa, gravitasi yang sama serta r² berbeda.</p>';
  }

  const averageViscosity = validGroups.reduce((total, group) => total + group.viscosityGraphPaS, 0) / validGroups.length;
  return `
    <p class="regression-formula">ηgrafik = 2 × g × (ρb − ρf) ÷ (9 × slope)</p>
    <ol>
      ${validGroups.map((group, index) => `
        <li>
          <strong>Kondisi ${index + 1}</strong> · T ${formatMeasurement(group.temperatureC)} °C,
          ${escapeHtml(group.fluidLabel)} / ${escapeHtml(group.ballLabel)}:
          slope = ${formatMeasurement(group.regression.slope)} m⁻¹·s⁻¹;
          ηgrafik = ${formatMeasurement(group.viscosityGraphPaS)} Pa·s
          (${formatMeasurement(group.viscosityGraphPaS * 10)} P).
        </li>`).join("")}
    </ol>
    <p class="regression-average">
      Rata-rata η grafik (${validGroups.length} kondisi):
      <strong>${formatMeasurement(averageViscosity)} Pa·s</strong>
      <span>${formatMeasurement(averageViscosity * 10)} P</span>
    </p>`;
}

function viscosityFormNumber(form, name) {
  const control = form.elements.namedItem(name);
  if (!control || control.value.trim() === "") return null;
  const value = Number(control.value);
  return Number.isFinite(value) ? value : null;
}

function measurementDecimalPlacesError(value) {
  const rawValue = String(value).trim();
  if (!rawValue) return "";
  return /^[+-]?\d+(?:[.,]\d{1,2})?$/.test(rawValue)
    ? ""
    : "Gunakan bilangan bulat atau maksimal 2 angka di belakang koma.";
}

function updateViscosityTheoryInput(input) {
  const rawValue = input.value.trim();
  let error = measurementDecimalPlacesError(rawValue);
  const value = Number(rawValue);
  if (rawValue && !error && (!Number.isFinite(value) || value <= 0)) {
    error = "Nilai η teori harus lebih besar dari 0.";
  }
  input.setCustomValidity(error);
  const errorMessage = main.querySelector("[data-viscosity-theory-error]");
  if (errorMessage) {
    errorMessage.textContent = error;
    errorMessage.hidden = !error;
  }
  state.viscosityTheoryPaS = rawValue && !error ? value : null;
}

function densityInSI(form, field) {
  const value = viscosityFormNumber(form, `${field}Density`);
  if (value === null) return null;
  return form.elements.namedItem(`${field}DensityUnit`).value === "g/cm3" ? value * 1000 : value;
}

function viscosityWarnings(form) {
  const warnings = [];
  let invalidPrecision = false;
  form.querySelectorAll("[data-viscosity-number]").forEach((input) => {
    const error = measurementDecimalPlacesError(input.value);
    input.setCustomValidity(error);
    if (input.value.trim() && error) invalidPrecision = true;
  });
  const fluidDensity = densityInSI(form, "fluid");
  const ballDensity = densityInSI(form, "ball");
  const diameter = viscosityFormNumber(form, "ballDiameterMm");
  const tubeDiameter = viscosityFormNumber(form, "tubeDiameterCm");

  if (fluidDensity !== null && ballDensity !== null && ballDensity <= fluidDensity) {
    warnings.push("Rapat massa bola harus lebih besar daripada rapat massa fluida agar bola dapat tenggelam.");
  }
  if (diameter !== null && tubeDiameter !== null && diameter / 10 >= tubeDiameter) {
    warnings.push("Diameter bola harus lebih kecil daripada diameter dalam tabung.");
  }
  if (invalidPrecision) {
    warnings.push("Setiap input angka harus berupa bilangan bulat atau memiliki maksimal 2 angka di belakang koma.");
  }
  return warnings;
}

function updateViscosityFeedback(form) {
  const feedback = form.querySelector("[data-viscosity-feedback]");
  const warnings = viscosityWarnings(form);
  feedback.textContent = warnings.join(" ");
  feedback.hidden = warnings.length === 0;
  feedback.classList.toggle("is-warning", warnings.length > 0);
  feedback.classList.remove("is-success");
}

function showViscosityFeedback(form, message, className) {
  const feedback = form.querySelector("[data-viscosity-feedback]");
  feedback.textContent = message;
  feedback.hidden = false;
  feedback.classList.toggle("is-warning", className === "is-warning");
  feedback.classList.toggle("is-success", className === "is-success");
}

function elasticityFormNumber(form, name) {
  const control = form.elements.namedItem(name);
  if (!control || control.value.trim() === "") return null;
  const value = Number(control.value.trim().replace(",", "."));
  if (!Number.isFinite(value)) return null;
  const unitSelect = form.querySelector(`[data-elasticity-unit="${name}"]`);
  if (!unitSelect) return value;
  const factors = unitSelect.dataset.unitKind === "mass"
    ? { kg: 1, g: 0.001 }
    : { m: 1, cm: 0.01, mm: 0.001 };
  const factor = factors[unitSelect.value];
  return factor ? value * factor : null;
}

function elasticityDecimalPlacesError(value) {
  const rawValue = String(value).trim();
  if (!rawValue) return "";
  return /^[+-]?\d+(?:[.,]\d{1,2})?$/.test(rawValue)
    ? ""
    : "Gunakan maksimal 2 angka di belakang koma.";
}

function elasticityWarnings(form) {
  const warnings = [];
  let invalidPrecision = false;
  const positiveNames = new Set([
    "spanLengthM",
    "widthM",
    "thicknessM",
    "mirrorDistanceM",
    "leverArmM",
    "gravityMPerS2",
    "massKg"
  ]);
  form.querySelectorAll("[data-elasticity-number]").forEach((input) => {
    const rawValue = input.value.trim();
    let error = elasticityDecimalPlacesError(rawValue);
    const value = rawValue && !error ? Number(rawValue.replace(",", ".")) : null;
    if (rawValue && error) invalidPrecision = true;
    if (!error && value !== null && positiveNames.has(input.name) && value <= 0) {
      error = "Nilai ini harus lebih besar dari 0.";
    }
    if (!error && input.name === "finalScaleM") {
      const initialScale = elasticityFormNumber(form, "initialScaleM");
      if (value !== null && initialScale !== null && Math.abs(value - initialScale) === 0) {
        error = "Skala awal dan akhir harus berbeda agar ΔS tidak bernilai 0.";
      }
    }
    input.setCustomValidity(error);
  });
  if (invalidPrecision) {
    warnings.push("Setiap input angka harus berupa bilangan bulat atau memiliki maksimal 2 angka di belakang koma.");
  }
  const positiveValues = [...positiveNames].map((name) => elasticityFormNumber(form, name));
  if (positiveValues.some((value) => value !== null && value <= 0)) {
    warnings.push("L, b, d, D, r, g, dan m harus lebih besar dari 0.");
  }
  const initialScale = elasticityFormNumber(form, "initialScaleM");
  const finalScale = elasticityFormNumber(form, "finalScaleM");
  if (initialScale !== null && finalScale !== null && Math.abs(finalScale - initialScale) === 0) {
    warnings.push("S₀ dan S₁ harus berbeda agar pergeseran skala tidak bernilai 0.");
  }
  return warnings;
}

function updateElasticityFeedback(form) {
  const feedback = form.querySelector("[data-elasticity-feedback]");
  const warnings = elasticityWarnings(form);
  feedback.textContent = warnings.join(" ");
  feedback.hidden = warnings.length === 0;
  feedback.classList.toggle("is-warning", warnings.length > 0);
  feedback.classList.remove("is-success");
}

function updateElasticityTheoryInput(input) {
  const rawValue = input.value.trim();
  let error = elasticityDecimalPlacesError(rawValue);
  const value = rawValue && !error ? Number(rawValue.replace(",", ".")) : null;
  if (rawValue && !error && (!Number.isFinite(value) || value <= 0)) {
    error = "Nilai E teori harus lebih besar dari 0.";
  }
  if (rawValue && !error && !Number.isFinite(value * 1e9)) {
    error = "Nilai E teori berada di luar rentang yang dapat diproses.";
  }
  input.setCustomValidity(error);
  const errorMessage = main.querySelector("[data-elasticity-theory-error]");
  if (errorMessage) {
    errorMessage.textContent = error;
    errorMessage.hidden = !error;
  }
  state.elasticityTheoryPa = rawValue && !error ? value * 1e9 : null;
}

function updateElasticityFinishAvailability() {
  const canFinish = state.elasticityRecords.length > 0 && state.elasticityTheoryPa !== null;
  const finishButton = main.querySelector('[data-action="finish-elasticity-experiment"]');
  if (finishButton) finishButton.disabled = !canFinish;
  const finishHint = main.querySelector("[data-elasticity-finish-hint]");
  if (finishHint) finishHint.hidden = canFinish;
}

function showElasticityFeedback(form, message, className) {
  const feedback = form.querySelector("[data-elasticity-feedback]");
  feedback.textContent = message;
  feedback.hidden = false;
  feedback.classList.toggle("is-warning", className === "is-warning");
  feedback.classList.toggle("is-success", className === "is-success");
}

function applyDensityPreset(form, field) {
  const presets = field === "fluid" ? FLUID_PRESETS : BALL_PRESETS;
  const presetSelect = form.querySelector(`[data-density-preset="${field}"]`);
  const densityInput = form.querySelector(`[data-density-input="${field}"]`);
  const unitSelect = form.querySelector(`[data-density-unit="${field}"]`);
  const preset = presets.find((item) => item.value === presetSelect.value);
  if (!preset) {
    console.error(`Preset rapat massa ${field} tidak tersedia.`);
    return;
  }
  if (preset.densityKgM3 === null) {
    densityInput.value = "";
    densityInput.focus();
  } else {
    const density = unitSelect.value === "g/cm3" ? preset.densityKgM3 / 1000 : preset.densityKgM3;
    densityInput.value = density.toFixed(2);
  }
  updateViscosityFeedback(form);
}

function convertDensityUnit(form, unitSelect) {
  const field = unitSelect.dataset.densityUnit;
  const densityInput = form.querySelector(`[data-density-input="${field}"]`);
  const previousUnit = unitSelect.dataset.lastUnit || unitSelect.value;
  if (densityInput.value.trim() !== "" && previousUnit !== unitSelect.value) {
    const value = Number(densityInput.value);
    if (Number.isFinite(value)) {
      const densityKgM3 = previousUnit === "g/cm3" ? value * 1000 : value;
      const converted = unitSelect.value === "g/cm3" ? densityKgM3 / 1000 : densityKgM3;
      densityInput.value = converted.toFixed(5);
    }
  }
  unitSelect.dataset.lastUnit = unitSelect.value;
  updateViscosityFeedback(form);
}

function renderViscosityTableRows() {
  if (!state.viscosityRecords.length) {
    return '<tr><td class="table-empty" colspan="17">Belum ada data pengukuran.</td></tr>';
  }
  return state.viscosityRecords.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHtml(record.fluidLabel)}</td>
      <td>${formatMeasurement(record.fluidDensityKgM3)}</td>
      <td>${formatMeasurement(record.temperatureC)}</td>
      <td>${escapeHtml(record.ballLabel)}</td>
      <td>${formatMeasurement(record.ballDensityKgM3)}</td>
      <td>${formatMeasurement(record.ballDiameterMm)}</td>
      <td>${formatMeasurement(record.tubeDiameterCm)}</td>
      <td>${formatMeasurement(record.distanceCm)}</td>
      <td>${formatMeasurement(record.fallTimeS)}</td>
      <td>${formatMeasurement(record.gravityMPerS2)}</td>
      <td>${formatMeasurement(record.radiusM)}</td>
      <td>${formatMeasurement(record.radiusSquaredM2)}</td>
      <td>${formatMeasurement(record.terminalVelocityMPerS)}</td>
      <td>${formatMeasurement(record.viscosityPaS)}</td>
      <td>${record.correctedViscosityPaS === null ? "—" : formatMeasurement(record.correctedViscosityPaS)}</td>
      <td><button class="text-button delete-record-button" type="button" data-action="delete-viscosity-record" data-index="${index}" aria-label="Hapus baris percobaan ${index + 1}">Hapus Baris</button></td>
    </tr>`).join("");
}

function renderElasticityResultCard(record) {
    if (!record) {
      return `
        <article class="viscosity-result-card is-empty">
          <p class="eyebrow">HASIL PERCOBAAN</p>
          <h2>Belum ada hasil elastisitas</h2>
          <p>Isi variabel dimensi dan data pengamatan, lalu hitung untuk melihat gaya, pergeseran, lendutan, dan modulus elastisitas.</p>
        </article>`;
    }

    const index = state.elasticityRecords.indexOf(record) + 1;
    return `
      <article class="viscosity-result-card">
        <div class="result-card-heading">
          <div><p class="eyebrow">HASIL PERCOBAAN ${index}</p><h2>Modulus Elastisitas</h2></div>
        </div>
        <div class="viscosity-result-metrics">
          <div class="viscosity-result-metric"><span>Gaya berat (F)</span><strong>${formatMeasurement(record.weightN)} N</strong></div>
          <div class="viscosity-result-metric"><span>Pergeseran skala (ΔS)</span><strong>${formatMeasurement(record.scaleShiftM)} m</strong></div>
          <div class="viscosity-result-metric"><span>Lendutan batang (y)</span><strong>${formatMeasurement(record.deflectionM)} m</strong></div>
          <div class="viscosity-result-metric"><span>Modulus elastisitas (E)</span><strong>${formatMeasurement(record.elasticModulusPa)} Pa</strong><small>${formatMeasurement(record.elasticModulusPa / 1e9)} GPa</small></div>
        </div>
        <p class="result-calculation">
          F = mg; ΔS = |S₁ − S₀|; y = rΔS/(2D); E = FL³/(4bd³y).
          Hasil ini dihitung dari data pengamatan percobaan ${index}.
        </p>
      </article>`;
}

function renderElasticityTableRows() {
    if (!state.elasticityRecords.length) {
      return '<tr><td class="table-empty" colspan="17">Belum ada data pengukuran.</td></tr>';
    }
    return state.elasticityRecords.map((record, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${record.loadPhase === "unloading" ? "Pengurangan" : "Penambahan"}</td>
        <td>${formatMeasurement(record.spanLengthM)}</td>
        <td>${formatMeasurement(record.widthM)}</td>
        <td>${formatMeasurement(record.thicknessM)}</td>
        <td>${formatMeasurement(record.mirrorDistanceM)}</td>
        <td>${formatMeasurement(record.leverArmM)}</td>
        <td>${formatMeasurement(record.gravityMPerS2)}</td>
        <td>${formatMeasurement(record.massKg)}</td>
        <td>${formatMeasurement(record.initialScaleM)}</td>
        <td>${formatMeasurement(record.finalScaleM)}</td>
        <td>${formatMeasurement(record.weightN)}</td>
        <td>${formatMeasurement(record.scaleShiftM)}</td>
        <td>${formatMeasurement(record.deflectionM)}</td>
        <td>${formatMeasurement(record.elasticModulusPa)}</td>
        <td>${formatMeasurement(record.elasticModulusPa / 1e9)}</td>
        <td><button class="text-button delete-record-button" type="button" data-action="delete-elasticity-record" data-index="${index}" aria-label="Hapus baris percobaan ${index + 1}">Hapus Baris</button></td>
      </tr>`).join("");
}

function refreshViscosityOutputs() {
  const records = state.viscosityRecords;
  const tableBody = main.querySelector("[data-viscosity-table-body]");
  if (tableBody) tableBody.innerHTML = renderViscosityTableRows();

  const resultContainer = main.querySelector("[data-viscosity-result]");
  if (resultContainer) {
    resultContainer.innerHTML = renderViscosityResultCard(records[records.length - 1]);
  }
  const regressionSummary = main.querySelector("[data-regression-summary]");
  if (regressionSummary) regressionSummary.innerHTML = renderRegressionSummary();
  main.querySelectorAll('[data-action="reset-viscosity-records"], [data-action="export-viscosity-xlsx"]')
    .forEach((button) => {
      button.disabled = records.length === 0;
    });
  updateViscosityFinishAvailability();
  setupViscosityCharts();
}

function refreshElasticityOutputs() {
  const records = state.elasticityRecords;
  const tableBody = main.querySelector("[data-elasticity-table-body]");
  if (tableBody) tableBody.innerHTML = renderElasticityTableRows();

  const resultContainer = main.querySelector("[data-elasticity-result]");
  if (resultContainer) {
    resultContainer.innerHTML = renderElasticityResultCard(records[records.length - 1]);
  }

  main.querySelectorAll('[data-action="reset-elasticity-records"], [data-action="export-elasticity-xlsx"]')
    .forEach((button) => {
      button.disabled = records.length === 0;
    });
  updateElasticityFinishAvailability();
  setupElasticityCharts();
}

function updateViscosityFinishAvailability() {
  const finishButton = main.querySelector('[data-action="finish-viscosity-experiment"]');
  if (finishButton) {
    const canFinish = state.viscosityRecords.length > 0 && state.viscosityTheoryPaS !== null;
    finishButton.disabled = !canFinish;
    const finishHint = main.querySelector(".viscosity-finish-actions p");
    if (finishHint) finishHint.hidden = canFinish;
  }
}

function viscosityTrend(records) {
  if (records.length < 3) return null;
  return linearRegression(records.slice(0, 3).map((record, index) => ({
    x: index,
    y: record.viscosityPaS
  })));
}

function viscosityDeviationPercent(actual, expected) {
  const deviationPercent = Math.abs(actual - expected) / expected * 100;
  return deviationPercent < 1e-10 ? 0 : Number(deviationPercent.toPrecision(10));
}

function analyzeViscosityExperiment(records, theoreticalPaS) {
  if (!records.length || !Number.isFinite(theoreticalPaS) || theoreticalPaS <= 0) {
    return { quality: null, averageViscosity: null, errorPercent: null };
  }

  const averageViscosity = records.reduce((total, record) => total + record.viscosityPaS, 0) / records.length;
  const errorPercent = viscosityDeviationPercent(averageViscosity, theoreticalPaS);
  const quality = errorPercent < 5
    ? "good"
    : errorPercent <= 10
      ? "fair"
      : "poor";
  return { quality, averageViscosity, errorPercent };
}

function analyzeElasticityExperiment(records, theoreticalPa) {
  if (!records.length || !Number.isFinite(theoreticalPa) || theoreticalPa <= 0) {
    return { quality: null, averageModulus: null, errorPercent: null };
  }

  const averageModulus = records.reduce((total, record) => total + record.elasticModulusPa, 0) / records.length;
  const errorPercent = viscosityDeviationPercent(averageModulus, theoreticalPa);
  const quality = errorPercent < 5
    ? "good"
    : errorPercent <= 10
      ? "fair"
      : "poor";
  return { quality, averageModulus, errorPercent };
}

function getViscosityAnomalyDeviation(record) {
  const comparableRecords = state.viscosityRecords.filter((savedRecord) =>
    savedRecord.fluidDensityKgM3 === record.fluidDensityKgM3
    && savedRecord.temperatureC === record.temperatureC
    && savedRecord.ballDensityKgM3 === record.ballDensityKgM3
    && savedRecord.gravityMPerS2 === record.gravityMPerS2
  );
  if (comparableRecords.length < 3) return null;

  const trend = viscosityTrend(comparableRecords);
  const expectedViscosity = trend
    ? trend.slope * (comparableRecords.length) + trend.intercept
    : comparableRecords[comparableRecords.length - 1].viscosityPaS;
  if (!Number.isFinite(expectedViscosity) || expectedViscosity <= 0) return null;
  return viscosityDeviationPercent(record.viscosityPaS, expectedViscosity);
}

function commitViscosityRecord(form, record, message) {
  state.viscosityRecords.push(record);
  state.viscositySessionHasNewData = true;
  saveState();
  refreshViscosityOutputs();
  showViscosityFeedback(form, message, "is-success");
}

function showViscosityAnomalyDialog(form, record, deviationPercent) {
  if (pendingViscositySubmission) return;
  pendingViscositySubmission = { form, record };
  const dialog = document.createElement("dialog");
  dialog.className = "viscosity-anomaly-dialog";
  dialog.setAttribute("aria-labelledby", "viscosity-anomaly-title");
  dialog.setAttribute("aria-describedby", "viscosity-anomaly-description");
  dialog.innerHTML = `
    <h2 id="viscosity-anomaly-title">Periksa Data Pengukuran</h2>
    <p id="viscosity-anomaly-description">
      Hasil pengambilan data Anda error sebesar ${formatMeasurement(deviationPercent)}% dari prediksi pola data sebelumnya. Apakah mau mengambil ulang data?
    </p>
    <p class="anomaly-deviation">
      Batas toleransi error: 10%.
    </p>
    <p class="anomaly-trend-note">
      Tiga percobaan pertama pada kondisi yang sama menjadi acuan tetap. Pemeriksaan dimulai pada percobaan ke-4.
    </p>
    <div class="anomaly-dialog-actions">
      <button class="primary-button" type="button" data-action="redo-anomalous-viscosity">Iya</button>
      <button class="secondary-button" type="button" data-action="accept-anomalous-viscosity">Tidak</button>
    </div>`;
  dialog.addEventListener("cancel", (event) => event.preventDefault());
  document.body.append(dialog);
  dialog.showModal();
  dialog.querySelector('[data-action="redo-anomalous-viscosity"]').focus();
}

function saveViscosityMeasurement(form) {
  const warnings = viscosityWarnings(form);
  if (warnings.length) {
    updateViscosityFeedback(form);
    return;
  }

  const fluidDensityKgM3 = densityInSI(form, "fluid");
  const ballDensityKgM3 = densityInSI(form, "ball");
  const ballDiameterMm = viscosityFormNumber(form, "ballDiameterMm");
  const tubeDiameterCm = viscosityFormNumber(form, "tubeDiameterCm");
  const distanceCm = viscosityFormNumber(form, "distanceCm");
  const fallTimeS = viscosityFormNumber(form, "fallTimeS");
  const temperatureC = viscosityFormNumber(form, "temperatureC");
  const gravityMPerS2 = viscosityFormNumber(form, "gravityMPerS2");
  if ([fluidDensityKgM3, ballDensityKgM3, ballDiameterMm, tubeDiameterCm, distanceCm, fallTimeS, temperatureC, gravityMPerS2]
    .some((value) => value === null)) {
    showViscosityFeedback(form, "Lengkapi semua nilai pengukuran dengan angka yang valid.", "is-warning");
    return;
  }
  if ([fluidDensityKgM3, ballDensityKgM3, ballDiameterMm, tubeDiameterCm, distanceCm, fallTimeS, gravityMPerS2]
    .some((value) => value <= 0)) {
    showViscosityFeedback(form, "Rapat massa, diameter, jarak, waktu, dan gravitasi harus lebih besar dari 0.", "is-warning");
    return;
  }

  const ballDiameterM = ballDiameterMm / 1000;
  const tubeDiameterM = tubeDiameterCm / 100;
  const distanceM = distanceCm / 100;
  const radiusM = ballDiameterM / 2;
  const radiusSquaredM2 = radiusM ** 2;
  const terminalVelocityMPerS = distanceM / fallTimeS;
  const numerator = 2 * radiusSquaredM2 * gravityMPerS2 * (ballDensityKgM3 - fluidDensityKgM3);
  const viscosityPaS = numerator / (9 * terminalVelocityMPerS);
  const wallCorrection = form.elements.namedItem("wallCorrection").checked;
  const correctedViscosityPaS = wallCorrection
    ? numerator / (9 * terminalVelocityMPerS * (1 + 2.4 * (ballDiameterM / tubeDiameterM)))
    : null;
  const calculatedValues = [
    radiusM,
    radiusSquaredM2,
    terminalVelocityMPerS,
    viscosityPaS,
    correctedViscosityPaS
  ].filter((value) => value !== null);
  if (!calculatedValues.every(Number.isFinite)) {
    showViscosityFeedback(form, "Hasil perhitungan berada di luar rentang angka yang dapat diproses.", "is-warning");
    return;
  }
  const fluidPreset = FLUID_PRESETS.find((preset) => preset.value === form.elements.namedItem("fluidType").value);
  const ballPreset = BALL_PRESETS.find((preset) => preset.value === form.elements.namedItem("ballMaterial").value);

  const record = {
    materialId: 1,
    fluidLabel: fluidPreset ? fluidPreset.label : "Isi Manual",
    fluidDensityKgM3,
    temperatureC,
    ballLabel: ballPreset ? ballPreset.label : "Isi Manual",
    ballDensityKgM3,
    ballDiameterMm,
    tubeDiameterCm,
    distanceCm,
    fallTimeS,
    gravityMPerS2,
    wallCorrection,
    radiusM,
    radiusSquaredM2,
    terminalVelocityMPerS,
    viscosityPaS,
    correctedViscosityPaS
  };
  const anomalyDeviation = getViscosityAnomalyDeviation(record);
  if (anomalyDeviation !== null && anomalyDeviation > 10) {
    showViscosityAnomalyDialog(form, record, anomalyDeviation);
    return;
  }

  commitViscosityRecord(form, record, "Perhitungan berhasil disimpan ke tabel.");
}

function inferElasticityLoadPhase(massKg) {
  const previousRecord = state.elasticityRecords[state.elasticityRecords.length - 1];
  if (!previousRecord || massKg > previousRecord.massKg) return "loading";
  if (massKg < previousRecord.massKg) return "unloading";
  return previousRecord.loadPhase === "unloading" ? "unloading" : "loading";
}

function saveElasticityMeasurement(form) {
  const warnings = elasticityWarnings(form);
  if (warnings.length) {
    updateElasticityFeedback(form);
    return;
  }

  const spanLengthM = elasticityFormNumber(form, "spanLengthM");
  const widthM = elasticityFormNumber(form, "widthM");
  const thicknessM = elasticityFormNumber(form, "thicknessM");
  const mirrorDistanceM = elasticityFormNumber(form, "mirrorDistanceM");
  const leverArmM = elasticityFormNumber(form, "leverArmM");
  const gravityMPerS2 = elasticityFormNumber(form, "gravityMPerS2");
  const massKg = elasticityFormNumber(form, "massKg");
  const initialScaleM = elasticityFormNumber(form, "initialScaleM");
  const finalScaleM = elasticityFormNumber(form, "finalScaleM");
  const inputValues = [
    spanLengthM, widthM, thicknessM, mirrorDistanceM, leverArmM,
    gravityMPerS2, massKg, initialScaleM, finalScaleM
  ];
  if (inputValues.some((value) => value === null)) {
    showElasticityFeedback(form, "Lengkapi semua variabel dengan angka yang valid.", "is-warning");
    return;
  }
  if ([spanLengthM, widthM, thicknessM, mirrorDistanceM, leverArmM, gravityMPerS2, massKg]
    .some((value) => value <= 0)) {
    showElasticityFeedback(form, "L, b, d, D, r, g, dan m harus lebih besar dari 0.", "is-warning");
    return;
  }

  const weightN = massKg * gravityMPerS2;
  const scaleShiftM = Math.abs(finalScaleM - initialScaleM);
  if (scaleShiftM === 0) {
    showElasticityFeedback(form, "S₀ dan S₁ harus berbeda agar ΔS tidak bernilai 0.", "is-warning");
    return;
  }
  const deflectionM = leverArmM * scaleShiftM / (2 * mirrorDistanceM);
  const elasticModulusPa = weightN * spanLengthM ** 3
    / (4 * widthM * thicknessM ** 3 * deflectionM);
  if (![weightN, scaleShiftM, deflectionM, elasticModulusPa].every(Number.isFinite)
    || deflectionM <= 0 || elasticModulusPa <= 0) {
    showElasticityFeedback(form, "Hasil perhitungan berada di luar rentang angka yang dapat diproses.", "is-warning");
    return;
  }

  state.elasticityRecords.push({
    materialId: 2,
    spanLengthM,
    widthM,
    thicknessM,
    mirrorDistanceM,
    leverArmM,
    gravityMPerS2,
    massKg,
    initialScaleM,
    finalScaleM,
    loadPhase: inferElasticityLoadPhase(massKg),
    weightN,
    scaleShiftM,
    deflectionM,
    elasticModulusPa
  });
  state.elasticitySessionHasNewData = true;
  saveState();
  refreshElasticityOutputs();
  showElasticityFeedback(form, "Perhitungan berhasil disimpan ke tabel.", "is-success");
}

function diffractionFormNumber(form, name) {
  const control = form.elements.namedItem(name);
  if (!control || control.value.trim() === "") return null;
  const value = Number(control.value.trim().replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function diffractionWarnings(form) {
  const warnings = [];
  let invalidPrecision = false;
  form.querySelectorAll("[data-diffraction-number]").forEach((input) => {
    const rawValue = input.value.trim();
    let error = measurementDecimalPlacesError(rawValue);
    const value = rawValue && !error ? Number(rawValue.replace(",", ".")) : null;
    if (rawValue && error) invalidPrecision = true;
    if (!error && value !== null && value <= 0) {
      error = "Nilai harus lebih besar dari 0.";
    }
    input.setCustomValidity(error);
  });

  const innerDiameterMm = diffractionFormNumber(form, "innerDiameterMm");
  const outerDiameterMm = diffractionFormNumber(form, "outerDiameterMm");
  if (innerDiameterMm !== null && outerDiameterMm !== null && outerDiameterMm <= innerDiameterMm) {
    warnings.push("Diameter cincin luar (D₂) harus lebih besar daripada diameter cincin dalam (D₁).");
    form.elements.namedItem("outerDiameterMm").setCustomValidity(
      "Diameter cincin luar harus lebih besar daripada diameter cincin dalam."
    );
  }
  if (invalidPrecision) {
    warnings.push("Gunakan bilangan bulat atau maksimal 2 angka di belakang koma.");
  }
  return warnings;
}

function updateDiffractionFeedback(form) {
  const feedback = form.querySelector("[data-diffraction-feedback]");
  const warnings = diffractionWarnings(form);
  feedback.textContent = warnings.join(" ");
  feedback.hidden = warnings.length === 0;
  feedback.classList.toggle("is-warning", warnings.length > 0);
  feedback.classList.remove("is-success");
}

function showDiffractionFeedback(form, message, className) {
  const feedback = form.querySelector("[data-diffraction-feedback]");
  feedback.textContent = message;
  feedback.hidden = false;
  feedback.classList.toggle("is-warning", className === "is-warning");
  feedback.classList.toggle("is-success", className === "is-success");
}

function calculateDiffractionRecord(tubeLengthMm, acceleratingVoltageKV, innerDiameterMm, outerDiameterMm) {
  const acceleratingVoltageV = acceleratingVoltageKV * 1000;
  const deBroglieWavelengthNm = PLANCK_CONSTANT_J_S
    / Math.sqrt(2 * ELECTRON_MASS_KG * ELECTRON_CHARGE_C * acceleratingVoltageV) * 1e9;
  const ringAngleDeg = (diameterMm) => (
    Math.atan(diameterMm / (2 * tubeLengthMm)) / 2 * 180 / Math.PI
  );
  const thetaInnerDeg = ringAngleDeg(innerDiameterMm);
  const thetaOuterDeg = ringAngleDeg(outerDiameterMm);
  const latticeSpacingInnerNm = deBroglieWavelengthNm / (2 * Math.sin(thetaInnerDeg * Math.PI / 180));
  const latticeSpacingOuterNm = deBroglieWavelengthNm / (2 * Math.sin(thetaOuterDeg * Math.PI / 180));
  const inverseSqrtVoltageVMinusHalf = 1 / Math.sqrt(acceleratingVoltageV);
  const values = [
    acceleratingVoltageV,
    deBroglieWavelengthNm,
    thetaInnerDeg,
    thetaOuterDeg,
    latticeSpacingInnerNm,
    latticeSpacingOuterNm,
    inverseSqrtVoltageVMinusHalf
  ];
  if (!values.every((value) => Number.isFinite(value) && value > 0)) return null;
  return {
    materialId: 4,
    tubeLengthMm,
    acceleratingVoltageKV,
    acceleratingVoltageV,
    innerDiameterMm,
    outerDiameterMm,
    deBroglieWavelengthNm,
    thetaInnerDeg,
    thetaOuterDeg,
    latticeSpacingInnerNm,
    latticeSpacingOuterNm,
    inverseSqrtVoltageVMinusHalf
  };
}

function refreshDiffractionOutputs() {
  const tableBody = main.querySelector("[data-diffraction-table-body]");
  if (tableBody) tableBody.innerHTML = renderDiffractionTableRows();
  const results = main.querySelector("[data-diffraction-results]");
  if (results) results.innerHTML = renderDiffractionAnalysis(
    electronDiffractionAnalysis(state.diffractionRecords)
  );
  const regressionSummary = main.querySelector("[data-diffraction-regression-summary]");
  if (regressionSummary) {
    regressionSummary.textContent = electronDiffractionAnalysis(state.diffractionRecords).regressionSummary;
  }
  const hasRecords = state.diffractionRecords.length > 0;
  main.querySelectorAll('[data-action="reset-diffraction-records"], [data-action="export-diffraction-xlsx"]')
    .forEach((button) => {
      button.disabled = !hasRecords;
    });
  const finishButton = main.querySelector('[data-action="finish-diffraction-experiment"]');
  const analysis = electronDiffractionAnalysis(state.diffractionRecords);
  const hasRegression = Boolean(analysis.innerRegression && analysis.outerRegression);
  if (finishButton) {
    finishButton.disabled = !hasRecords || !hasRegression || !state.diffractionSessionHasNewData;
  }
  const finishStatus = main.querySelector("[data-diffraction-finish-status]");
  if (finishStatus && hasRecords && !hasRegression) {
    finishStatus.textContent = "Tambahkan data pada minimal dua tegangan berbeda agar regresi dan ringkasan eksperimen dapat dihitung.";
  } else if (finishStatus && !state.diffractionSessionHasNewData && hasRecords) {
    finishStatus.textContent = "Sesi sebelumnya sudah selesai. Tambahkan data baru untuk mencatat sesi berikutnya.";
  } else if (finishStatus && hasRecords) {
    finishStatus.textContent = "Data siap dianalisis. Tekan Selesai untuk melihat ringkasan eksperimen.";
  } else if (finishStatus) {
    finishStatus.textContent = "Tambahkan data pengukuran untuk memulai analisis.";
  }
  setupDiffractionChart();
}

function saveDiffractionMeasurement(form) {
  const warnings = diffractionWarnings(form);
  if (warnings.length) {
    updateDiffractionFeedback(form);
    return;
  }

  const tubeLengthMm = diffractionFormNumber(form, "tubeLengthMm");
  const acceleratingVoltageKV = diffractionFormNumber(form, "acceleratingVoltageKV");
  const innerDiameterMm = diffractionFormNumber(form, "innerDiameterMm");
  const outerDiameterMm = diffractionFormNumber(form, "outerDiameterMm");
  if ([tubeLengthMm, acceleratingVoltageKV, innerDiameterMm, outerDiameterMm].some((value) => value === null)) {
    showDiffractionFeedback(form, "Lengkapi L, V, D₁, dan D₂ dengan angka yang valid.", "is-warning");
    return;
  }

  const record = calculateDiffractionRecord(
    tubeLengthMm,
    acceleratingVoltageKV,
    innerDiameterMm,
    outerDiameterMm
  );
  if (!record) {
    showDiffractionFeedback(form, "Hasil perhitungan berada di luar rentang angka yang dapat diproses.", "is-warning");
    return;
  }

  state.diffractionTubeLengthMm = tubeLengthMm;
  state.diffractionRecords.push(record);
  state.diffractionSessionHasNewData = true;
  saveState();
  form.elements.namedItem("acceleratingVoltageKV").value = "";
  form.elements.namedItem("innerDiameterMm").value = "";
  form.elements.namedItem("outerDiameterMm").value = "";
  updateDiffractionFeedback(form);
  refreshDiffractionOutputs();
  showDiffractionFeedback(form, "Perhitungan berhasil ditambahkan ke tabel dan analisis.", "is-success");
}

function pendulumFormNumber(form, name) {
  const control = form.elements.namedItem(name);
  if (!control || control.value.trim() === "") return null;
  const value = Number(control.value.replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function updatePendulumModeGuidance(form) {
  const mode = form.elements.namedItem("variationMode").value;
  const guidance = form.querySelector("[data-pendulum-mode-guidance]");
  const massInput = form.elements.namedItem("massValue");
  const angleInput = form.elements.namedItem("initialAngleDeg");
  const labelMass = form.querySelector('label[for="pendulum-mass"] span');
  const labelAngle = form.querySelector('label[for="pendulum-angle"] span');
  if (mode === "mass") {
    guidance.textContent = "Mode variasi massa: ubah massa beban; pertahankan L dan θ tetap. Isi satu sampai tiga waktu untuk n ayunan. Panjang dan massa dikonversi ke SI saat dihitung.";
    labelMass.textContent = "Massa beban (variabel)";
    labelAngle.textContent = "Sudut simpangan awal θ (dikontrol)";
  } else if (mode === "angle") {
    guidance.textContent = "Mode variasi sudut: ubah θ; pertahankan L dan massa tetap. Bandingkan periode pada sudut <15° dan ≥15°. Isi satu sampai tiga waktu untuk n ayunan.";
    labelMass.textContent = "Massa beban (dikontrol)";
    labelAngle.textContent = "Sudut simpangan awal θ (variabel)";
  } else {
    guidance.textContent = "Mode variasi panjang: ubah L, jaga parameter lain tetap. Isi satu sampai tiga waktu pengukuran; panjang dikonversi ke meter dan massa ke kilogram.";
    labelMass.textContent = "Massa beban (opsional)";
    labelAngle.textContent = "Sudut simpangan awal (opsional)";
  }
  massInput.setAttribute("aria-required", String(mode !== "length"));
  angleInput.setAttribute("aria-required", String(mode !== "length"));
}

function pendulumWarnings(form) {
  const warnings = [];
  let invalidPrecision = false;
  form.querySelectorAll("[data-pendulum-number]").forEach((input) => {
    const error = measurementDecimalPlacesError(input.value);
    input.setCustomValidity(error);
    if (input.value.trim() && error) invalidPrecision = true;
  });
  const mode = form.elements.namedItem("variationMode").value;
  const oscillationCount = pendulumFormNumber(form, "oscillationCount");
  const referenceGravity = pendulumFormNumber(form, "referenceGravityMPerS2");
  const length = pendulumFormNumber(form, "lengthValue");
  const mass = pendulumFormNumber(form, "massValue");
  const angle = pendulumFormNumber(form, "initialAngleDeg");
  const times = [1, 2, 3]
    .map((repeat) => pendulumFormNumber(form, `time${repeat}S`))
    .filter((value) => value !== null);

  if (!["length", "mass", "angle"].includes(mode)) warnings.push("Pilih mode variasi yang tersedia.");
  if (oscillationCount === null || !Number.isInteger(oscillationCount) || oscillationCount <= 0) {
    warnings.push("Jumlah ayunan harus berupa bilangan bulat lebih besar dari 0.");
  }
  if (referenceGravity === null || referenceGravity <= 0) {
    warnings.push("Gravitasi referensi harus lebih besar dari 0 m/s².");
  }
  if (length === null || length <= 0) warnings.push("Panjang tali harus lebih besar dari 0.");
  if (mode !== "length" && (mass === null || mass <= 0)) {
    warnings.push("Isi massa beban yang positif untuk mode uji massa atau sudut.");
  } else if (mass !== null && mass <= 0) {
    warnings.push("Massa beban harus lebih besar dari 0.");
  }
  if (mode !== "length" && (angle === null || angle <= 0 || angle > 90)) {
    warnings.push("Isi sudut simpangan antara 0° dan 90° untuk mode uji massa atau sudut.");
  } else if (angle !== null && (angle <= 0 || angle > 90)) {
    warnings.push("Sudut simpangan harus lebih besar dari 0° dan tidak melebihi 90°.");
  }
  if (!times.length) warnings.push("Isi sedikitnya satu waktu pengukuran t1, t2, atau t3.");
  if (times.some((value) => value <= 0)) warnings.push("Setiap waktu pengukuran harus lebih besar dari 0 s.");
  if (invalidPrecision) warnings.push("Gunakan bilangan bulat atau maksimal 2 angka di belakang koma.");
  return warnings;
}

function updatePendulumFeedback(form) {
  updatePendulumModeGuidance(form);
  const feedback = form.querySelector("[data-pendulum-feedback]");
  const warnings = pendulumWarnings(form);
  feedback.textContent = warnings.join(" ");
  feedback.hidden = warnings.length === 0;
  feedback.classList.toggle("is-warning", warnings.length > 0);
  feedback.classList.remove("is-success");
}

function calculatePendulumRecord({
  variationMode,
  oscillationCount,
  referenceGravityMPerS2,
  lengthM,
  massKg,
  initialAngleDeg,
  timesS
}) {
  const averageTimeS = pendulumMean(timesS);
  const periodS = averageTimeS / oscillationCount;
  const periodSquaredS2 = periodS ** 2;
  const experimentalGravityMPerS2 = 4 * Math.PI ** 2 * lengthM / periodSquaredS2;
  const values = [
    averageTimeS,
    periodS,
    periodSquaredS2,
    experimentalGravityMPerS2
  ];
  if (!values.every((value) => Number.isFinite(value) && value > 0)) return null;
  return {
    materialId: 3,
    variationMode,
    oscillationCount,
    referenceGravityMPerS2,
    lengthM,
    massKg,
    initialAngleDeg,
    timesS,
    averageTimeS,
    periodS,
    periodSquaredS2,
    experimentalGravityMPerS2
  };
}

function refreshPendulumOutputs() {
  const tableBody = main.querySelector("[data-pendulum-table-body]");
  if (tableBody) tableBody.innerHTML = renderPendulumTableRows();
  const analysis = analyzePendulumExperiment(state.pendulumRecords);
  const analysisContainer = main.querySelector("[data-pendulum-analysis]");
  if (analysisContainer) analysisContainer.innerHTML = renderPendulumAnalysis(analysis);
  const regressionSummary = main.querySelector("[data-pendulum-regression-summary]");
  if (regressionSummary) regressionSummary.textContent = analysis.regressionSummary;
  const hasRecords = state.pendulumRecords.length > 0;
  main.querySelectorAll('[data-action="reset-pendulum-records"], [data-action="export-pendulum-xlsx"]')
    .forEach((button) => {
      button.disabled = !hasRecords;
    });
  const finishButton = main.querySelector('[data-action="finish-pendulum-experiment"]');
  if (finishButton) finishButton.disabled = !analysis.quality || !state.pendulumSessionHasNewData;
  const finishStatus = main.querySelector("[data-pendulum-finish-status]");
  if (finishStatus && !analysis.quality) {
    finishStatus.textContent = hasRecords
      ? "Tambahkan sedikitnya dua data mode panjang dengan L berbeda agar slope dan g dari grafik dapat dihitung."
      : "Tambahkan data pengukuran untuk memulai analisis.";
  } else if (finishStatus && !state.pendulumSessionHasNewData) {
    finishStatus.textContent = "Sesi sebelumnya sudah selesai. Tambahkan data baru untuk mencatat sesi berikutnya.";
  } else if (finishStatus) {
    finishStatus.textContent = "Data siap dianalisis. Tekan Selesai untuk melihat ringkasan eksperimen.";
  }
  setupPendulumCharts();
}

function savePendulumMeasurement(form) {
  const warnings = pendulumWarnings(form);
  if (warnings.length) {
    updatePendulumFeedback(form);
    return;
  }

  const variationMode = form.elements.namedItem("variationMode").value;
  const oscillationCount = pendulumFormNumber(form, "oscillationCount");
  const referenceGravityMPerS2 = pendulumFormNumber(form, "referenceGravityMPerS2");
  const lengthValue = pendulumFormNumber(form, "lengthValue");
  const lengthM = form.elements.namedItem("lengthUnit").value === "cm"
    ? lengthValue / 100
    : lengthValue;
  const massValue = pendulumFormNumber(form, "massValue");
  const massKg = massValue === null
    ? null
    : form.elements.namedItem("massUnit").value === "g"
      ? massValue / 1000
      : massValue;
  const initialAngleDeg = pendulumFormNumber(form, "initialAngleDeg");
  const timesS = [1, 2, 3]
    .map((repeat) => pendulumFormNumber(form, `time${repeat}S`))
    .filter((value) => value !== null);
  const record = calculatePendulumRecord({
    variationMode,
    oscillationCount,
    referenceGravityMPerS2,
    lengthM,
    massKg,
    initialAngleDeg,
    timesS
  });
  if (!record) {
    const feedback = form.querySelector("[data-pendulum-feedback]");
    feedback.textContent = "Hasil perhitungan berada di luar rentang angka yang dapat diproses.";
    feedback.hidden = false;
    feedback.classList.add("is-warning");
    return;
  }

  state.pendulumVariationMode = variationMode;
  state.pendulumOscillationCount = oscillationCount;
  state.pendulumGravityReferenceMPerS2 = referenceGravityMPerS2;
  state.pendulumRecords.push(record);
  state.pendulumSessionHasNewData = true;
  saveState();
  [1, 2, 3].forEach((repeat) => {
    form.elements.namedItem(`time${repeat}S`).value = "";
  });
  refreshPendulumOutputs();
  const feedback = form.querySelector("[data-pendulum-feedback]");
  feedback.textContent = "Perhitungan berhasil ditambahkan ke tabel dan grafik.";
  feedback.hidden = false;
  feedback.classList.remove("is-warning");
  feedback.classList.add("is-success");
}

/* =========================================================
   6. NAVIGASI DAN RENDER
   ========================================================= */
const tabs = [
  { id: "home", icon: "⌂", label: "Beranda" },
  { id: "quiz", icon: "?", label: "Kuis" },
  { id: "rank", icon: "🏆", label: "Peringkat" }
];

function renderNavigation() {
  const visible = state.screen !== "welcome" && state.screen !== "lesson" && state.screen !== "data";
  nav.hidden = !visible;
  document.querySelector("#app").classList.toggle("nav-hidden", !visible);
  if (!visible) return;
  nav.innerHTML = tabs.map((tab) => `
    <button class="nav-item ${state.activeTab === tab.id ? "is-active" : ""} ${tab.id === "quiz" ? "is-quiz" : ""}"
      type="button" data-action="tab" data-tab="${tab.id}" aria-current="${state.activeTab === tab.id ? "page" : "false"}">
      <span class="nav-icon" aria-hidden="true">${tab.icon}</span>
      <span class="nav-label">${tab.label}</span>
    </button>`).join("");
}

function render(resetScroll = false) {
  applyTheme();
  if (state.screen === "welcome") main.innerHTML = renderWelcome();
  else if (state.screen === "lesson") main.innerHTML = renderLesson();
  else if (state.screen === "data") main.innerHTML = renderDataCapture();
  else if (state.screen === "data-summary") main.innerHTML = renderExperimentSummary();
  else if (state.screen === "elasticity-summary") main.innerHTML = renderElasticitySummary();
  else if (state.screen === "pendulum-summary") main.innerHTML = renderPendulumSummary();
  else if (state.screen === "diffraction-summary") main.innerHTML = renderDiffractionSummary();
  else if (state.screen === "materials") main.innerHTML = renderMaterials();
  else if (state.screen === "quiz") main.innerHTML = renderQuiz();
  else if (state.screen === "rank") main.innerHTML = renderRanking();
  else main.innerHTML = renderHome();
  renderNavigation();
  if (state.screen === "data") {
    const form = main.querySelector('[data-form="viscosity-data"]');
    if (form) updateViscosityFeedback(form);
    const elasticityForm = main.querySelector('[data-form="elasticity-data"]');
    if (elasticityForm) updateElasticityFeedback(elasticityForm);
    const diffractionForm = main.querySelector('[data-form="diffraction-data"]');
    if (diffractionForm) updateDiffractionFeedback(diffractionForm);
    const pendulumForm = main.querySelector('[data-form="pendulum-data"]');
    if (pendulumForm) updatePendulumModeGuidance(pendulumForm);
    const elasticityTheoryInput = main.querySelector("[data-elasticity-theory]");
    if (elasticityTheoryInput) updateElasticityTheoryInput(elasticityTheoryInput);
    const theoryInput = main.querySelector("[data-viscosity-theory]");
    if (theoryInput) updateViscosityTheoryInput(theoryInput);
    updateViscosityFinishAvailability();
    updateElasticityFinishAvailability();
  }

  if (resetScroll) {
    scrollResetPending = true;
    main.scrollTop = 0;
    requestAnimationFrame(() => {
      main.scrollTop = 0;
      scrollResetPending = false;
      updateWelcomeHeader();
      updateHomeHeader();
      updateLessonHeader();
      updateLibraryHeader();
      setupScrollReveal();
      setupViscosityCharts();
      setupElasticityCharts();
      setupDiffractionChart();
      setupPendulumCharts();
    });
    return;
  }
  updateWelcomeHeader();
  updateHomeHeader();
  updateLessonHeader();
  updateLibraryHeader();
  setupScrollReveal();
  setupViscosityCharts();
  setupElasticityCharts();
  setupDiffractionChart();
  setupPendulumCharts();
}

function setupScrollReveal() {
  if (scrollRevealObserver) scrollRevealObserver.disconnect();
  if (!("IntersectionObserver" in window)) return;

  scrollRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    root: main,
    rootMargin: "0px 0px -32px 0px",
    threshold: 0.05
  });

  const viewportBottom = main.getBoundingClientRect().bottom;
  main.querySelectorAll(
    ".card, .material-row, .material-pill, .primary-button, .secondary-button, .section-heading"
  ).forEach((element) => {
    if (element.getBoundingClientRect().bottom <= viewportBottom) return;
    element.classList.add("scroll-reveal");
    scrollRevealObserver.observe(element);
  });
}

function setChartCanvasHeight(canvas, datasetCount) {
  const wideHeight = 320 + Math.max(0, datasetCount - 3) * 26;
  const narrowHeight = 272 + Math.max(0, datasetCount - 1) * 30;
  canvas.style.setProperty("--chart-height-wide", `${wideHeight}px`);
  canvas.style.setProperty("--chart-height-narrow", `${narrowHeight}px`);
}

function setupViscosityCharts() {
  viscosityCharts.forEach((chart) => chart.destroy());
  viscosityCharts = [];
  const canvases = main.querySelectorAll("canvas[data-viscosity-chart]");
  if (!canvases.length) return;

  const records = state.viscosityRecords;
  const chartColors = getComputedStyle(document.documentElement);
  const colors = [
    chartColors.getPropertyValue("--chart-blue").trim() || "#1769AA",
    chartColors.getPropertyValue("--chart-teal").trim() || "#008C95",
    chartColors.getPropertyValue("--chart-orange").trim() || "#D96800",
    chartColors.getPropertyValue("--chart-purple").trim() || "#7954A1"
  ];
  const regressionColor = chartColors.getPropertyValue("--chart-regression").trim() || "#C62F5D";

  const sortChartPoints = (points) => [...points].sort((first, second) => first.x - second.x);

  canvases.forEach((canvas) => {
    const chartName = canvas.dataset.viscosityChart;
    const status = main.querySelector(`[data-chart-status="${chartName}"]`);
    if (!records.length) {
      status.textContent = "Grafik akan tampil setelah data percobaan disimpan.";
      status.hidden = false;
      canvas.hidden = true;
      return;
    }
    if (typeof window.Chart !== "function") {
      status.textContent = "Grafik tidak dapat dimuat karena Chart.js tidak tersedia. Tabel riwayat tetap dapat digunakan.";
      status.hidden = false;
      canvas.hidden = true;
      console.error("Chart.js tidak tersedia; grafik viskositas tidak dapat ditampilkan.");
      return;
    }

    let datasets = [];
    let xTitle = "";
    let yTitle = "";
    if (chartName === "distance-time") {
      xTitle = "Waktu jatuh, t (s)";
      yTitle = "Jarak tempuh, h (m)";
      const points = records.map((record) => ({
        x: record.fallTimeS,
        y: record.distanceCm / 100
      }));
      datasets = [{
        label: "Data percobaan",
        data: sortChartPoints(points),
        backgroundColor: colors[0],
        borderColor: colors[0],
        borderWidth: 2.5,
        pointRadius: 5,
        showLine: true,
        tension: 0.15
      }];
      const regression = linearRegression(points);
      if (regression) {
        datasets.push({
          label: "Regresi linear",
          data: [
            { x: regression.minX, y: regression.slope * regression.minX + regression.intercept },
            { x: regression.maxX, y: regression.slope * regression.maxX + regression.intercept }
          ],
          borderColor: regressionColor,
          backgroundColor: regressionColor,
          borderWidth: 2.5,
          borderDash: [7, 4],
          pointRadius: 0,
          showLine: true
        });
      }
    } else if (chartName === "velocity-radius") {
      xTitle = "Kuadrat jari-jari, r² (m²)";
      yTitle = "Kecepatan terminal, v (m/s)";
      viscosityRegressionGroups().forEach((group, index) => {
        const color = colors[index % colors.length];
        datasets.push({
          label: `Kondisi ${index + 1} · ${group.fluidLabel} / ${group.ballLabel}`,
          data: sortChartPoints(group.points),
          backgroundColor: color,
          borderColor: color,
          borderWidth: 2.5,
          pointRadius: 5,
          showLine: true,
          tension: 0.15
        });
        if (group.regression) {
          datasets.push({
            label: `Regresi kondisi ${index + 1}`,
            data: [
              { x: group.regression.minX, y: group.regression.slope * group.regression.minX + group.regression.intercept },
              { x: group.regression.maxX, y: group.regression.slope * group.regression.maxX + group.regression.intercept }
            ],
            borderColor: regressionColor,
            backgroundColor: regressionColor,
            borderWidth: 2.5,
            borderDash: [7, 4],
            pointRadius: 0,
            showLine: true
          });
        }
      });
    } else if (chartName === "velocity-density") {
      xTitle = "Selisih rapat massa, ρb − ρf (kg/m³)";
      yTitle = "Kecepatan terminal, v (m/s)";
      datasets = [{
        label: "Data percobaan",
        data: sortChartPoints(records.map((record) => ({
          x: record.ballDensityKgM3 - record.fluidDensityKgM3,
          y: record.terminalVelocityMPerS
        }))),
        backgroundColor: colors[1],
        borderColor: colors[1],
        borderWidth: 2.5,
        pointRadius: 5,
        showLine: true,
        tension: 0.15
      }];
    } else if (chartName === "viscosity-temperature") {
      xTitle = "Suhu fluida, T (°C)";
      yTitle = "Koefisien viskositas, η (Pa·s)";
      datasets = [{
        label: "η standar",
        data: sortChartPoints(records.map((record) => ({ x: record.temperatureC, y: record.viscosityPaS }))),
        backgroundColor: colors[0],
        borderColor: colors[0],
        borderWidth: 2.5,
        pointRadius: 5,
        showLine: true,
        tension: 0.15
      }];
      const correctedRecords = records.filter((record) => record.correctedViscosityPaS !== null);
      if (correctedRecords.length) {
        datasets.push({
          label: "η terkoreksi",
          data: sortChartPoints(correctedRecords.map((record) => ({ x: record.temperatureC, y: record.correctedViscosityPaS }))),
          backgroundColor: colors[1],
          borderColor: colors[1],
          borderWidth: 2.5,
          pointRadius: 5,
          showLine: true,
          tension: 0.15
        });
      }
    } else {
      return;
    }

    try {
      canvas.hidden = false;
      status.hidden = true;
      setChartCanvasHeight(canvas, datasets.length);
      const chart = new window.Chart(canvas, {
        type: "scatter",
        data: { datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "nearest", intersect: true },
          plugins: {
            legend: { position: "bottom" },
            tooltip: {
              callbacks: {
                label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)}, ${formatChartNumber(context.parsed.y)})`
              }
            }
          },
          scales: {
            x: {
              type: "linear",
              title: { display: true, text: xTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            },
            y: {
              beginAtZero: true,
              title: { display: true, text: yTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            }
          }
        }
      });
      viscosityCharts.push(chart);
    } catch (error) {
      canvas.hidden = true;
      status.textContent = "Grafik gagal ditampilkan. Tabel riwayat tetap dapat digunakan.";
      status.hidden = false;
      console.error(`Grafik ${chartName} gagal dibuat.`, error);
    }
  });
}

function groupElasticityRecords(records, fields) {
  const grouped = new Map();
  records.forEach((record) => {
    const key = fields.map((field) => record[field]).join("|");
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(record);
  });
  return Array.from(grouped.values());
}

function setupElasticityCharts() {
  elasticityCharts.forEach((chart) => chart.destroy());
  elasticityCharts = [];
  const canvases = main.querySelectorAll("canvas[data-elasticity-chart]");
  if (!canvases.length) return;

  const records = state.elasticityRecords;
  const chartColors = getComputedStyle(document.documentElement);
  const colors = [
    chartColors.getPropertyValue("--chart-blue").trim() || "#1769AA",
    chartColors.getPropertyValue("--chart-teal").trim() || "#008C95",
    chartColors.getPropertyValue("--chart-orange").trim() || "#D96800",
    chartColors.getPropertyValue("--chart-purple").trim() || "#7954A1"
  ];
  const regressionColor = chartColors.getPropertyValue("--chart-regression").trim() || "#C62F5D";
  const sortPoints = (points) => [...points].sort((first, second) => first.x - second.x);
  const pointDataset = (label, points, color) => ({
    label,
    data: sortPoints(points),
    backgroundColor: color,
    borderColor: color,
    borderWidth: 2,
    pointRadius: 5,
    showLine: true,
    tension: 0.1
  });
  const regressionDataset = (label, regression) => ({
    label,
    data: [
      { x: regression.minX, y: regression.slope * regression.minX + regression.intercept },
      { x: regression.maxX, y: regression.slope * regression.maxX + regression.intercept }
    ],
    borderColor: regressionColor,
    backgroundColor: regressionColor,
    borderWidth: 2.5,
    borderDash: [7, 4],
    pointRadius: 0,
    showLine: true
  });
  const summarize = (selector, entries, fallback) => {
    const element = main.querySelector(`[data-elasticity-chart-summary="${selector}"]`);
    if (element) element.textContent = entries.length ? entries.join(" · ") : fallback;
  };

  const forceGroups = groupElasticityRecords(records, ["spanLengthM", "widthM", "thicknessM"]);
  const forceDatasets = [];
  const forceSummary = [];
  forceGroups.forEach((group, index) => {
    const reference = group[0];
    const points = group.map((record) => ({ x: record.weightN, y: record.deflectionM }));
    const color = colors[index % colors.length];
    const label = `Kondisi ${index + 1} · L ${formatMeasurement(reference.spanLengthM)} m, b ${formatMeasurement(reference.widthM)} m, d ${formatMeasurement(reference.thicknessM)} m`;
    forceDatasets.push(pointDataset(label, points, color));
    const regression = linearRegression(points);
    if (!regression) return;
    forceDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
    if (regression.slope > 0) {
      const elasticModulusPa = reference.spanLengthM ** 3
        / (4 * reference.widthM * reference.thicknessM ** 3 * regression.slope);
      if (Number.isFinite(elasticModulusPa)) {
        forceSummary.push(`Kondisi ${index + 1}: E = ${formatMeasurement(elasticModulusPa)} Pa (${formatMeasurement(elasticModulusPa / 1e9)} GPa)`);
      }
    }
  });
  summarize("force-deflection", forceSummary, "Diperlukan minimal dua gaya berbeda dengan L, b, dan d yang sama.");

  const scaleGroups = groupElasticityRecords(records, [
    "spanLengthM", "widthM", "thicknessM", "mirrorDistanceM", "leverArmM", "gravityMPerS2"
  ]);
  const scaleDatasets = [];
  const scaleSummary = [];
  scaleGroups.forEach((group, index) => {
    const reference = group[0];
    const points = group.map((record) => ({ x: record.massKg, y: record.scaleShiftM }));
    const color = colors[index % colors.length];
    scaleDatasets.push(pointDataset(`Kondisi ${index + 1}`, points, color));
    const regression = linearRegression(points);
    if (!regression) return;
    scaleDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
    if (regression.slope > 0) {
      const elasticModulusPa = reference.gravityMPerS2 * reference.spanLengthM ** 3 * reference.mirrorDistanceM
        / (2 * reference.widthM * reference.thicknessM ** 3 * reference.leverArmM * regression.slope);
      if (Number.isFinite(elasticModulusPa)) {
        scaleSummary.push(`Kondisi ${index + 1}: E = ${formatMeasurement(elasticModulusPa)} Pa (${formatMeasurement(elasticModulusPa / 1e9)} GPa)`);
      }
    }
  });
  summarize("scale-mass", scaleSummary, "Diperlukan minimal dua massa berbeda pada kondisi yang sama.");

  const phaseDatasets = ["loading", "unloading"].map((phase, index) => {
    const phaseRecords = records.filter((record) => (
      phase === "unloading" ? record.loadPhase === "unloading" : record.loadPhase !== "unloading"
    ));
    return pointDataset(
      phase === "unloading" ? "Pengurangan beban" : "Penambahan beban",
      phaseRecords.map((record) => ({ x: record.massKg, y: record.finalScaleM })),
      colors[index]
    );
  }).filter((dataset) => dataset.data.length);

  const spanGroups = groupElasticityRecords(records, ["widthM", "thicknessM", "weightN"]);
  const spanDatasets = [];
  spanGroups.forEach((group, index) => {
    const reference = group[0];
    const points = group.map((record) => ({ x: record.spanLengthM ** 3, y: record.deflectionM }));
    const color = colors[index % colors.length];
    spanDatasets.push(pointDataset(`Kondisi ${index + 1}`, points, color));
    const regression = linearRegression(points);
    if (regression) spanDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
  });

  const thicknessGroups = groupElasticityRecords(records, ["weightN", "spanLengthM", "widthM"]);
  const thicknessDatasets = [];
  thicknessGroups.forEach((group, index) => {
    const points = group.map((record) => ({
      x: 1 / record.thicknessM ** 3,
      y: record.deflectionM
    }));
    const color = colors[index % colors.length];
    thicknessDatasets.push(pointDataset(`Kondisi ${index + 1}`, points, color));
    const regression = linearRegression(points);
    if (regression) thicknessDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
  });

  const widthGroups = groupElasticityRecords(records, ["weightN", "spanLengthM", "thicknessM"]);
  const widthDatasets = [];
  widthGroups.forEach((group, index) => {
    const points = group.map((record) => ({
      x: 1 / record.widthM,
      y: record.deflectionM
    }));
    const color = colors[index % colors.length];
    widthDatasets.push(pointDataset(`Kondisi ${index + 1}`, points, color));
    const regression = linearRegression(points);
    if (regression) widthDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
  });

  const stressStrainPoints = records.map((record) => ({
    x: 6 * record.thicknessM * record.deflectionM / record.spanLengthM ** 2,
    y: 3 * record.weightN * record.spanLengthM / (2 * record.widthM * record.thicknessM ** 2)
  })).filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));
  const stressStrainRegression = linearRegression(stressStrainPoints);
  const stressStrainDatasets = [pointDataset("Data percobaan", stressStrainPoints, colors[0])];
  if (stressStrainRegression) {
    stressStrainDatasets.push(regressionDataset("Regresi linear", stressStrainRegression));
  }
  summarize(
    "stress-strain",
    stressStrainRegression && stressStrainRegression.slope > 0
      ? [`E dari gradien = ${formatMeasurement(stressStrainRegression.slope)} Pa (${formatMeasurement(stressStrainRegression.slope / 1e9)} GPa)`]
      : [],
    "Diperlukan minimal dua regangan berbeda untuk menghitung gradien."
  );

  const chartSpecs = {
    "force-deflection": {
      xTitle: "Gaya beban, F (N)",
      yTitle: "Lendutan batang, y (m)",
      datasets: forceDatasets
    },
    "scale-mass": {
      xTitle: "Massa beban, m (kg)",
      yTitle: "Pergeseran skala, ΔS (m)",
      datasets: scaleDatasets
    },
    "loading-unloading": {
      xTitle: "Massa beban, m (kg)",
      yTitle: "Pembacaan skala akhir, S₁ (m)",
      datasets: phaseDatasets,
      yBeginAtZero: false
    },
    "span-cubed": {
      xTitle: "Panjang tumpuan pangkat tiga, L³ (m³)",
      yTitle: "Lendutan batang, y (m)",
      datasets: spanDatasets
    },
    "inverse-thickness-cubed": {
      xTitle: "Kebalikan tebal pangkat tiga, 1/d³ (m⁻³)",
      yTitle: "Lendutan batang, y (m)",
      datasets: thicknessDatasets
    },
    "inverse-width": {
      xTitle: "Kebalikan lebar, 1/b (m⁻¹)",
      yTitle: "Lendutan batang, y (m)",
      datasets: widthDatasets
    },
    "stress-strain": {
      xTitle: "Regangan, ε",
      yTitle: "Tegangan, σ (Pa)",
      datasets: stressStrainDatasets
    }
  };

  canvases.forEach((canvas) => {
    const chartName = canvas.dataset.elasticityChart;
    const status = main.querySelector(`[data-elasticity-chart-status="${chartName}"]`);
    const spec = chartSpecs[chartName];
    if (!records.length) {
      status.textContent = "Grafik akan tampil setelah data percobaan disimpan.";
      status.hidden = false;
      canvas.hidden = true;
      return;
    }
    if (typeof window.Chart !== "function") {
      status.textContent = "Grafik tidak tersedia karena Chart.js gagal dimuat. Tabel riwayat tetap dapat digunakan.";
      status.hidden = false;
      canvas.hidden = true;
      console.error("Chart.js tidak tersedia; grafik elastisitas tidak dapat ditampilkan.");
      return;
    }
    if (!spec || !spec.datasets.some((dataset) => dataset.data.length)) {
      status.textContent = "Belum ada data yang dapat ditampilkan pada grafik ini.";
      status.hidden = false;
      canvas.hidden = true;
      return;
    }

    try {
      canvas.hidden = false;
      status.hidden = true;
      setChartCanvasHeight(canvas, spec.datasets.length);
      const chart = new window.Chart(canvas, {
        type: "scatter",
        data: { datasets: spec.datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "nearest", intersect: true },
          plugins: {
            legend: { position: "bottom" },
            tooltip: {
              callbacks: {
                label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)}, ${formatChartNumber(context.parsed.y)})`
              }
            }
          },
          scales: {
            x: {
              type: "linear",
              title: { display: true, text: spec.xTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            },
            y: {
              beginAtZero: spec.yBeginAtZero !== false,
              title: { display: true, text: spec.yTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            }
          }
        }
      });
      elasticityCharts.push(chart);
    } catch (error) {
      canvas.hidden = true;
      status.textContent = "Grafik gagal ditampilkan. Tabel riwayat tetap dapat digunakan.";
      status.hidden = false;
      console.error(`Grafik elastisitas ${chartName} gagal dibuat.`, error);
    }
  });
}

function setupDiffractionChart() {
  diffractionCharts.forEach((chart) => chart.destroy());
  diffractionCharts = [];
  const canvas = main.querySelector("canvas[data-diffraction-chart]");
  if (!canvas) return;
  setupDiffractionVoltageChart();
  const status = main.querySelector("[data-diffraction-chart-status]");
  const records = state.diffractionRecords;
  if (!records.length) {
    status.textContent = "Grafik tampil setelah data pengukuran disimpan.";
    status.hidden = false;
    canvas.hidden = true;
    return;
  }
  if (typeof window.Chart !== "function") {
    status.textContent = "Grafik tidak tersedia karena Chart.js gagal dimuat. Tabel dan hasil analisis tetap dapat digunakan.";
    status.hidden = false;
    canvas.hidden = true;
    console.error("Chart.js tidak tersedia; grafik difraksi elektron tidak dapat ditampilkan.");
    return;
  }

  const rootStyle = getComputedStyle(document.documentElement);
  const innerColor = rootStyle.getPropertyValue("--chart-blue").trim() || "#1769AA";
  const outerColor = rootStyle.getPropertyValue("--chart-teal").trim() || "#008C95";
  const regressionColor = rootStyle.getPropertyValue("--chart-regression").trim() || "#C62F5D";
  const innerPoints = records.map((record) => ({
    x: record.inverseSqrtVoltageVMinusHalf,
    y: record.innerDiameterMm
  })).sort((first, second) => first.x - second.x);
  const outerPoints = records.map((record) => ({
    x: record.inverseSqrtVoltageVMinusHalf,
    y: record.outerDiameterMm
  })).sort((first, second) => first.x - second.x);
  const datasets = [
    {
      label: "Cincin dalam D₁",
      data: innerPoints,
      backgroundColor: innerColor,
      borderColor: innerColor,
      borderWidth: 2,
      pointRadius: 5,
      showLine: true
    },
    {
      label: "Cincin luar D₂",
      data: outerPoints,
      backgroundColor: outerColor,
      borderColor: outerColor,
      borderWidth: 2,
      pointRadius: 5,
      showLine: true
    }
  ];
  const regressionDataset = (label, points) => {
    const regression = linearRegression(points);
    if (!regression) return;
    datasets.push({
      label,
      data: [
        { x: regression.minX, y: regression.slope * regression.minX + regression.intercept },
        { x: regression.maxX, y: regression.slope * regression.maxX + regression.intercept }
      ],
      borderColor: regressionColor,
      backgroundColor: regressionColor,
      borderWidth: 2.5,
      borderDash: [7, 4],
      pointRadius: 0,
      showLine: true
    });
  };
  regressionDataset("Regresi D₁", innerPoints);
  regressionDataset("Regresi D₂", outerPoints);

  try {
    canvas.hidden = false;
    status.hidden = true;
    setChartCanvasHeight(canvas, datasets.length);
    const chart = new window.Chart(canvas, {
      type: "scatter",
      data: { datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "nearest", intersect: true },
        plugins: {
          legend: { position: "bottom" },
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)}, ${formatChartNumber(context.parsed.y)} mm)`
            }
          }
        },
        scales: {
          x: {
            type: "linear",
            title: { display: true, text: "1/√V (V⁻⁰·⁵)" },
            ticks: { callback: (value) => formatChartNumber(Number(value)) }
          },
          y: {
            beginAtZero: true,
            title: { display: true, text: "Diameter cincin (mm)" },
            ticks: { callback: (value) => formatChartNumber(Number(value)) }
          }
        }
      }
    });
    diffractionCharts.push(chart);
  } catch (error) {
    canvas.hidden = true;
    status.textContent = "Grafik gagal ditampilkan. Tabel dan hasil analisis tetap dapat digunakan.";
    status.hidden = false;
    console.error("Grafik difraksi elektron gagal dibuat.", error);
  }
}

function setupDiffractionVoltageChart() {
  const canvas = main.querySelector("canvas[data-diffraction-voltage-chart]");
  if (!canvas) return;
  const status = main.querySelector("[data-diffraction-voltage-chart-status]");
  const records = state.diffractionRecords;
  if (!records.length) {
    status.textContent = "Grafik tampil setelah data pengukuran disimpan.";
    status.hidden = false;
    canvas.hidden = true;
    return;
  }
  if (typeof window.Chart !== "function") {
    status.textContent = "Grafik tidak tersedia karena Chart.js gagal dimuat. Tabel dan hasil analisis tetap dapat digunakan.";
    status.hidden = false;
    canvas.hidden = true;
    console.error("Chart.js tidak tersedia; grafik tegangan terhadap diameter difraksi tidak dapat ditampilkan.");
    return;
  }

  const rootStyle = getComputedStyle(document.documentElement);
  const innerColor = rootStyle.getPropertyValue("--chart-blue").trim() || "#1769AA";
  const outerColor = rootStyle.getPropertyValue("--chart-teal").trim() || "#008C95";
  const innerPoints = records.map((record) => ({
    x: record.acceleratingVoltageKV,
    y: record.innerDiameterMm
  })).sort((first, second) => first.x - second.x);
  const outerPoints = records.map((record) => ({
    x: record.acceleratingVoltageKV,
    y: record.outerDiameterMm
  })).sort((first, second) => first.x - second.x);

  try {
    canvas.hidden = false;
    status.hidden = true;
    setChartCanvasHeight(canvas, 2);
    const chart = new window.Chart(canvas, {
      type: "scatter",
      data: {
        datasets: [
          {
            label: "Cincin dalam D₁",
            data: innerPoints,
            backgroundColor: innerColor,
            borderColor: innerColor,
            borderWidth: 2,
            pointRadius: 5,
            showLine: true
          },
          {
            label: "Cincin luar D₂",
            data: outerPoints,
            backgroundColor: outerColor,
            borderColor: outerColor,
            borderWidth: 2,
            pointRadius: 5,
            showLine: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "nearest", intersect: true },
        plugins: {
          legend: { position: "bottom" },
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)} kV, ${formatChartNumber(context.parsed.y)} mm)`
            }
          }
        },
        scales: {
          x: {
            type: "linear",
            title: { display: true, text: "Tegangan pemercepat, V (kV)" },
            ticks: { callback: (value) => formatChartNumber(Number(value)) }
          },
          y: {
            beginAtZero: true,
            title: { display: true, text: "Diameter cincin, D (mm)" },
            ticks: { callback: (value) => formatChartNumber(Number(value)) }
          }
        }
      }
    });
    diffractionCharts.push(chart);
  } catch (error) {
    canvas.hidden = true;
    status.textContent = "Grafik gagal ditampilkan. Tabel dan hasil analisis tetap dapat digunakan.";
    status.hidden = false;
    console.error("Grafik tegangan terhadap diameter difraksi gagal dibuat.", error);
  }
}

function pendulumTheoryPeriod(lengthM, gravityMPerS2, angleDeg = 0) {
  const angleRad = angleDeg * Math.PI / 180;
  const angleSquared = angleRad ** 2;
  const correction = 1
    + angleSquared / 16
    + 11 * angleSquared ** 2 / 3072
    + 173 * angleSquared ** 3 / 737280
    + 22931 * angleSquared ** 4 / 1321205760;
  return 2 * Math.PI * Math.sqrt(lengthM / gravityMPerS2) * correction;
}

function setupPendulumCharts() {
  pendulumCharts.forEach((chart) => chart.destroy());
  pendulumCharts = [];
  const canvases = main.querySelectorAll("canvas[data-pendulum-chart]");
  if (!canvases.length) return;
  const records = state.pendulumRecords;
  const lengthRecords = records.filter((record) => record.variationMode === "length");
  const massGroups = pendulumControlGroups(
    records,
    "mass",
    ["lengthM", "initialAngleDeg", "referenceGravityMPerS2"]
  );
  const angleGroups = pendulumControlGroups(
    records,
    "angle",
    ["lengthM", "massKg", "referenceGravityMPerS2"]
  );
  const rootStyle = getComputedStyle(document.documentElement);
  const colors = [
    rootStyle.getPropertyValue("--chart-blue").trim() || "#1769AA",
    rootStyle.getPropertyValue("--chart-teal").trim() || "#008C95",
    rootStyle.getPropertyValue("--chart-orange").trim() || "#D96800",
    rootStyle.getPropertyValue("--chart-purple").trim() || "#7954A1"
  ];
  const regressionColor = rootStyle.getPropertyValue("--chart-regression").trim() || "#C62F5D";
  const sortPoints = (points) => [...points].sort((first, second) => first.x - second.x);
  const makeCurve = (minimum, maximum, calculateY, samples = 40) => {
    const minX = minimum === maximum ? Math.max(0, minimum * 0.8) : minimum;
    const maxX = minimum === maximum ? maximum * 1.2 : maximum;
    return Array.from({ length: samples + 1 }, (_, index) => {
      const x = minX + (maxX - minX) * index / samples;
      return { x, y: calculateY(x) };
    });
  };
  const chartDefinitions = {
    "length-period-squared": {
      records: lengthRecords,
      xTitle: "Panjang tali, L (m)",
      yTitle: "Kuadrat periode, T² (s²)",
      yBeginAtZero: true,
      createDatasets: () => {
        const points = lengthRecords.map((record) => ({ x: record.lengthM, y: record.periodSquaredS2 }));
        const datasets = [{
          label: "Data pengukuran",
          data: sortPoints(points),
          backgroundColor: colors[0],
          borderColor: colors[0],
          pointRadius: 5,
          showLine: false
        }];
        const regression = linearRegression(points);
        if (regression && regression.slope > 0) {
          datasets.push({
            label: "Regresi linear",
            data: [
              { x: regression.minX, y: regression.slope * regression.minX + regression.intercept },
              { x: regression.maxX, y: regression.slope * regression.maxX + regression.intercept }
            ],
            backgroundColor: regressionColor,
            borderColor: regressionColor,
            borderWidth: 2.5,
            borderDash: [7, 4],
            pointRadius: 0,
            showLine: true
          });
        }
        return datasets;
      }
    },
    "length-period": {
      records: lengthRecords,
      xTitle: "Panjang tali, L (m)",
      yTitle: "Periode, T (s)",
      yBeginAtZero: true,
      createDatasets: () => {
        const points = lengthRecords.map((record) => ({ x: record.lengthM, y: record.periodS }));
        const minLength = Math.min(...lengthRecords.map((record) => record.lengthM));
        const maxLength = Math.max(...lengthRecords.map((record) => record.lengthM));
        const gravity = pendulumMean(lengthRecords.map((record) => record.referenceGravityMPerS2));
        const angles = lengthRecords
          .map((record) => record.initialAngleDeg)
          .filter((value) => value !== null);
        const angle = angles.length ? pendulumMean(angles) : 0;
        return [
          {
            label: "Data pengukuran",
            data: sortPoints(points),
            backgroundColor: colors[0],
            borderColor: colors[0],
            pointRadius: 5,
            showLine: false
          },
          {
            label: "Kurva teori T ∝ √L",
            data: makeCurve(minLength, maxLength, (length) => pendulumTheoryPeriod(length, gravity, angle)),
            backgroundColor: colors[1],
            borderColor: colors[1],
            borderWidth: 2.5,
            pointRadius: 0,
            showLine: true,
            tension: 0.2
          }
        ];
      }
    },
    "mass-period": {
      records: records.filter((record) => record.variationMode === "mass"),
      xTitle: "Massa beban, m (kg)",
      yTitle: "Periode, T (s)",
      yBeginAtZero: false,
      createDatasets: () => massGroups.flatMap((group, index) => {
        const color = colors[index % colors.length];
        const points = group.records.map((record) => ({ x: record.massKg, y: record.periodS }));
        const averagePeriod = pendulumMean(group.records.map((record) => record.periodS));
        const masses = group.records.map((record) => record.massKg);
        const minMass = Math.min(...masses);
        const maxMass = Math.max(...masses);
        return [
          {
            label: `Pengukuran · L ${formatMeasurement(group.lengthM)} m, θ ${formatMeasurement(group.initialAngleDeg)}°`,
            data: sortPoints(points),
            backgroundColor: color,
            borderColor: color,
            pointRadius: 5,
            showLine: false
          },
          ...(new Set(masses).size >= 2 ? [{
            label: `Rata-rata T · kondisi ${index + 1}`,
            data: [{ x: minMass, y: averagePeriod }, { x: maxMass, y: averagePeriod }],
            backgroundColor: color,
            borderColor: color,
            borderDash: [6, 4],
            borderWidth: 2,
            pointRadius: 0,
            showLine: true
          }] : [])
        ];
      })
    },
    "angle-period": {
      records: records.filter((record) => record.variationMode === "angle"),
      xTitle: "Sudut simpangan awal, θ (°)",
      yTitle: "Periode, T (s)",
      yBeginAtZero: false,
      createDatasets: () => angleGroups.flatMap((group, index) => {
        const color = colors[index % colors.length];
        const points = group.records.map((record) => ({
          x: record.initialAngleDeg,
          y: record.periodS
        }));
        const maxAngle = Math.max(...group.records.map((record) => record.initialAngleDeg));
        return [
          {
            label: `Data pengukuran · L ${formatMeasurement(group.lengthM)} m, m ${formatMeasurement(group.massKg)} kg`,
            data: sortPoints(points),
            backgroundColor: color,
            borderColor: color,
            pointRadius: 5,
            showLine: false
          },
          {
            label: `Kurva teori sudut · kondisi ${index + 1}`,
            data: makeCurve(
              0,
              Math.max(15, maxAngle),
              (angle) => pendulumTheoryPeriod(group.lengthM, group.referenceGravityMPerS2, angle)
            ),
            backgroundColor: color,
            borderColor: color,
            borderDash: [6, 4],
            borderWidth: 2,
            pointRadius: 0,
            showLine: true,
            tension: 0.2
          }
        ];
      })
    }
  };

  if (typeof window.Chart !== "function") {
    canvases.forEach((canvas) => {
      const status = main.querySelector(`[data-pendulum-chart-status="${canvas.dataset.pendulumChart}"]`);
      status.textContent = "Grafik tidak tersedia karena Chart.js gagal dimuat. Tabel dan hasil analisis tetap dapat digunakan.";
      status.hidden = false;
      canvas.hidden = true;
    });
    console.error("Chart.js tidak tersedia; grafik eksperimen bandul tidak dapat ditampilkan.");
    return;
  }

  canvases.forEach((canvas) => {
    const chartName = canvas.dataset.pendulumChart;
    const definition = chartDefinitions[chartName];
    const status = main.querySelector(`[data-pendulum-chart-status="${chartName}"]`);
    if (!definition.records.length) {
      status.textContent = "Grafik tampil setelah data pada mode ini disimpan.";
      status.hidden = false;
      canvas.hidden = true;
      return;
    }

    try {
      canvas.hidden = false;
      status.hidden = true;
      const datasets = definition.createDatasets();
      setChartCanvasHeight(canvas, datasets.length);
      const chart = new window.Chart(canvas, {
        type: "scatter",
        data: { datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "nearest", intersect: true },
          plugins: {
            legend: { position: "bottom" },
            tooltip: {
              callbacks: {
                label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)}, ${formatChartNumber(context.parsed.y)})`
              }
            }
          },
          scales: {
            x: {
              type: "linear",
              title: { display: true, text: definition.xTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            },
            y: {
              beginAtZero: definition.yBeginAtZero,
              title: { display: true, text: definition.yTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            }
          }
        }
      });
      pendulumCharts.push(chart);
    } catch (error) {
      canvas.hidden = true;
      status.textContent = "Grafik gagal ditampilkan. Tabel dan hasil analisis tetap dapat digunakan.";
      status.hidden = false;
      console.error(`Grafik bandul "${chartName}" gagal dibuat.`, error);
    }
  });
}

/* =========================================================
   7. INTERAKSI: FORM, NAVIGASI, PENCARIAN, PROGRES
   ========================================================= */
function updateHomeHeader() {
  if (scrollResetPending) return;
  const header = main.querySelector(".home-hero");
  if (!header) return;
  if (!header.dataset.expandedHeight) {
    const expandedHeight = header.getBoundingClientRect().height;
    header.dataset.expandedHeight = String(expandedHeight);
    header.nextElementSibling.style.setProperty(
      "--home-hero-collapse-space",
      `${Math.max(0, expandedHeight - 54)}px`
    );
  }
  const isCompact = header.classList.contains("is-compact");
  if (!isCompact && main.scrollTop > 24) {
    header.classList.add("is-compact");
  } else if (isCompact && main.scrollTop < 6) {
    header.classList.remove("is-compact");
  }
}

function updateWelcomeHeader() {
  if (scrollResetPending) return;
  const header = main.querySelector(".welcome-header");
  if (!header) return;
  const spacer = header.nextElementSibling;
  if (!spacer) return;
  if (!header.dataset.expandedHeight) {
    const expandedHeight = header.getBoundingClientRect().height;
    header.dataset.expandedHeight = String(expandedHeight);
    spacer.style.setProperty(
      "--welcome-header-collapse-space",
      `${Math.max(0, expandedHeight - 52)}px`
    );
  }

  const isCompact = header.classList.contains("is-compact");
  const shouldCompact = isCompact ? main.scrollTop >= 6 : main.scrollTop > 24;
  if (shouldCompact === isCompact) return;

  const expandedHeight = Number(header.dataset.expandedHeight);
  const compactHeight = 52;
  const currentHeaderHeight = header.getBoundingClientRect().height;
  const currentSpacerHeight = spacer.getBoundingClientRect().height;
  const targetHeaderHeight = shouldCompact ? compactHeight : expandedHeight;
  const targetSpacerHeight = shouldCompact ? Math.max(0, expandedHeight - compactHeight) : 0;
  const movingElements = [
    header.querySelector(".brand-mark"),
    header.querySelector("h1"),
    header.querySelector(".theme-button")
  ].filter(Boolean);
  const previousPositions = movingElements.map((element) => element.getBoundingClientRect());

  header.classList.toggle("is-compact", shouldCompact);

  if (typeof header.animate === "function") {
    const headerAnimation = header.animate([
      { height: `${currentHeaderHeight}px` },
      { height: `${targetHeaderHeight}px` }
    ], { duration: 220, easing: "ease", fill: "both" });
    headerAnimation.onfinish = () => headerAnimation.cancel();
    if (currentSpacerHeight !== targetSpacerHeight) {
      const spacerAnimation = spacer.animate([
        { height: `${currentSpacerHeight}px` },
        { height: `${targetSpacerHeight}px` }
      ], { duration: 220, easing: "ease", fill: "both" });
      spacerAnimation.onfinish = () => spacerAnimation.cancel();
    }
  }

  movingElements.forEach((element, index) => {
    const previous = previousPositions[index];
    const current = element.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if ((offsetX === 0 && offsetY === 0) || typeof element.animate !== "function") return;
    element.animate([
      { transform: `translate(${offsetX}px, ${offsetY}px)` },
      { transform: "translate(0, 0)" }
    ], { duration: 220, easing: "ease" });
  });
}

function updateLessonHeader() {
  if (scrollResetPending) return;
  const header = main.querySelector(".lesson-header");
  if (!header) return;
  const spacer = header.nextElementSibling;
  if (spacer && !header.dataset.expandedHeight) {
    const expandedHeight = header.getBoundingClientRect().height;
    header.dataset.expandedHeight = String(expandedHeight);
    spacer.style.setProperty(
      "--lesson-header-collapse-space",
      `${Math.max(0, expandedHeight - 52)}px`
    );
  }
  const isCompact = header.classList.contains("is-compact");
  const shouldCompact = isCompact ? main.scrollTop >= 6 : main.scrollTop > 24;
  if (shouldCompact === isCompact) return;

  const expandedHeight = Number(header.dataset.expandedHeight);
  const compactHeight = 52;
  const currentHeaderHeight = header.getBoundingClientRect().height;
  const currentSpacerHeight = spacer ? spacer.getBoundingClientRect().height : 0;
  const targetHeaderHeight = shouldCompact ? compactHeight : expandedHeight;
  const targetSpacerHeight = shouldCompact ? Math.max(0, expandedHeight - compactHeight) : 0;
  const movingElements = [
    header.querySelector(".back-button"),
    header.querySelector(".lesson-heading"),
    header.querySelector(".theme-button")
  ].filter(Boolean);
  const previousPositions = movingElements.map((element) => element.getBoundingClientRect());

  header.classList.toggle("is-compact", shouldCompact);

  if (typeof header.animate === "function") {
    const headerAnimation = header.animate([
      { height: `${currentHeaderHeight}px` },
      { height: `${targetHeaderHeight}px` }
    ], { duration: 220, easing: "ease", fill: "both" });
    headerAnimation.onfinish = () => headerAnimation.cancel();
    if (spacer && currentSpacerHeight !== targetSpacerHeight) {
      const spacerAnimation = spacer.animate([
        { height: `${currentSpacerHeight}px` },
        { height: `${targetSpacerHeight}px` }
      ], { duration: 220, easing: "ease", fill: "both" });
      spacerAnimation.onfinish = () => spacerAnimation.cancel();
    }
  }

  movingElements.forEach((element, index) => {
    const previous = previousPositions[index];
    const current = element.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if (offsetX === 0 && offsetY === 0) return;
    if (typeof element.animate !== "function") return;
    element.animate([
      { transform: `translate(${offsetX}px, ${offsetY}px)` },
      { transform: "translate(0, 0)" }
    ], { duration: 220, easing: "ease" });
  });
}

function updateLibraryHeader() {
  if (scrollResetPending) return;
  const header = main.querySelector(".library-header");
  if (!header) return;
  const spacer = header.nextElementSibling;
  if (spacer && !header.dataset.expandedHeight) {
    const expandedHeight = header.getBoundingClientRect().height;
    header.dataset.expandedHeight = String(expandedHeight);
    spacer.style.setProperty(
      "--library-header-collapse-space",
      `${Math.max(0, expandedHeight - 52)}px`
    );
  }

  const isCompact = header.classList.contains("is-compact");
  const shouldCompact = isCompact ? main.scrollTop >= 6 : main.scrollTop > 24;
  if (shouldCompact === isCompact) return;

  const expandedHeight = Number(header.dataset.expandedHeight);
  const compactHeight = 52;
  const currentHeaderHeight = header.getBoundingClientRect().height;
  const currentSpacerHeight = spacer ? spacer.getBoundingClientRect().height : 0;
  const targetHeaderHeight = shouldCompact ? compactHeight : expandedHeight;
  const targetSpacerHeight = shouldCompact ? Math.max(0, expandedHeight - compactHeight) : 0;
  const movingElements = [
    header.querySelector(".eyebrow"),
    header.querySelector(".theme-button")
  ].filter(Boolean);
  const previousPositions = movingElements.map((element) => element.getBoundingClientRect());

  header.classList.toggle("is-compact", shouldCompact);

  if (typeof header.animate === "function") {
    const headerAnimation = header.animate([
      { height: `${currentHeaderHeight}px` },
      { height: `${targetHeaderHeight}px` }
    ], { duration: 220, easing: "ease", fill: "both" });
    headerAnimation.onfinish = () => headerAnimation.cancel();
    if (spacer && currentSpacerHeight !== targetSpacerHeight) {
      const spacerAnimation = spacer.animate([
        { height: `${currentSpacerHeight}px` },
        { height: `${targetSpacerHeight}px` }
      ], { duration: 220, easing: "ease", fill: "both" });
      spacerAnimation.onfinish = () => spacerAnimation.cancel();
    }
  }

  movingElements.forEach((element, index) => {
    const previous = previousPositions[index];
    const current = element.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if (offsetX === 0 && offsetY === 0) return;
    if (typeof element.animate !== "function") return;
    element.animate([
      { transform: `translate(${offsetX}px, ${offsetY}px)` },
      { transform: "translate(0, 0)" }
    ], { duration: 220, easing: "ease" });
  });
}

main.addEventListener("scroll", updateWelcomeHeader, { passive: true });
main.addEventListener("scroll", updateHomeHeader, { passive: true });
main.addEventListener("scroll", updateLessonHeader, { passive: true });
main.addEventListener("scroll", updateLibraryHeader, { passive: true });

function startLearning(name) {
  state.name = name.trim() || "Pelajar";
  state.screen = "home";
  state.activeTab = "home";
  state.homeQuote = randomHomeQuote();
  saveState();
  render();
}

function deleteViscosityRecord(index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.viscosityRecords.length) {
    console.error("Nomor baris riwayat viskositas tidak valid.");
    return;
  }
  state.viscosityRecords.splice(index, 1);
  saveState();
  refreshViscosityOutputs();
}

function resetViscosityRecords() {
  if (!state.viscosityRecords.length) return;
  if (!window.confirm("Hapus seluruh riwayat percobaan viskositas?")) return;
  state.viscosityRecords = [];
  saveState();
  refreshViscosityOutputs();
}

function deleteElasticityRecord(index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.elasticityRecords.length) {
    console.error("Nomor baris riwayat elastisitas tidak valid.");
    return;
  }
  state.elasticityRecords.splice(index, 1);
  saveState();
  refreshElasticityOutputs();
}

function resetElasticityRecords() {
  if (!state.elasticityRecords.length) return;
  if (!window.confirm("Hapus seluruh riwayat percobaan elastisitas?")) return;
  state.elasticityRecords = [];
  saveState();
  refreshElasticityOutputs();
}

function deleteDiffractionRecord(index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.diffractionRecords.length) {
    console.error("Nomor baris riwayat difraksi elektron tidak valid.");
    return;
  }
  state.diffractionRecords.splice(index, 1);
  if (!state.diffractionRecords.length) state.diffractionSessionHasNewData = false;
  saveState();
  refreshDiffractionOutputs();
}

function resetDiffractionRecords() {
  if (!state.diffractionRecords.length) return;
  if (!window.confirm("Hapus seluruh riwayat percobaan difraksi elektron?")) return;
  state.diffractionRecords = [];
  state.diffractionSessionHasNewData = false;
  saveState();
  refreshDiffractionOutputs();
}

function deletePendulumRecord(index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.pendulumRecords.length) {
    console.error("Nomor baris riwayat bandul tidak valid.");
    return;
  }
  state.pendulumRecords.splice(index, 1);
  if (!state.pendulumRecords.length) state.pendulumSessionHasNewData = false;
  saveState();
  refreshPendulumOutputs();
}

function resetPendulumRecords() {
  if (!state.pendulumRecords.length) return;
  if (!window.confirm("Hapus seluruh riwayat eksperimen bandul?")) return;
  state.pendulumRecords = [];
  state.pendulumSessionHasNewData = false;
  saveState();
  refreshPendulumOutputs();
}

function formatExportTimestamp(date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()}_${pad(date.getHours())}.${pad(date.getMinutes())}.${pad(date.getSeconds())}`;
}

function createExportWorksheet(headers, rows) {
  const worksheet = window.XLSX.utils.aoa_to_sheet([headers, ...rows]);
  worksheet["!cols"] = headers.map((header, columnIndex) => {
    const longestValue = rows.reduce((longest, row) => {
      const value = row[columnIndex];
      return Math.max(longest, value === null ? 0 : String(value).length);
    }, header.length);
    return { wch: Math.min(255, Math.max(12, longestValue + 2)) };
  });
  worksheet["!autofilter"] = { ref: worksheet["!ref"] };
  return worksheet;
}

function exportViscosityRecords() {
  if (!state.viscosityRecords.length) {
    console.warn("Tidak ada riwayat viskositas untuk diekspor.");
    return;
  }
  if (!window.XLSX) {
    const message = "Ekspor Excel tidak tersedia karena pustaka spreadsheet gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.";
    const feedback = main.querySelector("[data-viscosity-feedback]");
    if (feedback) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.classList.add("is-warning");
      feedback.classList.remove("is-success");
    }
    console.error(message);
    return;
  }

  const headers = [
    "Nomor Percobaan",
    "Fluida",
    "Rapat Massa Fluida (kg/m³)",
    "Suhu Fluida (°C)",
    "Bahan Bola",
    "Rapat Massa Bola (kg/m³)",
    "Diameter Bola (mm)",
    "Diameter Dalam Tabung (cm)",
    "Jarak Tempuh (cm)",
    "Waktu Jatuh (s)",
    "Gravitasi (m/s²)",
    "r (m)",
    "r² (m²)",
    "v (m/s)",
    "η standar (Pa·s)",
    "η standar (Poise)",
    "η terkoreksi (Pa·s)",
    "η terkoreksi (Poise)",
    "Koreksi Ladenburg"
  ];
  const rows = state.viscosityRecords.map((record, index) => [
    index + 1,
    record.fluidLabel,
    record.fluidDensityKgM3,
    record.temperatureC,
    record.ballLabel,
    record.ballDensityKgM3,
    record.ballDiameterMm,
    record.tubeDiameterCm,
    record.distanceCm,
    record.fallTimeS,
    record.gravityMPerS2,
    record.radiusM,
    record.radiusSquaredM2,
    record.terminalVelocityMPerS,
    record.viscosityPaS,
    record.viscosityPaS * 10,
    record.correctedViscosityPaS,
    record.correctedViscosityPaS === null ? "" : record.correctedViscosityPaS * 10,
    record.wallCorrection ? "Ya" : "Tidak"
  ]);
  const detailHeaders = [
    "Percobaan",
    "Fluida",
    "Suhu (°C)",
    "η yang diperoleh (Pa·s)"
  ];
  const detailRows = state.viscosityRecords.map((record, index) => [
    index + 1,
    record.fluidLabel,
    record.temperatureC,
    record.viscosityPaS
  ]);
  try {
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(headers, rows),
      "Riwayat Viskositas"
    );
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(detailHeaders, detailRows),
      "Rincian Viskositas"
    );
    const file = window.XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([file], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `riwayat-viskositas-${formatExportTimestamp()}.xlsx`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  } catch (error) {
    const message = "File Excel gagal dibuat. Riwayat percobaan tetap tersimpan di browser.";
    const feedback = main.querySelector("[data-viscosity-feedback]");
    if (feedback) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.classList.add("is-warning");
      feedback.classList.remove("is-success");
    }
    console.error(message, error);
  }
}

function exportElasticityRecords() {
  if (!state.elasticityRecords.length) {
    console.warn("Tidak ada riwayat elastisitas untuk diekspor.");
    return;
  }
  if (!window.XLSX) {
    const message = "Ekspor Excel tidak tersedia karena pustaka spreadsheet gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.";
    const form = main.querySelector('[data-form="elasticity-data"]');
    if (form) showElasticityFeedback(form, message, "is-warning");
    console.error(message);
    return;
  }

  const headers = [
    "Nomor Percobaan",
    "Fase Pembebanan",
    "Jarak Tumpuan (m)",
    "Lebar Penampang (m)",
    "Tebal Penampang (m)",
    "Jarak Cermin ke Skala (m)",
    "Panjang Lengan Tuas (m)",
    "Gravitasi (m/s²)",
    "Massa Beban (kg)",
    "Skala Awal S₀ (m)",
    "Skala Akhir S₁ (m)",
    "Gaya Beban F (N)",
    "Pergeseran Skala ΔS (m)",
    "Lendutan y (m)",
    "Modulus Young E (Pa)",
    "Modulus Young E (GPa)"
  ];
  const rows = state.elasticityRecords.map((record, index) => [
    index + 1,
    record.loadPhase === "unloading" ? "Pengurangan beban" : "Penambahan beban",
    record.spanLengthM,
    record.widthM,
    record.thicknessM,
    record.mirrorDistanceM,
    record.leverArmM,
    record.gravityMPerS2,
    record.massKg,
    record.initialScaleM,
    record.finalScaleM,
    record.weightN,
    record.scaleShiftM,
    record.deflectionM,
    record.elasticModulusPa,
    record.elasticModulusPa / 1e9
  ]);
  const detailHeaders = [
    "Percobaan",
    "Fase",
    "Massa (kg)",
    "Gaya (N)",
    "ΔS (m)",
    "y (m)",
    "E (Pa)",
    "Galat (%)"
  ];
  const detailRows = state.elasticityRecords.map((record, index) => [
    index + 1,
    record.loadPhase === "unloading" ? "Pengurangan" : "Penambahan",
    record.massKg,
    record.weightN,
    record.scaleShiftM,
    record.deflectionM,
    record.elasticModulusPa,
    Number.isFinite(state.elasticityTheoryPa) && state.elasticityTheoryPa > 0
      ? viscosityDeviationPercent(record.elasticModulusPa, state.elasticityTheoryPa)
      : ""
  ]);
  try {
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(headers, rows),
      "Riwayat Elastisitas"
    );
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(detailHeaders, detailRows),
      "Rincian Elastisitas"
    );
    const file = window.XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([file], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `riwayat-elastisitas-${formatExportTimestamp()}.xlsx`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  } catch (error) {
    const message = "File Excel gagal dibuat. Riwayat percobaan tetap tersimpan di browser.";
    const form = main.querySelector('[data-form="elasticity-data"]');
    if (form) showElasticityFeedback(form, message, "is-warning");
    console.error(message, error);
  }
}

function exportDiffractionRecords() {
  if (!state.diffractionRecords.length) {
    console.warn("Tidak ada riwayat difraksi elektron untuk diekspor.");
    return;
  }
  if (!window.XLSX) {
    const message = "Ekspor Excel tidak tersedia karena pustaka spreadsheet gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.";
    const form = main.querySelector('[data-form="diffraction-data"]');
    if (form) showDiffractionFeedback(form, message, "is-warning");
    console.error(message);
    return;
  }

  const headers = [
    "Percobaan",
    "Panjang Tabung L (mm)",
    "Tegangan V (kV)",
    "Tegangan V (V)",
    "Diameter Dalam D₁ (mm)",
    "Diameter Luar D₂ (mm)",
    "λ de Broglie teori (nm)",
    "Sudut θ₁ (derajat)",
    "Sudut θ₂ (derajat)",
    "Jarak Kisi d₁ exp (nm)",
    "Jarak Kisi d₂ exp (nm)",
    "1/√V (V⁻⁰·⁵)"
  ];
  const rows = state.diffractionRecords.map((record, index) => [
    index + 1,
    record.tubeLengthMm,
    record.acceleratingVoltageKV,
    record.acceleratingVoltageV,
    record.innerDiameterMm,
    record.outerDiameterMm,
    record.deBroglieWavelengthNm,
    record.thetaInnerDeg,
    record.thetaOuterDeg,
    record.latticeSpacingInnerNm,
    record.latticeSpacingOuterNm,
    record.inverseSqrtVoltageVMinusHalf
  ]);
  const analysis = electronDiffractionAnalysis(state.diffractionRecords);
  const summaryHeaders = ["Hasil Analisis", "Nilai", "Satuan / Keterangan"];
  const summaryRows = [
    ["Rata-rata d₁", analysis.averageInnerNm, "nm"],
    ["Referensi d₁", INNER_LATTICE_REFERENCE_NM, "nm"],
    ["Galat d₁", analysis.innerErrorPercent, "%"],
    ["Rata-rata d₂", analysis.averageOuterNm, "nm"],
    ["Referensi d₂", OUTER_LATTICE_REFERENCE_NM, "nm"],
    ["Galat d₂", analysis.outerErrorPercent, "%"],
    ["Slope regresi D₁", analysis.innerRegression?.slope ?? "", "mm·V⁰·⁵"],
    ["R² regresi D₁", analysis.innerRegression?.rSquared ?? "", ""],
    ["Slope regresi D₂", analysis.outerRegression?.slope ?? "", "mm·V⁰·⁵"],
    ["R² regresi D₂", analysis.outerRegression?.rSquared ?? "", ""],
    ["Kesimpulan", analysis.conclusion, ""]
  ];

  try {
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(headers, rows),
      "Data Difraksi"
    );
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(summaryHeaders, summaryRows),
      "Analisis Difraksi"
    );
    const file = window.XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([file], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `riwayat-difraksi-elektron-${formatExportTimestamp()}.xlsx`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  } catch (error) {
    const message = "File Excel gagal dibuat. Riwayat percobaan tetap tersimpan di browser.";
    const form = main.querySelector('[data-form="diffraction-data"]');
    if (form) showDiffractionFeedback(form, message, "is-warning");
    console.error(message, error);
  }
}

function exportPendulumRecords() {
  if (!state.pendulumRecords.length) {
    console.warn("Tidak ada riwayat eksperimen bandul untuk diekspor.");
    return;
  }
  if (!window.XLSX) {
    const message = "Ekspor Excel tidak tersedia karena pustaka spreadsheet gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.";
    const feedback = main.querySelector("[data-pendulum-feedback]");
    if (feedback) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.classList.add("is-warning");
      feedback.classList.remove("is-success");
    }
    console.error(message);
    return;
  }

  const analysis = analyzePendulumExperiment(state.pendulumRecords);
  const headers = [
    "Percobaan",
    "Mode Variasi",
    "Jumlah Ayunan n",
    "Gravitasi Referensi (m/s²)",
    "Panjang Tali L (m)",
    "Massa Beban (kg)",
    "Sudut Simpangan (derajat)",
    "Waktu t1 (s)",
    "Waktu t2 (s)",
    "Waktu t3 (s)",
    "Waktu Rata-rata (s)",
    "Periode T (s)",
    "Kuadrat Periode T² (s²)",
    "Gravitasi Eksperimen (m/s²)"
  ];
  const modeLabels = { length: "Panjang", mass: "Massa", angle: "Sudut" };
  const rows = state.pendulumRecords.map((record, index) => [
    index + 1,
    modeLabels[record.variationMode],
    record.oscillationCount,
    record.referenceGravityMPerS2,
    record.lengthM,
    record.massKg ?? "",
    record.initialAngleDeg ?? "",
    record.timesS[0] ?? "",
    record.timesS[1] ?? "",
    record.timesS[2] ?? "",
    record.averageTimeS,
    record.periodS,
    record.periodSquaredS2,
    record.experimentalGravityMPerS2
  ]);
  const analysisRows = [
    ["Slope regresi T² terhadap L", analysis.slope ?? "", "s²/m"],
    ["R² regresi", analysis.regression?.rSquared ?? "", ""],
    ["Gravitasi dari grafik", analysis.gravityFromGraphMPerS2 ?? "", "m/s²"],
    ["Rata-rata gravitasi tabel", analysis.averageGravityMPerS2 ?? "", "m/s²"],
    ["Ketidakpastian rata-rata (s/√N)", analysis.gravityUncertaintyMPerS2 ?? "", "m/s²"],
    ["Gravitasi referensi rata-rata", analysis.referenceGravityMPerS2 ?? "", "m/s²"],
    ["Galat gravitasi dari grafik", analysis.errorPercent ?? "", "%"],
    ["Kesimpulan uji massa", analysis.controls.massConclusion, ""],
    ["Kesimpulan uji sudut", analysis.controls.angleConclusion, ""]
  ];
  try {
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(headers, rows),
      "Data Bandul"
    );
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(["Hasil Analisis", "Nilai", "Satuan / Keterangan"], analysisRows),
      "Analisis Bandul"
    );
    const file = window.XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([file], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `riwayat-eksperimen-bandul-${formatExportTimestamp()}.xlsx`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  } catch (error) {
    const message = "File Excel gagal dibuat. Riwayat percobaan tetap tersimpan di browser.";
    const feedback = main.querySelector("[data-pendulum-feedback]");
    if (feedback) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.classList.add("is-warning");
      feedback.classList.remove("is-success");
    }
    console.error(message, error);
  }
}

async function checkMaterialPdf(item) {
  try {
    const response = await fetch(materialPdfUrl(item), {
      method: "HEAD",
      cache: "no-store"
    });
    if (state.screen !== "lesson" || state.selectedMaterial !== item.id) return;
    if (response.status === 404) {
      state.pdfStatus = "missing";
    } else if (!response.ok) {
      throw new Error(`Server mengembalikan status HTTP ${response.status}.`);
    } else {
      const contentType = response.headers.get("content-type") || "";
      if (contentType && !/application\/pdf|application\/octet-stream/i.test(contentType)) {
        throw new Error(`File memiliki tipe "${contentType}", bukan PDF.`);
      }
      state.pdfStatus = "available";
    }
  } catch (error) {
    if (state.screen !== "lesson" || state.selectedMaterial !== item.id) return;
    console.error(`Gagal memeriksa PDF untuk "${item.title}".`, error);
    state.pdfStatus = "error";
    state.pdfError = error instanceof Error ? error.message : String(error);
  }
  render();
}

function openMaterial(id) {
  const item = MATERIALS.find((material) => material.id === id);
  if (!item) return;
  state.selectedMaterial = item.id;
  state.screen = "lesson";
  state.pdfError = "";
  state.pdfStatus = location.protocol === "file:" ? "local" : "checking";
  render(true);
  if (state.pdfStatus === "checking") void checkMaterialPdf(item);
}

main.addEventListener("submit", (event) => {
  const viscosityForm = event.target.closest('[data-form="viscosity-data"]');
  if (viscosityForm) {
    event.preventDefault();
    saveViscosityMeasurement(viscosityForm);
    return;
  }
  const elasticityForm = event.target.closest('[data-form="elasticity-data"]');
  if (elasticityForm) {
    event.preventDefault();
    saveElasticityMeasurement(elasticityForm);
    return;
  }
  const pendulumForm = event.target.closest('[data-form="pendulum-data"]');
  if (pendulumForm) {
    event.preventDefault();
    savePendulumMeasurement(pendulumForm);
    return;
  }
  const diffractionForm = event.target.closest('[data-form="diffraction-data"]');
  if (diffractionForm) {
    event.preventDefault();
    saveDiffractionMeasurement(diffractionForm);
    return;
  }
  const form = event.target.closest('[data-form="welcome"]');
  if (!form) return;
  event.preventDefault();
  startLearning(new FormData(form).get("name") || "");
});

main.addEventListener("input", (event) => {
  if (event.target.matches("[data-search]")) {
    const cursor = event.target.selectionStart;
    state.search = event.target.value;
    render();
    const updatedSearch = main.querySelector("[data-search]");
    updatedSearch.focus();
    updatedSearch.setSelectionRange(cursor, cursor);
    return;
  }
  if (event.target.matches("[data-viscosity-theory]")) {
    updateViscosityTheoryInput(event.target);
    saveState();
    updateViscosityFinishAvailability();
    return;
  }
  if (event.target.matches("[data-elasticity-theory]")) {
    updateElasticityTheoryInput(event.target);
    saveState();
    updateElasticityFinishAvailability();
    return;
  }
  const form = event.target.closest('[data-form="viscosity-data"]');
  if (form) updateViscosityFeedback(form);
  const elasticityForm = event.target.closest('[data-form="elasticity-data"]');
  if (elasticityForm) updateElasticityFeedback(elasticityForm);
  const diffractionForm = event.target.closest('[data-form="diffraction-data"]');
  if (diffractionForm) {
    if (event.target.name === "tubeLengthMm") {
      state.diffractionTubeLengthMm = diffractionFormNumber(diffractionForm, "tubeLengthMm");
      saveState();
    }
    updateDiffractionFeedback(diffractionForm);
    return;
  }
  const pendulumForm = event.target.closest('[data-form="pendulum-data"]');
  if (pendulumForm) {
    updatePendulumFeedback(pendulumForm);
  }
});

main.addEventListener("change", (event) => {
  const viscosityForm = event.target.closest('[data-form="viscosity-data"]');
  if (viscosityForm) {
    if (event.target.matches("[data-density-preset]")) {
      applyDensityPreset(viscosityForm, event.target.dataset.densityPreset);
    } else if (event.target.matches("[data-density-unit]")) {
      convertDensityUnit(viscosityForm, event.target);
    } else {
      updateViscosityFeedback(viscosityForm);
    }
    return;
  }
  const elasticityForm = event.target.closest('[data-form="elasticity-data"]');
  if (elasticityForm) updateElasticityFeedback(elasticityForm);
  const diffractionForm = event.target.closest('[data-form="diffraction-data"]');
  if (diffractionForm) {
    if (event.target.name === "tubeLengthMm") {
      state.diffractionTubeLengthMm = diffractionFormNumber(diffractionForm, "tubeLengthMm");
      saveState();
    }
    updateDiffractionFeedback(diffractionForm);
    return;
  }
  const pendulumForm = event.target.closest('[data-form="pendulum-data"]');
  if (pendulumForm) {
    state.pendulumVariationMode = pendulumForm.elements.namedItem("variationMode").value;
    updatePendulumFeedback(pendulumForm);
  }
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action } = button.dataset;

  if (action === "redo-anomalous-viscosity" || action === "accept-anomalous-viscosity") {
    const pending = pendingViscositySubmission;
    const dialog = button.closest("dialog");
    if (!pending || !dialog) {
      console.error("Dialog pengukuran anomali tidak memiliki data percobaan yang menunggu.");
      return;
    }

    pendingViscositySubmission = null;
    dialog.close();
    dialog.remove();
    if (action === "redo-anomalous-viscosity") {
      ["ballDiameterMm", "distanceCm", "fallTimeS"].forEach((name) => {
        const field = pending.form.elements.namedItem(name);
        if (field) field.value = "";
      });
      showViscosityFeedback(
        pending.form,
        "Silakan ulangi pengukuran bola, jarak tempuh, dan waktu jatuh. Riwayat sebelumnya tetap tersimpan.",
        "is-warning"
      );
      pending.form.elements.namedItem("ballDiameterMm").focus();
    } else {
      commitViscosityRecord(
        pending.form,
        pending.record,
        "Percobaan disimpan sesuai pilihan Anda."
      );
    }
    return;
  }

  if (action === "theme") {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    updateThemeButtons();
  } else if (action === "skip-name") {
    startLearning("Pelajar");
  } else if (action === "select-avatar") {
    const avatar = button.dataset.avatar;
    if (!AVATARS.some((item) => item.file === avatar)) {
      console.error("Avatar yang dipilih tidak tersedia.");
      return;
    }
    state.avatar = avatar;
    saveState();
    main.querySelectorAll(".avatar-option").forEach((option) => {
      const selected = option.dataset.avatar === state.avatar;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
  } else if (action === "edit-name") {
    state.screen = "welcome";
    render();
    const input = main.querySelector("#learner-name");
    input.value = state.name;
    input.focus();
  } else if (action === "tab") {
    state.activeTab = button.dataset.tab;
    state.screen = state.activeTab;
    render();
  } else if (action === "show-materials") {
    state.screen = "materials";
    state.search = "";
    render(true);
  } else if (action === "open-material" || action === "lesson-step") {
    const id = Number(button.dataset.id);
    if (!id) return;
    openMaterial(id);
  } else if (action === "start-data") {
    state.screen = "data";
    render(true);
  } else if (action === "finish-viscosity-experiment") {
    const analysis = analyzeViscosityExperiment(state.viscosityRecords, state.viscosityTheoryPaS);
    if (!analysis.quality) {
      console.warn("Ringkasan eksperimen memerlukan minimal empat percobaan pada kondisi yang sama.");
      return;
    }
    if (state.viscositySessionHasNewData) {
      state.experimentSessionsCompleted += 1;
      state.viscositySessionHasNewData = false;
      saveState();
    }
    const messages = EXPERIMENT_FEEDBACK[analysis.quality];
    state.experimentFeedback = messages[Math.floor(Math.random() * messages.length)];
    state.screen = "data-summary";
    render(true);
  } else if (action === "finish-elasticity-experiment") {
    const analysis = analyzeElasticityExperiment(state.elasticityRecords, state.elasticityTheoryPa);
    if (!analysis.quality) {
      console.warn("Ringkasan eksperimen memerlukan nilai E teori yang valid dan minimal satu percobaan Elastisitas.");
      return;
    }
    if (state.elasticitySessionHasNewData) {
      state.experimentSessionsCompleted += 1;
      state.elasticitySessionHasNewData = false;
      saveState();
    }
    const messages = EXPERIMENT_FEEDBACK[analysis.quality];
    state.elasticityExperimentFeedback = messages[Math.floor(Math.random() * messages.length)];
    state.screen = "elasticity-summary";
    render(true);
  } else if (action === "finish-diffraction-experiment") {
    const analysis = electronDiffractionAnalysis(state.diffractionRecords);
    if (!analysis.quality || !analysis.innerRegression || !analysis.outerRegression) {
      console.warn("Ringkasan difraksi elektron memerlukan data pada minimal dua tegangan berbeda.");
      return;
    }
    if (!state.diffractionSessionHasNewData) return;
    state.experimentSessionsCompleted += 1;
    state.diffractionSessionHasNewData = false;
    saveState();
    state.diffractionExperimentFeedback = EXPERIMENT_FEEDBACK[analysis.quality][
      Math.floor(Math.random() * EXPERIMENT_FEEDBACK[analysis.quality].length)
    ];
    state.screen = "diffraction-summary";
    render(true);
  } else if (action === "finish-pendulum-experiment") {
    const analysis = analyzePendulumExperiment(state.pendulumRecords);
    if (!analysis.quality || !state.pendulumSessionHasNewData) {
      console.warn("Ringkasan bandul memerlukan data baru dan regresi positif dari minimal dua panjang tali berbeda.");
      return;
    }
    state.experimentSessionsCompleted += 1;
    state.pendulumSessionHasNewData = false;
    saveState();
    const messages = EXPERIMENT_FEEDBACK[analysis.quality];
    state.pendulumExperimentFeedback = messages[Math.floor(Math.random() * messages.length)];
    state.screen = "pendulum-summary";
    render(true);
  } else if (action === "back-to-elasticity-data") {
    state.screen = "data";
    render(true);
  } else if (action === "back-to-diffraction-data") {
    state.screen = "data";
    render(true);
  } else if (action === "back-to-pendulum-data") {
    state.screen = "data";
    render(true);
  } else if (action === "back-to-data") {
    state.screen = "data";
    render(true);
  } else if (action === "back-to-lesson") {
    state.screen = "lesson";
    render(true);
  } else if (action === "back") {
    state.screen = state.activeTab === "quiz" ? "quiz" : "home";
    render();
  } else if (action === "delete-viscosity-record") {
    deleteViscosityRecord(Number(button.dataset.index));
  } else if (action === "delete-elasticity-record") {
    deleteElasticityRecord(Number(button.dataset.index));
  } else if (action === "delete-diffraction-record") {
    deleteDiffractionRecord(Number(button.dataset.index));
  } else if (action === "delete-pendulum-record") {
    deletePendulumRecord(Number(button.dataset.index));
  } else if (action === "reset-viscosity-records") {
    resetViscosityRecords();
  } else if (action === "reset-elasticity-records") {
    resetElasticityRecords();
  } else if (action === "reset-diffraction-records") {
    resetDiffractionRecords();
  } else if (action === "reset-pendulum-records") {
    resetPendulumRecords();
  } else if (action === "export-viscosity-xlsx") {
    exportViscosityRecords();
  } else if (action === "export-elasticity-xlsx") {
    exportElasticityRecords();
  } else if (action === "export-diffraction-xlsx") {
    exportDiffractionRecords();
  } else if (action === "export-pendulum-xlsx") {
    exportPendulumRecords();
  } else if (action === "complete") {
    state.completed.add(Number(button.dataset.id));
    saveState();
    render();
  }
});

render();
