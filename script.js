/* =====================================================================
   كل عام وأنتِ بخير يا حبيبتي ♥
   Vanilla JS · Canvas particle engines · no build step, no dependencies
   =====================================================================

   ┌─────────────────────────────────────────────────────────────────┐
   │  15 · كل المحتوى القابل للتعديل في هذا الكائن فقط               │
   │  غيّري القيم أدناه ثم أعيدي تحميل الصفحة. لا شيء آخر يحتاج تعديل│
   └─────────────────────────────────────────────────────────────────┘ */

const CONFIG = {
  /* الأسماء ---------------------------------------------------------- */
  recipient: 'حبيبتي',
  sender: 'مُحبّكِ',

  /* التحية الرئيسية (تبقى كما هي: كل عام وأنتِ بخير يا حبيبتي ♥) */
  greeting: {
    line1: 'كل عام وأنتِ بخير',
    line2: 'يا حبيبتي',
    full: 'كل عام وأنتِ بخير يا حبيبتي ♥'
  },
  documentTitle: 'كل عام وأنتِ بخير يا حبيبتي ♥',
  subtitle: 'عامٌ جديد... وسببٌ آخر لأحبّكِ أكثر.',

  /* null = السنة الحالية تلقائياً. ضعي 2027 لتثبيتها. */
  year: null,

  /* الرسالة العربية (RTL) ------------------------------------------- */
  arabicMessage:
`مع بداية سنة جديدة، أتمنى أن تكون كل أيامك مليئة بالسعادة والضحكات الجميلة.

أتمنى أن تبقى ابتسامتك أجمل شيء أشوفه، وأن تكون كل أحلامك أقرب للتحقيق.

ما أريد من السنة الجديدة غير أن أشوفك بخير، وأكون سبباً ولو بسيطاً في سعادتك.

كل سنة وأنت أجمل تفاصيل أيامي، وأحلى صدفة صارت بحياتي.

كل سنة وأنتِ حبيبتي، وكل سنة وأنتِ أقرب إنسانة لقلبي.

سنة جديدة سعيدة يا حبيبتي ♥`,

  /* الرسالة السرّية داخل المغلّف ------------------------------------ */
  secretLetter:
`لو كان لي أن أتمنّى أمنيةً واحدة في هذا العام، لتمنّيتُ أن أراكِ سعيدةً في كل يوم.

أنتِ أقرب الناس إلى قلبي، وأحلى فكرةٍ تمرّ بخاطري، وأجمل سببٍ يجعلني أبتسم.

أحبّكِ يا حبيبتي. ♥`,

  /* نصوص الختام ------------------------------------------------------ */
  finale: {
    message: 'أنتِ أجمل ما في كل عام ♥',
    quote: [
      'كل عامٍ جميلٌ بذاته، لكن وجودكِ في حياتي يجعله سحرياً.',
      'أحبّكِ يا حبيبتي. ♥'
    ],
    forever: 'الأبد يبدأ بكِ.'
  },

  /* 10 · صور قابلة للاستبدال: ضعي صوركِ في مجلد images وعدّلي المسارات */
  gallery: [
    { src: 'images/memory-1.jpg', title: 'تحت سمائنا',   note: 'الليلة التي بدت فيها الأشياء بلا نهاية', alt: 'ثيران صغيران تحت سماء ليلية بنفسجية مع فانوس مضيء' },
    { src: 'images/memory-2.jpg', title: 'أضواء صغيرة',  note: 'كل التفاصيل التي ذكّرتني بكِ', alt: 'قلوب ضوئية وردية وذهبية أمام زخرفة هندسية' },
    { src: 'images/memory-3.jpg', title: 'نوافذ دافئة',  note: 'لحظاتٌ هادئة، احتفظنا بها', alt: 'نافذة مكسوّة بالصقيع مع شمعة وألعاب نارية بعيدة' },
    { src: 'images/memory-4.jpg', title: 'ألعاب نارية',  note: 'أمنياتٌ أرسلناها إلى السماء', alt: 'ألعاب نارية ذهبية ووردية فوق أفق مقبّب ينعكس في الماء' },
    { src: 'images/memory-5.jpg', title: 'وردة واحدة',   note: 'تفاصيل صغيرة، مشاعر كبيرة', alt: 'وردة وردية واحدة على مخمل داكن مع زخرفة نجمية ذهبية' },
    { src: 'images/memory-6.jpg', title: 'طرقٌ ثلجية',   note: 'أينما ذهبنا، معاً', alt: 'ممر ثلجي تقوده فوانيس مضيئة إلى قوس مزخرف' }
  ],

  /* 11 · ملف الموسيقى الهادئة (قابل للاستبدال) */
  music: {
    src: 'audio/ambient.wav',
    title: 'ليلٌ هادئ',
    fallbackTitle: 'لحنٌ هادئ'
  },

  /* ألوان المظهر الأساسية */
  colors: {
    '--midnight':   '#080711',
    '--deep-purple': '#171027',
    '--purple':     '#583A79',
    '--pink':       '#F3A5D6',
    '--rose-gold':  '#E8B8C7',
    '--white':      '#FFFFFF',
    '--gold':       '#EAD5A5'
  },

  /* نصوص الواجهة الديناميكية */
  ui: {
    musicOff: 'الموسيقى متوقّفة',
    musicPlaying: 'تعمل الآن',
    musicMuted: 'تعمل · مكتومة',
    musicDisabled: 'معطّلة من الإعدادات',
    ambientReady: 'اضغطي التشغيل · لحن هادئ',
    ambientPlaying: 'لحن هادئ · أضيفي أغنيتكِ',
    fallbackToast: 'لم تُضف أغنية بعد — يعمل لحنٌ هادئ جداً. أضيفي ملفاً في مجلد audio لاستخدام أغنيتكِ ♥',
    snowOn: 'عاد الثلج يتساقط ✧',
    snowOff: 'توقّف تساقط الثلج',
    particlesOn: 'الجزيئات المتطايرة مفعّلة ✦',
    particlesOff: 'توقّفت الجزيئات المتطايرة',
    musicEnabled: 'الموسيقى مفعّلة ♥',
    musicOffToast: 'الموسيقى معطّلة',
    reduceOn: 'تم تفعيل تقليل الحركة',
    reduceOff: 'الحركة الكاملة مفعّلة',
    replay: 'شاهدي النجوم وهي تعود من جديد ✦',
    countingTo: 'العدّ التنازلي إلى الأول من يناير',
    chapterBegun: 'بدأ الفصل الجديد يا حبيبتي ✦',
    playLabel: 'تشغيل الموسيقى',
    pauseLabel: 'إيقاف الموسيقى',
    muteLabel: 'كتم الصوت',
    unmuteLabel: 'إلغاء الكتم',
    openNav: 'فتح قائمة التنقّل',
    closeNav: 'إغلاق قائمة التنقّل',
    openSettings: 'فتح إعدادات التجربة',
    closeSettings: 'إغلاق إعدادات التجربة'
  }
};

/* ثيمات تُطبَّق فوق لوحة الألوان أعلاه */
const THEMES = {
  purple: {
    '--bg': '#070610', '--bg-2': '#150e25',
    '--glow-a': 'rgba(243,165,214,.30)', '--glow-b': 'rgba(88,58,121,.42)',
    '--glass': 'rgba(255,255,255,.042)', '--glass-2': 'rgba(255,255,255,.075)',
    '--glass-border': 'rgba(234,213,165,.22)',
    '--text': '#faf3fb', '--muted': 'rgba(230,216,238,.66)'
  },
  pink: {
    '--bg': '#110813', '--bg-2': '#2b1433',
    '--glow-a': 'rgba(255,157,205,.40)', '--glow-b': 'rgba(150,66,132,.48)',
    '--glass': 'rgba(255,225,240,.055)', '--glass-2': 'rgba(255,225,240,.09)',
    '--glass-border': 'rgba(255,190,220,.32)',
    '--text': '#fff4fa', '--muted': 'rgba(248,222,238,.72)'
  }
};

/* =====================================================================
   STATE & UTILITIES
   ===================================================================== */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const root = document.documentElement;
const IS_TOUCH = window.matchMedia('(hover: none), (pointer: coarse)').matches;
const IS_SMALL = () => window.innerWidth < 700;
const PREF_REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DPR = () => Math.min(window.devicePixelRatio || 1, IS_SMALL() ? 1.5 : 2);

const state = {
  snow: true,
  particles: true,
  music: true,
  sfx: true,
  reduceMotion: PREF_REDUCED,
  theme: 'purple',
  volume: 0.30,               // هادئ جداً بشكل افتراضي
  muted: false,
  playing: false,
  started: false,
  heartStarted: false,
  countdownDone: false
};

const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOutCubic = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const arDigits = value => String(value).replace(/\d/g, d => AR_DIGITS[Number(d)]);

function hexToRgba(hex, alpha) {
  const h = String(hex).trim().replace('#', '');
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const n = parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(n)) return `rgba(243,165,214,${alpha})`;
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

let PALETTE = { pink: '#F3A5D6', rose: '#E8B8C7', gold: '#EAD5A5', purple: '#583A79', white: '#FFFFFF' };
let PALETTE_HEX = ['#F3A5D6', '#E8B8C7', '#EAD5A5', '#FFFFFF', '#C58BE8', '#FF9ED2'];
function refreshPalette() {
  const cs = getComputedStyle(root);
  PALETTE = {
    pink: cs.getPropertyValue('--pink').trim() || '#F3A5D6',
    rose: cs.getPropertyValue('--rose-gold').trim() || '#E8B8C7',
    gold: cs.getPropertyValue('--gold').trim() || '#EAD5A5',
    purple: cs.getPropertyValue('--purple').trim() || '#583A79',
    white: '#FFFFFF'
  };
  PALETTE_HEX = [PALETTE.pink, PALETTE.rose, PALETTE.gold, PALETTE.white, '#C58BE8', '#FF9ED2'];
}

let toastTimer;
function toast(message, ms = 3600) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), ms);
}

const STORE_KEY = 'hny-sweetie-ar-settings-v1';
function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    for (const key of ['snow', 'particles', 'music', 'sfx', 'reduceMotion', 'theme', 'volume', 'muted']) {
      if (saved[key] !== undefined) state[key] = saved[key];
    }
  } catch (_) { /* التخزين غير متاح — الافتراضيات تعمل */ }
  if (PREF_REDUCED) state.reduceMotion = true;
}
function saveSettings() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      snow: state.snow, particles: state.particles, music: state.music, sfx: state.sfx,
      reduceMotion: state.reduceMotion, theme: state.theme, volume: state.volume, muted: state.muted
    }));
  } catch (_) { /* تجاهل */ }
}

/* =====================================================================
   AUDIO — مؤثرات خفيفة جداً + موسيقى هادئة مع بديل Web Audio
   ===================================================================== */
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playSFX(kind = 'click') {
  if (!state.sfx) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const note = (freq, start, dur, vol = .018, type = 'sine') => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + start);
    gain.gain.setValueAtTime(0.0001, now + start);
    gain.gain.exponentialRampToValueAtTime(vol, now + start + .015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + start);
    osc.stop(now + start + dur + .02);
  };
  if (kind === 'sparkle') { note(1046, 0, .14, .014); note(1568, .06, .18, .012); }
  else if (kind === 'open') { note(392, 0, .28, .016); note(523, .1, .3, .013); note(659, .2, .38, .011); }
  else if (kind === 'celebrate') { [392, 523, 659, 784].forEach((f, i) => note(f, i * .1, .55, .012, 'sine')); }
  else if (kind === 'heart') { note(659, 0, .2, .014, 'sine'); note(880, .1, .3, .011); }
  else note(659, 0, .1, .014);
}

class MusicEngine {
  constructor() {
    this.audio = new Audio();
    this.audio.src = CONFIG.music.src;
    this.audio.loop = true;
    this.audio.preload = 'auto';
    this.mode = 'checking';
    this.ambient = null;

    this.audio.addEventListener('canplay', () => {
      if (this.mode !== 'file') { this.mode = 'file'; syncMusicUI(); }
    });
    this.audio.addEventListener('error', () => { this.mode = 'ambient'; syncMusicUI(); });
    // No explicit load(): preload="auto" already starts the request, and calling
    // load() again aborts it (a harmless but noisy ERR_ABORTED in the network log).
    setTimeout(() => { if (this.mode === 'checking') { this.mode = 'ambient'; syncMusicUI(); } }, 2500);
  }

  get effectiveVolume() { return state.muted ? 0 : state.volume; }

  applyVolume(fast = false) {
    this.audio.volume = clamp(this.effectiveVolume, 0, 1);
    if (this.ambient) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const target = state.playing ? this.effectiveVolume * .09 : 0;
      this.ambient.gain.gain.setTargetAtTime(target, ctx.currentTime, fast ? .01 : .35);
    }
  }

  /* بديل هادئ جداً: وسادة نغمية منخفضة بلا أي نغمات جرسية أو انتقالات حادة */
  buildAmbient() {
    const ctx = getAudioCtx();
    if (!ctx || this.ambient) return;
    const out = ctx.createGain();
    out.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;
    filter.Q.value = .3;
    out.connect(filter).connect(ctx.destination);

    [110.00, 164.81, 261.63, 392.00].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.detune.value = rand(-3, 3);
      g.gain.value = .17 / (i + 1.5);
      osc.connect(g).connect(out);
      osc.start();
    });
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = .055;
    lfoGain.gain.value = .012;
    lfo.connect(lfoGain).connect(out.gain);
    lfo.start();
    this.ambient = { gain: out, ctx };
  }

  async play() {
    if (!state.music) return;
    if (this.mode === 'checking') { this.mode = 'ambient'; syncMusicUI(); }
    getAudioCtx();
    if (this.mode === 'ambient') {
      this.buildAmbient();
      this.applyVolume();
      state.playing = true;
      if (!this._fallbackShown) {
        this._fallbackShown = true;
        toast(CONFIG.ui.fallbackToast, 5200);
      }
    } else {
      try {
        this.audio.volume = clamp(this.effectiveVolume, 0, 1);
        await this.audio.play();
        state.playing = true;
      } catch (_) {
        this.mode = 'ambient';
        this.buildAmbient();
        this.applyVolume();
        state.playing = true;
      }
    }
    syncMusicUI();
  }

  pause() {
    state.playing = false;
    try { this.audio.pause(); } catch (_) {}
    if (this.ambient) {
      const ctx = getAudioCtx();
      if (ctx) this.ambient.gain.gain.setTargetAtTime(0, ctx.currentTime, .3);
    }
    syncMusicUI();
  }

  toggle() { state.playing ? this.pause() : this.play(); }
}
let music = null;

function syncMusicUI() {
  const player = $('#music-player');
  if (!player || !music) return;
  const ui = CONFIG.ui;
  const fallback = music.mode === 'ambient';
  player.classList.toggle('is-playing', state.playing);
  player.classList.toggle('is-muted', state.muted);
  player.classList.toggle('is-disabled', !state.music);
  $('#music-play').setAttribute('aria-label', state.playing ? ui.pauseLabel : ui.playLabel);
  $('#music-mute').setAttribute('aria-label', state.muted ? ui.unmuteLabel : ui.muteLabel);
  $('#music-play').disabled = !state.music;
  $('#music-volume').value = Math.round(state.volume * 100);
  $('#music-title').textContent = fallback ? CONFIG.music.fallbackTitle : CONFIG.music.title;
  $('#music-status').textContent = !state.music ? ui.musicDisabled
    : state.playing ? (state.muted ? ui.musicMuted : (fallback ? ui.ambientPlaying : ui.musicPlaying))
    : (fallback ? ui.ambientReady : ui.musicOff);
}

/* =====================================================================
   CANVAS LAYER BASE
   ===================================================================== */
class Layer {
  constructor(id) {
    this.canvas = $(id);
    this.ctx = this.canvas.getContext('2d', { alpha: true });
    this.w = 0; this.h = 0;
  }
  resize(w, h) {
    this.w = w; this.h = h;
    const d = DPR();
    this.canvas.width = Math.round(w * d);
    this.canvas.height = Math.round(h * d);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  clear() { this.ctx.clearRect(0, 0, this.w, this.h); }
}

function makeGlowSprite() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(.22, 'rgba(255,255,255,.85)');
  g.addColorStop(.55, 'rgba(255,255,255,.20)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return c;
}
function makeCrystalSprite() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  x.translate(32, 32);
  x.strokeStyle = 'rgba(255,255,255,.92)';
  x.lineWidth = 2.4;
  x.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    x.rotate(Math.PI / 3);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -26); x.stroke();
    x.beginPath(); x.moveTo(0, -15); x.lineTo(6, -21); x.stroke();
    x.beginPath(); x.moveTo(0, -15); x.lineTo(-6, -21); x.stroke();
  }
  return c;
}
const GLOW = makeGlowSprite();
const CRYSTAL = makeCrystalSprite();

function drawGlow(ctx, x, y, r, alpha) {
  ctx.globalAlpha = alpha;
  ctx.drawImage(GLOW, x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}
function drawStar4(ctx, x, y, r, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * .22;
    const a = (Math.PI / 4) * i - Math.PI / 2;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawHeartPath(ctx, x, y, size) {
  const s = size / 16;
  ctx.beginPath();
  ctx.moveTo(x, y + 5 * s);
  ctx.bezierCurveTo(x, y + 2 * s, x - 8 * s, y - 4 * s, x - 8 * s, y - 8 * s);
  ctx.bezierCurveTo(x - 8 * s, y - 13 * s, x - 2 * s, y - 14 * s, x, y - 9 * s);
  ctx.bezierCurveTo(x + 2 * s, y - 14 * s, x + 8 * s, y - 13 * s, x + 8 * s, y - 8 * s);
  ctx.bezierCurveTo(x + 8 * s, y - 4 * s, x, y + 2 * s, x, y + 5 * s);
  ctx.closePath();
}

/* =====================================================================
   04 · SKY — نجوم تظهر ببطء
   ===================================================================== */
class Sky {
  constructor() { this.layer = new Layer('#sky-canvas'); this.stars = []; this.acc = 0; this.born = performance.now(); }
  resize(w, h) {
    this.layer.resize(w, h);
    const count = state.reduceMotion ? 90 : Math.min(280, Math.round(w * h / 6200));
    this.stars = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: rand(.4, 1.7), phase: rand(0, Math.PI * 2), speed: rand(.35, 1.3),
      appear: rand(.2, 4.2), big: Math.random() < .08
    }));
  }
  update(dt) {
    this.acc += dt;
    if (this.acc < 1 / 15) return;
    this.acc = 0;
    const ctx = this.layer.ctx;
    this.layer.clear();
    const elapsed = (performance.now() - this.born) / 1000;
    ctx.globalCompositeOperation = 'lighter';
    for (const s of this.stars) {
      const appear = state.reduceMotion ? 1 : clamp((elapsed - s.appear) / 1.6, 0, 1);
      if (appear <= 0) continue;
      const tw = .45 + .55 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase));
      const a = appear * tw * (s.big ? .95 : .6);
      if (s.big) drawGlow(ctx, s.x, s.y, s.r * 7, a * .3);
      ctx.globalAlpha = a;
      ctx.fillStyle = s.big ? PALETTE.gold : '#FFFFFF';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}

/* =====================================================================
   04 · WEATHER — ثلج، بتلات، قلوب، وميض، شهب
   ===================================================================== */
class Weather {
  constructor() {
    this.layer = new Layer('#weather-canvas');
    this.flakes = []; this.petals = []; this.hearts = []; this.sparkles = []; this.shots = [];
    this.t = { petal: 1.2, heart: 2.4, sparkle: .25, shot: 6 };
  }
  resize(w, h) { this.layer.resize(w, h); this.rebuild(); }
  rebuild() {
    const w = this.layer.w, h = this.layer.h;
    const base = Math.round(w * h / 5200);
    const count = state.reduceMotion ? Math.min(70, Math.round(base * .3)) : clamp(base, 90, 340);
    this.flakes = Array.from({ length: count }, () => this.newFlake(true));
    this.petals = []; this.hearts = []; this.sparkles = []; this.shots = [];
  }
  newFlake(anywhere) {
    const w = this.layer.w, h = this.layer.h;
    const depth = Math.random();
    return {
      x: Math.random() * w, y: anywhere ? Math.random() * h : -20,
      r: lerp(.8, 3.6, depth * depth) + rand(0, .6), depth,
      vy: lerp(16, 82, depth), sway: rand(6, 26) * (.4 + depth),
      phase: rand(0, Math.PI * 2), freq: rand(.25, .8), alpha: lerp(.28, .9, depth),
      rot: rand(0, Math.PI * 2), spin: rand(-.7, .7), crystal: depth > .78 && Math.random() < .55
    };
  }
  spawn(dt) {
    const w = this.layer.w, h = this.layer.h;
    if (state.particles && !state.reduceMotion) {
      this.t.petal -= dt; this.t.heart -= dt; this.t.sparkle -= dt; this.t.shot -= dt;
      if (this.t.petal <= 0) {
        this.t.petal = rand(1.6, 3.6);
        if (this.petals.length < 16 && state.snow) this.petals.push({
          x: rand(0, w), y: -20, s: rand(7, 14), vy: rand(24, 50), vx: rand(-14, 14),
          rot: rand(0, 6.28), spin: rand(-1.3, 1.3), phase: rand(0, 6.28), alpha: rand(.35, .75)
        });
      }
      if (this.t.heart <= 0) {
        this.t.heart = rand(2.4, 5);
        if (this.hearts.length < 10) this.hearts.push({
          x: rand(0, w), y: h + 20, s: rand(7, 15), vy: rand(-34, -18),
          phase: rand(0, 6.28), alpha: rand(.3, .7), life: 0
        });
      }
      if (this.t.sparkle <= 0) {
        this.t.sparkle = rand(.12, .4);
        if (this.sparkles.length < 26) this.sparkles.push({
          x: rand(0, w), y: rand(0, h), s: rand(1.2, 3.4), life: 0, max: rand(.8, 2.2)
        });
      }
      if (this.t.shot <= 0) {
        this.t.shot = rand(9, 17);
        const fromLeft = Math.random() < .5;
        this.shots.push({
          x: fromLeft ? rand(-60, w * .3) : rand(w * .6, w + 60), y: rand(20, h * .45),
          vx: (fromLeft ? 1 : -1) * rand(420, 720), vy: rand(120, 260), life: 0, max: 1.1
        });
      }
    }
  }
  update(dt) {
    const ctx = this.layer.ctx, w = this.layer.w, h = this.layer.h;
    const nowMs = performance.now();
    this.layer.clear();
    const wind = Math.sin(nowMs / 9000) * 12;
    this.spawn(dt);

    if (state.snow) {
      ctx.globalCompositeOperation = 'source-over';
      for (const f of this.flakes) {
        f.y += f.vy * dt;
        f.x += (Math.sin(f.phase + nowMs / 1000 * f.freq) * f.sway + wind * f.depth) * dt;
        f.phase += dt * f.freq;
        f.rot += f.spin * dt;
        if (f.y > h + 20) Object.assign(f, this.newFlake(false));
        if (f.x < -30) f.x = w + 20;
        else if (f.x > w + 30) f.x = -20;
        if (f.crystal) {
          ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
          ctx.globalAlpha = f.alpha * .75;
          const s = f.r * 4.2;
          ctx.drawImage(CRYSTAL, -s, -s, s * 2, s * 2);
          ctx.restore();
        } else {
          drawGlow(ctx, f.x, f.y, f.r * 2.4, f.alpha * .75);
          ctx.globalAlpha = f.alpha; ctx.fillStyle = '#FFFFFF';
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r * .55, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    if (!state.particles) return;
    ctx.globalCompositeOperation = 'lighter';

    if (state.snow && !state.reduceMotion) {
      for (let i = this.petals.length - 1; i >= 0; i--) {
        const p = this.petals[i];
        p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.phase + p.y / 60) * 16) * dt;
        p.rot += p.spin * dt;
        if (p.y > h + 30) { this.petals.splice(i, 1); continue; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha; ctx.fillStyle = PALETTE.pink;
        ctx.beginPath(); ctx.ellipse(0, 0, p.s * .55, p.s, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    } else this.petals.length = 0;

    for (let i = this.hearts.length - 1; i >= 0; i--) {
      const p = this.hearts[i];
      p.life = (nowMs - (p.born || (p.born = nowMs))) / 1000;
      p.y += p.vy * dt;
      p.x += Math.sin(p.phase + p.life * 1.4) * 12 * dt;
      if (p.y < -30 || p.life > 22) { this.hearts.splice(i, 1); continue; }
      const a = p.alpha * clamp(p.life / 1.2, 0, 1) * clamp((22 - p.life) / 3, 0, 1);
      drawGlow(ctx, p.x, p.y, p.s * 2.2, a * .35);
      ctx.globalAlpha = a; ctx.fillStyle = PALETTE.rose;
      drawHeartPath(ctx, p.x, p.y, p.s * 1.7); ctx.fill();
    }

    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const s = this.sparkles[i];
      s.life = (nowMs - (s.born || (s.born = nowMs))) / 1000;
      if (s.life > s.max) { this.sparkles.splice(i, 1); continue; }
      const a = Math.sin((s.life / s.max) * Math.PI) * .85;
      drawStar4(ctx, s.x, s.y, s.s * 3, PALETTE.gold, a);
      drawGlow(ctx, s.x, s.y, s.s * 3, a * .3);
    }

    if (!state.reduceMotion) {
      for (let i = this.shots.length - 1; i >= 0; i--) {
        const s = this.shots[i];
        s.life = (nowMs - (s.born || (s.born = nowMs))) / 1000;
        s.x += s.vx * dt; s.y += s.vy * dt;
        if (s.life > s.max) { this.shots.splice(i, 1); continue; }
        const a = Math.sin((s.life / s.max) * Math.PI);
        const len = 150;
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx / Math.abs(s.vx) * len, s.y - s.vy / Math.abs(s.vx) * len);
        grad.addColorStop(0, hexToRgba(PALETTE.white, a));
        grad.addColorStop(.35, hexToRgba(PALETTE.pink, a * .5));
        grad.addColorStop(1, hexToRgba(PALETTE.gold, 0));
        ctx.globalAlpha = 1; ctx.strokeStyle = grad; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - (s.vx / Math.abs(s.vx)) * len, s.y - (s.vy / Math.abs(s.vx)) * len);
        ctx.stroke();
        drawGlow(ctx, s.x, s.y, 12, a);
      }
    } else this.shots.length = 0;

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}

/* =====================================================================
   FX — انفجارات، ألعاب نارية، قصاصات، صواريخ
   ===================================================================== */
class FX {
  constructor() { this.layer = new Layer('#fx-canvas'); this.parts = []; }
  resize(w, h) { this.layer.resize(w, h); }
  push(p) {
    if (this.parts.length > (state.reduceMotion ? 260 : 1000)) this.parts.shift();
    this.parts.push(p);
  }
  burst(x, y, opts = {}) {
    const count = opts.count || (state.reduceMotion ? 30 : 90);
    const spread = opts.spread || 240;
    const colors = opts.colors || PALETTE_HEX;
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(spread * .18, spread);
      this.push({
        type: Math.random() < .2 ? 'star4' : 'spark',
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rand(0, 40),
        life: 0, max: rand(.6, 1.5), size: rand(1, 3.4),
        color: pick(colors), gravity: 90, drag: .965
      });
    }
  }
  floatingHearts(x, y, count = 14) {
    for (let i = 0; i < count; i++) {
      this.push({
        type: 'heart', x: x + rand(-40, 40), y: y + rand(-20, 30),
        vx: rand(-34, 34), vy: rand(-120, -50), life: 0, max: rand(1.5, 2.6),
        size: rand(5, IS_SMALL() ? 10 : 14), color: pick([PALETTE.pink, PALETTE.rose, PALETTE.gold]),
        gravity: -8, drag: .99, phase: rand(0, 6.28)
      });
    }
  }
  rocket(x, targetY, color) {
    const startY = Math.min(window.innerHeight + 10, targetY + rand(260, 480));
    this.push({
      type: 'rocket', x, y: startY, tx: x, ty: targetY,
      vx: rand(-24, 24), vy: -rand(400, 560), life: 0, max: 3,
      size: 2.4, color: color || pick(PALETTE_HEX), gravity: 40, drag: 1, trail: 0
    });
  }
  explode(x, y, color) {
    const n = state.reduceMotion ? 42 : 96;
    const base = color || pick(PALETTE_HEX);
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + rand(-.09, .09);
      const sp = rand(70, 300);
      this.push({
        type: Math.random() < .12 ? 'star4' : 'spark',
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0, max: rand(.9, 1.9), size: rand(1, 3.2),
        color: Math.random() < .65 ? base : pick(PALETTE_HEX), gravity: 78, drag: .972
      });
    }
    this.push({ type: 'flash', x, y, life: 0, max: .35, size: 90, color: base, vx: 0, vy: 0, gravity: 0, drag: 1 });
  }
  heartBurst(x, y, scale = 1) {
    const n = state.reduceMotion ? 16 : (IS_SMALL() ? 22 : 34);
    for (let i = 0; i < n; i++) {
      const t = (Math.PI * 2 * i) / n;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const px = x + hx * 3.2 * scale, py = y - hy * 3.2 * scale;
      const dx = px - x, dy = py - y;
      const len = Math.hypot(dx, dy) || 1;
      this.push({
        type: 'heart', x: px, y: py, vx: (dx / len) * rand(30, 95), vy: (dy / len) * rand(30, 95) - 30,
        life: 0, max: rand(1.2, 2.1), size: rand(4, IS_SMALL() ? 8 : 10),
        color: pick([PALETTE.pink, PALETTE.rose, PALETTE.gold]), gravity: -6, drag: .985, phase: rand(0, 6.28)
      });
    }
  }
  confetti(count = 60) {
    const w = this.layer.w;
    for (let i = 0; i < (state.reduceMotion ? 20 : count); i++) {
      this.push({
        type: 'confetti', x: rand(w * .1, w * .9), y: rand(-140, -10),
        vx: rand(-70, 70), vy: rand(70, 190), life: 0, max: rand(2.4, 4.2),
        size: rand(4, IS_SMALL() ? 8 : 11), color: pick(PALETTE_HEX), gravity: 42, drag: .995,
        rot: rand(0, 6.28), spin: rand(-6, 6)
      });
    }
  }
  update(dt) {
    const ctx = this.layer.ctx;
    const nowMs = performance.now();
    this.layer.clear();
    if (!this.parts.length) return;
    ctx.globalCompositeOperation = 'lighter';
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i];
      p.life = (nowMs - (p.born || (p.born = nowMs))) / 1000;
      if (p.life > p.max) { this.parts.splice(i, 1); continue; }

      if (p.type === 'rocket') {
        p.vy += p.gravity * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.trail += dt;
        if (p.trail > .022) {
          p.trail = 0;
          this.push({ type: 'spark', x: p.x + rand(-3, 3), y: p.y + rand(0, 8), vx: rand(-22, 22), vy: rand(20, 70), life: 0, max: rand(.25, .55), size: rand(.8, 1.8), color: p.color, gravity: 20, drag: .96 });
        }
        if (p.y <= p.ty || p.vy >= 0) {
          this.explode(p.x, p.y, p.color);
          this.heartBurst(p.x, p.y, .55);
          this.parts.splice(i, 1);
          continue;
        }
        drawGlow(ctx, p.x, p.y, 9, .8);
        ctx.globalAlpha = 1; ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill();
        continue;
      }

      p.vx *= Math.pow(p.drag, dt * 60);
      p.vy = p.vy * Math.pow(p.drag, dt * 60) + (p.gravity || 0) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.type === 'heart') p.x += Math.sin(p.life * 3 + p.phase) * 14 * dt;
      if (p.type === 'confetti') p.rot += p.spin * dt;
      const fade = clamp((p.max - p.life) / Math.min(p.max, .8), 0, 1);
      const alpha = fade * (p.type === 'flash' ? .55 : .95);

      if (p.type === 'flash') {
        drawGlow(ctx, p.x, p.y, p.size * (1 + p.life), alpha * .45);
      } else if (p.type === 'confetti') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = alpha; ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      } else if (p.type === 'heart') {
        ctx.globalAlpha = alpha; ctx.fillStyle = p.color;
        drawHeartPath(ctx, p.x, p.y, p.size * 1.7); ctx.fill();
        drawGlow(ctx, p.x, p.y, p.size * 1.5, alpha * .3);
      } else if (p.type === 'star4') {
        drawStar4(ctx, p.x, p.y, p.size * 3.2, p.color, alpha);
      } else {
        drawGlow(ctx, p.x, p.y, p.size * 3.2, alpha * .55);
        ctx.globalAlpha = alpha; ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size * .65, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}

/* =====================================================================
   07 · STAR HEART — مئات الجزيئات الحقيقية تتجمّع لتشكيل قلب
   ===================================================================== */
class HeartScene {
  constructor() {
    this.layer = new Layer('#heart-canvas');
    this.stage = $('#heart-stage');
    this.elapsed = 0; this.startTime = 0;
    this.running = false; this.revealed = false;
    this.boundary = []; this.stars = [];
    this.cx = 0; this.cy = 0; this.scale = 1;
  }
  sampleBoundary() {
    const pts = [];
    for (let i = 0; i <= 240; i++) {
      const t = (Math.PI * 2 * i) / 240;
      pts.push({
        x: 16 * Math.pow(Math.sin(t), 3),
        y: 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
      });
    }
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    this.bMinX = Math.min(...xs); this.bMaxX = Math.max(...xs);
    this.bMinY = Math.min(...ys); this.bMaxY = Math.max(...ys);
    this.bCx = (this.bMinX + this.bMaxX) / 2;
    this.bCy = (this.bMinY + this.bMaxY) / 2;
    this.boundary = pts;
  }
  boundaryAt(t) {
    const idx = (((t / (Math.PI * 2)) * 240) % 240 + 240) % 240;
    const i = Math.floor(idx), f = idx - i;
    const a = this.boundary[i % 240], b = this.boundary[(i + 1) % 240];
    return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f) };
  }
  resize() {
    const rect = this.stage.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(360, Math.round(rect.height));
    this.layer.resize(w, h);
    this.w = w; this.h = h;
    this.sampleBoundary();
    const bw = this.bMaxX - this.bMinX, bh = this.bMaxY - this.bMinY;
    this.scale = Math.min((w * .78) / bw, (h * .82) / bh);
    this.cx = w / 2; this.cy = h * .46;
    this.build();
  }
  build() {
    const n = state.reduceMotion ? 160 : (IS_SMALL() ? 280 : 460);
    const w = this.w, h = this.h;
    this.stars = Array.from({ length: n }, (_, i) => {
      const t = rand(0, Math.PI * 2);
      const b = this.boundaryAt(t);
      const outline = i % 3 === 0;
      const r = outline ? rand(.975, 1.015) : Math.sqrt(Math.random()) * .97;
      const tx = this.cx + (b.x - this.bCx) * this.scale * r + rand(-2.5, 2.5);
      const ty = this.cy - (b.y - this.bCy) * this.scale * r + rand(-2.5, 2.5);
      return {
        sx: rand(-w * .1, w * 1.1), sy: rand(-h * .1, h * 1.1), tx, ty, x: 0, y: 0,
        delay: (i / n) * 1.7 + rand(0, .5), dur: rand(1.7, 2.9),
        size: outline ? rand(1.9, 3.2) : rand(1, 2.4),
        phase: rand(0, Math.PI * 2), speed: rand(.8, 2.4),
        color: Math.random() < .3 ? PALETTE.gold : (Math.random() < .5 ? PALETTE.pink : '#FFFFFF'),
        core: Math.random() < .2, outline,
        orbit: !outline && i % 17 === 0, oBase: rand(0, Math.PI * 2), oSpeed: rand(.12, .3)
      };
    });
    for (const s of this.stars) { s.x = s.sx; s.y = s.sy; }
  }
  start() {
    this.elapsed = 0;
    this.startTime = performance.now();
    this.running = true;
    this.revealed = false;
    $('#heart-message').classList.remove('is-visible');
    $('.finale-quote').classList.remove('is-visible');
    $('#finale').classList.remove('is-complete');
    this.build();
  }
  update() {
    if (!this.running) return;
    this.elapsed = (performance.now() - this.startTime) / 1000;
    const ctx = this.layer.ctx;
    this.layer.clear();
    ctx.globalCompositeOperation = 'lighter';
    const pulse = 1 + Math.sin(this.elapsed * 1.5) * .018;
    const assemblyDone = this.elapsed > 5.3;

    for (const s of this.stars) {
      let px, py;
      if (assemblyDone && s.orbit) {
        const a = s.oBase + this.elapsed * s.oSpeed;
        px = this.cx + Math.cos(a) * this.w * .44;
        py = this.cy + Math.sin(a) * this.h * .38;
      } else {
        const p = clamp((this.elapsed - s.delay) / s.dur, 0, 1);
        const e = easeInOutCubic(p);
        px = lerp(s.sx, (s.tx - this.cx) * pulse + this.cx, e);
        py = lerp(s.sy, (s.ty - this.cy) * pulse + this.cy, e);
      }
      s.x = px; s.y = py;
      const tw = .68 + .32 * Math.sin(this.elapsed * s.speed + s.phase);
      const a = (s.outline ? 1 : .82) * tw;
      const glowR = s.size * (s.outline ? 6.5 : (s.core ? 5.5 : 4.2));
      drawGlow(ctx, px, py, glowR, a * .72);
      ctx.globalAlpha = a; ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(px, py, s.size, 0, Math.PI * 2); ctx.fill();
      if (s.outline || s.core) {
        ctx.globalAlpha = a * .9; ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(px, py, s.size * .42, 0, Math.PI * 2); ctx.fill();
      }
    }

    if (assemblyDone) {
      const t = (this.elapsed * .55) % (Math.PI * 2);
      for (let k = 7; k >= 0; k--) {
        const b = this.boundaryAt(t - k * .045);
        const px = this.cx + (b.x - this.bCx) * this.scale * pulse;
        const py = this.cy - (b.y - this.bCy) * this.scale * pulse;
        const a = (1 - k / 8) * .95;
        drawGlow(ctx, px, py, 24 - k * 1.8, a * .7);
        ctx.globalAlpha = a; ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(px, py, 3 - k * .24, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';

    if (!this.revealed && this.elapsed > 4.5) {
      this.revealed = true;
      $('#heart-message').classList.add('is-visible');
      setTimeout(() => $('.finale-quote').classList.add('is-visible'), 1100);
      fx.floatingHearts(window.innerWidth / 2, window.innerHeight * .45, state.reduceMotion ? 5 : (IS_SMALL() ? 9 : 18));
    }
  }
}

/* =====================================================================
   BOOTSTRAP
   ===================================================================== */
let sky, weather, fx, heart;

function applyTheme(name) {
  state.theme = name;
  root.dataset.theme = name;
  Object.entries(THEMES[name]).forEach(([k, v]) => root.style.setProperty(k, v));
  Object.entries(CONFIG.colors).forEach(([k, v]) => root.style.setProperty(k, v));
  refreshPalette();
  $$('.theme-choice').forEach(b => {
    const on = b.dataset.themeChoice === name;
    b.classList.toggle('is-selected', on);
    b.setAttribute('aria-pressed', String(on));
  });
}
function applyReducedMotion() {
  root.classList.toggle('reduce-motion', state.reduceMotion);
  if (weather) weather.rebuild();
  if (heart) heart.build();
}

function hydrateContent() {
  const year = CONFIG.year || new Date().getFullYear();
  $('#hero-year .year-number').textContent = arDigits(year);
  $('#recipient-name').textContent = CONFIG.recipient;
  $('#footer-recipient').textContent = CONFIG.recipient;
  $('#sender-name').textContent = CONFIG.sender;
  $('#env-letter-sign').textContent = `— بكل حبّي، ${CONFIG.sender}`;
  $('.hero-subtitle').textContent = CONFIG.subtitle;
  $('#secret-message').textContent = CONFIG.secretLetter;
  $('#heart-message').innerHTML = CONFIG.finale.message.replace('♥', '<span>♥</span>');
  $('#finale-quote').innerHTML = CONFIG.finale.quote.join('<br />');
  $('.forever-text').textContent = CONFIG.finale.forever;
  $('.celebration-big').textContent = 'كل عام وأنتِ بخير يا حبيبتي';
  document.title = CONFIG.documentTitle;
  $('#hero-title').setAttribute('aria-label', CONFIG.greeting.line1);
  $('#sweetie-word').setAttribute('aria-label', `${CONFIG.greeting.line2}، أحبّكِ`);
}

/* ---- 03 · كلمات الواجهة الرئيسية (كلمات كاملة للحفاظ على وصل الخط العربي) */
function buildHero() {
  const line = $('#headline-line');
  const words = CONFIG.greeting.line1.split(' ');
  words.forEach((word, index) => {
    const w = document.createElement('span');
    w.className = 'hero-word';
    const s = document.createElement('span');
    s.className = 'hero-letter';
    s.textContent = word;
    s.style.setProperty('--d', (0.3 + index * 0.18) + 's');
    s.style.setProperty('--sx', rand(-40, 40).toFixed(0) + 'px');
    s.tabIndex = 0;
    s.setAttribute('role', 'button');
    s.setAttribute('aria-label', `كلمة ${word}`);
    w.appendChild(s);
    line.appendChild(w);
    // Real whitespace keeps the phrase readable for screen readers / copy-paste;
    // the visual gap still comes from CSS column-gap.
    line.appendChild(document.createTextNode(' '));
  });

  const sweetie = $('#sweetie-word');
  sweetie.textContent = CONFIG.greeting.line2;
  const emoji = document.createElement('span');
  emoji.className = 'sweetie-emoji';
  emoji.textContent = '♥';
  sweetie.appendChild(emoji);

  const orbit = $('.sweetie-orbit');
  const wrapW = $('#sweetie-wrap').getBoundingClientRect().width || 500;
  for (let i = 0; i < 7; i++) {
    const track = document.createElement('div');
    track.className = 'orbit-track';
    track.style.setProperty('--dur', rand(9, 19).toFixed(1) + 's');
    track.style.animationDelay = (-rand(0, 12)).toFixed(1) + 's';
    const star = document.createElement('span');
    star.className = 'orbit-star';
    star.textContent = pick(['✦', '✧', '✶', '★']);
    star.style.setProperty('--a', (i * (360 / 7) + rand(-12, 12)).toFixed(1) + 'deg');
    star.style.setProperty('--r', (-Math.min(wrapW * .42, 260) * rand(.55, 1)).toFixed(0) + 'px');
    star.style.setProperty('--sz', rand(.55, 1.15).toFixed(2) + 'rem');
    star.style.animationDelay = (-rand(0, 3)).toFixed(1) + 's';
    track.appendChild(star);
    orbit.appendChild(track);
  }

  $$('.hero-letter').forEach(el => {
    const pop = ev => {
      const r = el.getBoundingClientRect();
      const x = ev.clientX || (r.left + r.width / 2);
      const y = ev.clientY || (r.top + r.height / 2);
      if (!state.particles) return;
      fx.burst(x, y, { count: state.reduceMotion ? 10 : 30, spread: 120 });
      fx.floatingHearts(x, y, state.reduceMotion ? 2 : 6);
      el.classList.remove('letter-tap');
      void el.offsetWidth;
      el.classList.add('letter-tap');
      setTimeout(() => el.classList.remove('letter-tap'), 620);
      playSFX('sparkle');
    };
    el.addEventListener('pointerdown', ev => { if (el.classList.contains('landed')) pop(ev); });
    el.addEventListener('keydown', ev => {
      if ((ev.key === 'Enter' || ev.key === ' ') && el.classList.contains('landed')) { ev.preventDefault(); pop(ev); }
    });
  });

  const sweetiePop = ev => {
    if (!state.particles) return;
    const r = sweetie.getBoundingClientRect();
    const x = ev.clientX || r.left + r.width / 2;
    const y = ev.clientY || r.top + r.height / 2;
    fx.burst(x, y, { count: state.reduceMotion ? 14 : 48, spread: 200 });
    fx.floatingHearts(x, y, state.reduceMotion ? 3 : 9);
    playSFX('sparkle');
  };
  sweetie.addEventListener('pointerdown', sweetiePop);
  sweetie.tabIndex = 0;
  sweetie.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); sweetiePop(ev); } });
}

function runHeroSequence() {
  if (state.started) return;
  state.started = true;
  const letters = $$('.hero-letter');
  letters.forEach(el => {
    el.addEventListener('animationend', function handler(e) {
      if (e.animationName !== 'letterFall') return;
      el.removeEventListener('animationend', handler);
      el.classList.add('landed');
      if (state.particles && !state.reduceMotion) {
        const r = el.getBoundingClientRect();
        fx.burst(r.left + r.width / 2, r.top + r.height * .45, { count: 12, spread: 65 });
      }
    });
  });
  if (state.reduceMotion) letters.forEach(el => el.classList.add('landed'));
  const total = state.reduceMotion ? .1 : (0.3 + letters.length * 0.18 + 1.2);
  setTimeout(() => {
    $('.hero-sweep').classList.add('is-sweeping');
    fx.burst(window.innerWidth / 2, window.innerHeight * .38, { count: state.reduceMotion ? 18 : (IS_SMALL() ? 40 : 90), spread: IS_SMALL() ? 200 : 340 });
    playSFX('open');
  }, total * 1000);
  setTimeout(() => {
    $('#sweetie-wrap').classList.add('is-revealed');
    fx.heartBurst(window.innerWidth / 2, window.innerHeight * (IS_SMALL() ? .78 : .6), IS_SMALL() ? .45 : .8);
  }, (total + .35) * 1000);
}

/* ---- 05 · الرسالة العربية: كتابة تدريجية ---- */
let typeState = null;
function buildLetter() {
  const el = $('#arabic-message');
  const parts = CONFIG.arabicMessage.split('\n\n');
  const signature = parts.pop();
  const arabic = parts.join('\n\n') + '\n\n';
  const aSpan = document.createElement('span');
  aSpan.className = 'arabic-typed';
  const sigSpan = document.createElement('span');
  sigSpan.className = 'signature-line';
  sigSpan.setAttribute('dir', 'rtl');
  sigSpan.setAttribute('lang', 'ar');
  el.append(aSpan, sigSpan);
  typeState = { el, aSpan, sigSpan, arabic, signature, i: 0, done: false, timer: null, started: false };

  const holder = $('.letter-card-stars');
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('span');
    s.className = 'float-star';
    s.textContent = pick(['✦', '✧', '★']);
    s.style.left = rand(3, 96).toFixed(1) + '%';
    s.style.top = rand(4, 94).toFixed(1) + '%';
    s.style.setProperty('--sz', rand(.4, .95).toFixed(2) + 'rem');
    s.style.setProperty('--dy', (-rand(18, 60)).toFixed(0) + 'px');
    s.style.setProperty('--dur', rand(3.5, 8).toFixed(1) + 's');
    s.style.setProperty('--del', (-rand(0, 6)).toFixed(1) + 's');
    holder.appendChild(s);
  }
}
function startTyping() {
  if (!typeState || typeState.started) return;
  typeState.started = true;
  typeState.el.classList.add('is-typing');
  if (state.reduceMotion) { finishTyping(); return; }
  typeState.timer = setInterval(() => {
    const t = typeState;
    t.i += 2;
    if (t.i <= t.arabic.length) {
      t.aSpan.textContent = t.arabic.slice(0, t.i);
    } else {
      t.aSpan.textContent = t.arabic;
      const j = t.i - t.arabic.length;
      t.sigSpan.textContent = t.signature.slice(0, j);
      if (j >= t.signature.length) finishTyping();
    }
  }, 16);
}
function finishTyping() {
  if (!typeState || typeState.done) return;
  const t = typeState;
  t.done = true;
  clearInterval(t.timer);
  t.aSpan.textContent = t.arabic;
  t.sigSpan.textContent = t.signature;
  t.el.classList.remove('is-typing');
  const skip = $('#letter-skip');
  if (skip) skip.classList.add('is-hidden');
}

/* ---- 06 · المغلّف ثلاثي الأبعاد ---- */
function bindEnvelope() {
  const env = $('#envelope-3d');
  const openBtn = $('#open-envelope');
  const closeBtn = $('#close-envelope');
  openBtn.addEventListener('click', () => {
    env.classList.add('is-open');
    openBtn.classList.add('is-hidden');
    closeBtn.classList.remove('is-hidden');
    const r = env.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    fx.burst(x, y, { count: state.reduceMotion ? 30 : 110, spread: 300 });
    fx.floatingHearts(x, y, state.reduceMotion ? 6 : 22);
    fx.confetti(state.reduceMotion ? 16 : 40);
    playSFX('open');
  });
  closeBtn.addEventListener('click', () => {
    env.classList.remove('is-open');
    closeBtn.classList.add('is-hidden');
    openBtn.classList.remove('is-hidden');
    playSFX('click');
  });
}

/* ---- 10 · المعرض ---- */
function buildGallery() {
  const grid = $('#gallery-grid');
  CONFIG.gallery.forEach((item, i) => {
    const card = document.createElement('article');
    card.className = 'memory-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${item.title}: ${item.note}`);
    const img = document.createElement('img');
    img.src = item.src; img.alt = item.alt;
    img.loading = 'lazy'; img.decoding = 'async';
    img.width = 800; img.height = 1000;
    img.addEventListener('error', () => { img.onerror = null; img.src = 'images/placeholder.svg'; });
    const corner = document.createElement('span');
    corner.className = 'memory-corner'; corner.textContent = '♥';
    const cap = document.createElement('div');
    cap.className = 'memory-caption';
    const idx = document.createElement('span');
    idx.className = 'memory-index';
    idx.textContent = `الذكرى ${arDigits(String(i + 1).padStart(2, '0'))}`;
    const title = document.createElement('h3'); title.textContent = item.title;
    const note = document.createElement('p'); note.textContent = item.note;
    cap.append(idx, title, note);
    card.append(img, corner, cap);

    const touch = ev => {
      if (!state.particles) return;
      const r = card.getBoundingClientRect();
      const x = ev.clientX || r.left + r.width / 2;
      const y = ev.clientY || r.top + r.height / 2;
      fx.floatingHearts(x, y, state.reduceMotion ? 2 : 7);
      fx.burst(x, y, { count: state.reduceMotion ? 8 : 22, spread: 100 });
      card.classList.add('is-touched');
      setTimeout(() => card.classList.remove('is-touched'), 1400);
      playSFX('heart');
    };
    card.addEventListener('pointerdown', touch);
    card.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); touch(ev); } });
    grid.appendChild(card);
  });
}

/* ---- 08 · العدّ التنازلي ---- */
function nextNewYear() {
  const now = new Date();
  const y = now.getFullYear();
  const thisJan1 = new Date(y, 0, 1, 0, 0, 0, 0);
  return now > thisJan1 ? new Date(y + 1, 0, 1, 0, 0, 0, 0) : thisJan1;
}
let countdownInterval;
function initCountdown() {
  const target = nextNewYear();
  $('#countdown-note').textContent = `${CONFIG.ui.countingTo} ${arDigits(target.getFullYear())}`;
  const pad = n => arDigits(String(n).padStart(2, '0'));
  const tick = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) {
      clearInterval(countdownInterval);
      if (state.countdownDone) return;
      state.countdownDone = true;
      $('#countdown-grid').classList.add('is-hidden');
      $('#countdown-celebration').classList.remove('is-hidden');
      $('#countdown-note').textContent = CONFIG.ui.chapterBegun;
      celebrate(false);
      return;
    }
    const s = Math.floor(diff / 1000);
    $('#cd-days').textContent = pad(Math.floor(s / 86400));
    $('#cd-hours').textContent = pad(Math.floor((s % 86400) / 3600));
    $('#cd-minutes').textContent = pad(Math.floor((s % 3600) / 60));
    $('#cd-seconds').textContent = pad(s % 60);
  };
  tick();
  countdownInterval = setInterval(tick, 1000);
}

/* ---- 09 · الألعاب النارية ---- */
function celebrate(showText = true) {
  const stage = $('#fireworks-stage');
  const r = stage.getBoundingClientRect();
  if (showText) {
    const txt = $('#celebration-text');
    txt.classList.remove('is-visible');
    void txt.offsetWidth;
    txt.classList.add('is-visible');
  }
  fx.confetti(state.reduceMotion ? 18 : (IS_SMALL() ? 34 : 80));
  const launches = state.reduceMotion ? 3 : (IS_SMALL() ? 5 : 7);
  for (let i = 0; i < launches; i++) {
    setTimeout(() => {
      const x = r.left + rand(r.width * .12, r.width * .88);
      const y = r.top + rand(r.height * .12, r.height * .6);
      fx.rocket(x, y);
      playSFX('celebrate');
    }, i * 420);
  }
  setTimeout(() => fx.heartBurst(r.left + r.width / 2, r.top + r.height / 2, 1.2), 1500);
}
function bindCelebration() {
  $('#celebrate-button').addEventListener('click', () => celebrate(true));
  const stage = $('#fireworks-stage');
  const fire = ev => {
    const r = stage.getBoundingClientRect();
    const x = clamp(ev.clientX || (r.left + r.width / 2), r.left, r.right);
    const y = clamp(ev.clientY || (r.top + r.height * .4), r.top, r.bottom);
    fx.explode(x, y);
    fx.heartBurst(x, y, .45);
    playSFX('sparkle');
  };
  stage.addEventListener('pointerdown', fire);
  stage.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fire(ev); } });
}

/* ---- 12 · الإعدادات ---- */
function bindSettings() {
  const ui = CONFIG.ui;
  const panel = $('#settings-panel');
  const toggle = $('#settings-toggle');
  const backdrop = $('#settings-backdrop');
  const setOpen = open => {
    panel.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? ui.closeSettings : ui.openSettings);
    if (open) $('#settings-close').focus();
  };
  toggle.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
  $('#settings-close').addEventListener('click', () => { setOpen(false); toggle.focus(); });
  backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('is-open')) { setOpen(false); toggle.focus(); } });

  const bind = (id, key, after) => {
    const input = $(id);
    input.checked = state[key];
    input.addEventListener('change', () => {
      state[key] = input.checked;
      saveSettings();
      if (after) after();
      playSFX('click');
    });
  };
  bind('#set-snow', 'snow', () => toast(state.snow ? ui.snowOn : ui.snowOff, 2200));
  bind('#set-particles', 'particles', () => {
    if (!state.particles) { weather.petals.length = 0; weather.hearts.length = 0; weather.sparkles.length = 0; weather.shots.length = 0; }
    toast(state.particles ? ui.particlesOn : ui.particlesOff, 2200);
  });
  bind('#set-music', 'music', () => {
    if (!state.music) music.pause();
    syncMusicUI();
    toast(state.music ? ui.musicEnabled : ui.musicOffToast, 2200);
  });
  bind('#set-sfx', 'sfx');
  bind('#set-reduce-motion', 'reduceMotion', () => { applyReducedMotion(); toast(state.reduceMotion ? ui.reduceOn : ui.reduceOff, 2200); });

  $$('.theme-choice').forEach(btn => btn.addEventListener('click', () => {
    applyTheme(btn.dataset.themeChoice);
    saveSettings();
    playSFX('sparkle');
  }));
}

/* ---- 11 · واجهة الموسيقى ---- */
function bindMusic() {
  const ui = CONFIG.ui;
  $('#music-play').addEventListener('click', () => { music.toggle(); playSFX('click'); });
  $('#music-mute').addEventListener('click', () => {
    state.muted = !state.muted;
    music.applyVolume();
    saveSettings();
    syncMusicUI();
  });
  $('#music-volume').addEventListener('input', e => {
    state.volume = clamp(Number(e.target.value) / 100, 0, 1);
    music.applyVolume(true);
    saveSettings();
    syncMusicUI();
  });
  $('#music-title').textContent = CONFIG.music.title;
  $('#music-status').textContent = ui.musicOff;
}

/* ---- 13 · التنقّل والتقدّم والكشف ---- */
function bindChrome() {
  const ui = CONFIG.ui;
  const navToggle = $('#nav-toggle');
  const navLinks = $('#nav-links');
  const setNav = open => {
    navLinks.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? ui.closeNav : ui.openNav);
  };
  navToggle.addEventListener('click', () => setNav(!navLinks.classList.contains('is-open')));
  $$('.nav-link').forEach(a => a.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });

  const progress = $('#scroll-progress-bar');
  const top = $('#back-to-top');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
      top.classList.toggle('is-visible', window.scrollY > 600);
      ticking = false;
    });
  }, { passive: true });
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: state.reduceMotion ? 'auto' : 'smooth' }));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); revealObserver.unobserve(e.target); } });
  }, { threshold: .12 });
  $$('.section-reveal').forEach(s => revealObserver.observe(s));

  const letterObserver = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { startTyping(); letterObserver.disconnect(); }
  }, { threshold: .3 });
  letterObserver.observe($('#letter-card'));

  const heartObserver = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting) && !state.heartStarted) {
      state.heartStarted = true;
      heart.start();
    }
  }, { threshold: .15 });
  heartObserver.observe($('#heart-stage'));

  const foreverObserver = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    $('#forever').classList.add('is-visible');
    $('#finale').classList.add('is-complete');
  }, { threshold: .15 });
  foreverObserver.observe($('#forever'));

  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      $$('.nav-link').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => activeObserver.observe(s));

  $('#letter-skip').addEventListener('click', finishTyping);
  $('#letter-card').addEventListener('click', e => { if (!e.target.closest('#letter-skip')) finishTyping(); });
  $('#replay-heart').addEventListener('click', () => {
    heart.start();
    playSFX('open');
    toast(ui.replay, 2600);
  });

  if (!IS_TOUCH && !PREF_REDUCED) {
    const dot = $('#cursor-dot'), ring = $('#cursor-ring');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.opacity = '1'; ring.style.opacity = '1';
      dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
      const t = e.target;
      ring.classList.toggle('is-hover', !!(t.closest && t.closest('a, button, input, [role="button"], .hero-letter, .sweetie-word')));
    }, { passive: true });
    document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
    const cursorLoop = () => {
      rx = lerp(rx, mx, .18); ry = lerp(ry, my, .18);
      ring.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`;
      requestAnimationFrame(cursorLoop);
    };
    cursorLoop();
  }
}

/* ---- 02 · المقدّمة ---- */
function bindIntro() {
  $('#intro-button').addEventListener('click', () => {
    if (state.started) return;
    getAudioCtx();
    const x = window.innerWidth / 2, y = window.innerHeight / 2;
    fx.burst(x, y, { count: state.reduceMotion ? 40 : (IS_SMALL() ? 90 : 200), spread: IS_SMALL() ? 280 : 520 });
    fx.heartBurst(x, y, IS_SMALL() ? .5 : 1.3);
    fx.confetti(state.reduceMotion ? 16 : (IS_SMALL() ? 22 : 50));
    playSFX('open');
    setTimeout(() => {
      $('#intro').classList.add('is-leaving');
      const exp = $('#experience');
      exp.style.display = 'block';
      heart.resize();
      requestAnimationFrame(() => requestAnimationFrame(() => exp.classList.add('is-visible')));
      document.body.classList.remove('is-intro');
      window.scrollTo({ top: 0, behavior: 'auto' });
      $('#site-nav').classList.add('is-ready');
      $('#music-player').classList.add('is-ready');
      $('#settings-toggle').classList.add('is-ready');
      runHeroSequence();
    }, 260);
    setTimeout(() => { $('#intro').style.display = 'none'; }, 1700);
  });
}

/* ---- شاشة التحميل ---- */
function runLoader() {
  const bar = $('#loader-bar');
  let pct = 0;
  const step = setInterval(() => { pct = Math.min(96, pct + rand(7, 18)); bar.style.width = pct + '%'; }, 130);
  const finish = () => {
    clearInterval(step);
    bar.style.width = '100%';
    setTimeout(() => $('#loader').classList.add('is-done'), 320);
  };
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fonts, new Promise(r => setTimeout(r, 1900))]).then(() => {
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
  });
}

/* ---- تغيّر الحجم ---- */
let lastW = window.innerWidth, lastH = window.innerHeight, resizeTimer;
function resizeAll() {
  const w = window.innerWidth, h = window.innerHeight;
  sky.resize(w, h); weather.resize(w, h); fx.resize(w, h); heart.resize();
  lastW = w; lastH = h;
  refreshPalette();
}
function bindResize() {
  window.addEventListener('resize', () => {
    const w = window.innerWidth, h = window.innerHeight;
    if (Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < 120) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeAll, 180);
  }, { passive: true });
}

/* ---- الحلقة الرئيسية ---- */
let lastFrame = performance.now();
function loop(now) {
  const dt = Math.min((now - lastFrame) / 1000, .1);
  lastFrame = now;
  if (!document.hidden) {
    sky.update(dt);
    weather.update(dt);
    fx.update(dt);
    heart.update();
  }
  requestAnimationFrame(loop);
}

/* ---- INIT ---- */
function init() {
  loadSettings();
  applyTheme(state.theme);
  hydrateContent();
  buildHero();
  buildLetter();
  buildGallery();
  bindEnvelope();
  bindCelebration();
  bindSettings();
  bindChrome();

  sky = new Sky();
  weather = new Weather();
  fx = new FX();
  heart = new HeartScene();
  resizeAll();

  music = new MusicEngine();
  bindMusic();
  syncMusicUI();
  applyReducedMotion();
  bindIntro();
  bindResize();
  initCountdown();
  runLoader();
  requestAnimationFrame(loop);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
