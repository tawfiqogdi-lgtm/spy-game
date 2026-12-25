
    (function () {
      'use strict';

      // ---------- Data Bank ----------
      const CATEGORIES = [
        {
          id: 'places',
          name: 'أماكن عامة',
          emoji: '🏙️',
          words: ['المستشفى', 'المطار', 'المدرسة', 'المطعم', 'البنك', 'الملعب', 'المسجد', 'الفندق', 'محطة الوقود', 'الصيدلية', 'المول', 'السوبرماركت', 'الحديقة العامة', 'الشاطئ', 'محطة القطار', 'المكتبة', 'السينما', 'المخبز', 'النادي الرياضي', 'الميناء', 'المتحف', 'الحلاق',
            'المرصد الفلكي', 'السيرك', 'المنجم', 'المختبر', 'حلبة السباق', 'المشتل', 'مكتب البريد', 'المحكمة', 'منصة إطلاق الصواريخ', 'المنارة']
        },
        {
          id: 'saudi',
          name: 'معالم سعودية',
          emoji: '🇸🇦',
          words: ['برج المملكة', 'كورنيش جدة', 'العلا', 'الدرعية', 'جبل السودة', 'بوليفارد سيتي', 'جزيرة فرسان', 'الربع الخالي', 'سوق الزل', 'قصر المصمك', 'حافة العالم', 'قطار الحرمين', 'وادي لجب', 'قرية رجال ألمع', 'جبل القارة', 'واجهة الرياض',
            'مدائن صالح', 'نافورة الملك فهد', 'برج الفيصلية', 'مركز إثراء', 'برج الساعة', 'فوهة الوعبة', 'جبل الفيل', 'وادي الديسة', 'جسر الملك فهد', 'سكة حديد الحجاز']
        },
        {
          id: 'food',
          name: 'أكلات ومشروبات',
          emoji: '🍽️',
          words: ['الكبسة', 'المندي', 'الشاورما', 'البيتزا', 'البرجر', 'الكنافة', 'البقلاوة', 'القهوة السعودية', 'الشاي العدني', 'الفلافل', 'المطبق', 'العريكة', 'الجريش', 'السليق', 'اللقيمات', 'الحنيذ', 'الكشري', 'السوشي',
            'ورق العنب', 'المقلوبة', 'العصيدة', 'المعصوب', 'السوبيا', 'المنتو', 'الباييلا', 'الرامن', 'التاكو', 'الكريم كراميل']
        },
        {
          id: 'animals',
          name: 'الحيوانات',
          emoji: '🦁',
          words: ['الأسد', 'الفيل', 'الدلفين', 'البطريق', 'الصقر', 'الجمل', 'الزرافة', 'الأخطبوط', 'الباندا', 'التمساح', 'الكنغر', 'النمر', 'الغزال', 'الببغاء', 'الذئب', 'السلحفاة', 'الحوت', 'القط',
            'القنفذ', 'الكسلان', 'وحيد القرن', 'فرس النهر', 'القندس', 'ثعلب الماء', 'الظربان', 'الغرير', 'الحبار', 'العقرب']
        },
        {
          id: 'jobs',
          name: 'المهن',
          emoji: '💼',
          words: ['الطيار', 'الطبيب', 'المهندس', 'الشيف', 'المحامي', 'رجل الإطفاء', 'رائد الفضاء', 'المصور', 'المعلم', 'المبرمج', 'النجار', 'الصياد', 'المذيع', 'المزارع', 'الممرض', 'الميكانيكي',
            'عالم الآثار', 'الغواص', 'النحال', 'الصائغ', 'النحات', 'القاضي', 'المحاسب', 'السباك', 'الخطاط', 'المحقق']
        },
        {
          id: 'objects',
          name: 'أدوات يومية',
          emoji: '🎒',
          words: ['الغسالة', 'المصعد', 'المكيف', 'النظارة الشمسية', 'جواز السفر', 'البطارية', 'الساعة الذكية', 'الميكروفون', 'التلسكوب', 'المظلة', 'الشاحن المتنقل', 'الفرن', 'الكاميرا', 'الخريطة', 'الحقيبة', 'المرآة',
            'طفاية الحريق', 'الساعة الرملية', 'البوصلة', 'المغناطيس', 'دبوس الأمان', 'مصيدة الفئران', 'مقياس الحرارة', 'المفك', 'مشبك الورق', 'الكشاف']
        },
        {
          id: 'jizan',
          name: 'كلمات جيزانية',
          emoji: '🛖',
          words: ['أمبغش', 'بشبشانة', 'مصنف', 'زبير', 'ملكد', 'قلاعب', 'مغش', 'حيسية', 'ملحَّة', 'محش', 'هيجة', 'عشية', 'دنقور', 'مِهرة', 'حاملة', 'زلط', 'خذيلة',
            'مصبنة', 'مدعة', 'مردم', 'فصية', 'امقبل', 'هِتر', 'طُرَّاحة', 'هوش', 'هرشة', 'قعموص', 'قحم', 'دُخش', 'حصم',
            'مقعر', 'مقمبر', 'مبحجر', 'مبهوز', 'يتغاوش', 'مصفري', 'خبعة', 'عُتلي', 'سامج', 'مرق',
            'هجع', 'جغم', 'شنف', 'جرص', 'تجغر', 'حنتول', 'قعادة', 'جهلة', 'لحوح']
        }
      ];

      const WORD_EMOJIS = {
        'المرصد الفلكي': '🔭', 'السيرك': '🎪', 'المنجم': '⛏️', 'المختبر': '🧪', 'حلبة السباق': '🏁', 'المشتل': '🪴', 'مكتب البريد': '📮', 'المحكمة': '⚖️', 'منصة إطلاق الصواريخ': '🚀', 'المنارة': '🗼', 'مدائن صالح': '🏜️', 'نافورة الملك فهد': '⛲', 'برج الفيصلية': '🏙️', 'مركز إثراء': '🏛️', 'برج الساعة': '🕰️', 'فوهة الوعبة': '🌋', 'جبل الفيل': '🐘', 'وادي الديسة': '🌴', 'جسر الملك فهد': '🌉', 'سكة حديد الحجاز': '🚂', 'ورق العنب': '🍃', 'المقلوبة': '🍛', 'العصيدة': '🥣', 'المعصوب': '🍌', 'السوبيا': '🥤', 'المنتو': '🥟', 'الباييلا': '🥘', 'الرامن': '🍜', 'التاكو': '🌮', 'الكريم كراميل': '🍮', 'القنفذ': '🦔', 'الكسلان': '🦥', 'وحيد القرن': '🦏', 'فرس النهر': '🦛', 'القندس': '🦫', 'ثعلب الماء': '🦦', 'الظربان': '🦨', 'الغرير': '🦡', 'الحبار': '🦑', 'العقرب': '🦂', 'عالم الآثار': '🏺', 'الغواص': '🤿', 'النحال': '🐝', 'الصائغ': '💍', 'النحات': '🗿', 'القاضي': '🧑‍⚖️', 'المحاسب': '🧮', 'السباك': '🪠', 'الخطاط': '✒️', 'المحقق': '🔎', 'طفاية الحريق': '🧯', 'الساعة الرملية': '⏳', 'البوصلة': '🧭', 'المغناطيس': '🧲', 'دبوس الأمان': '🧷', 'مصيدة الفئران': '🪤', 'مقياس الحرارة': '🌡️', 'المفك': '🪛', 'مشبك الورق': '📎', 'الكشاف': '🔦', 'هجع': '😴', 'جغم': '💧', 'شنف': '👄', 'جرص': '🦷', 'تجغر': '😭', 'حنتول': '👶', 'قعادة': '🪑', 'جهلة': '👧👦', 'لحوح': '🥞',
        // أماكن عامة
        'المستشفى': '🏥', 'المطار': '✈️', 'المدرسة': '🏫', 'المطعم': '🍽️',
        'البنك': '🏦', 'الملعب': '🏟️', 'المسجد': '🕌', 'الفندق': '🏨',
        'محطة الوقود': '⛽', 'الصيدلية': '💊', 'المول': '🛍️', 'السوبرماركت': '🛒',
        'الحديقة العامة': '🌳', 'الشاطئ': '🏖️', 'محطة القطار': '🚉', 'المكتبة': '📚',
        'السينما': '🎬', 'المخبز': '🥖', 'النادي الرياضي': '🏋️', 'الميناء': '⚓',
        'المتحف': '🏛️', 'الحلاق': '💈',

        // معالم سعودية
        'برج المملكة': '🏙️', 'كورنيش جدة': '🌊', 'العلا': '🏜️', 'الدرعية': '🏰',
        'جبل السودة': '⛰️', 'بوليفارد سيتي': '🎡', 'جزيرة فرسان': '🏝️', 'الربع الخالي': '🐪',
        'سوق الزل': '🧺', 'قصر المصمك': '🧱', 'حافة العالم': '🪨', 'قطار الحرمين': '🚄',
        'وادي لجب': '🏞️', 'قرية رجال ألمع': '🏘️', 'جبل القارة': '🕳️', 'واجهة الرياض': '✨',

        // أكلات ومشروبات
        'الكبسة': '🍚', 'المندي': '🍖', 'الشاورما': '🌯', 'البيتزا': '🍕',
        'البرجر': '🍔', 'الكنافة': '🧀', 'البقلاوة': '🍯', 'القهوة السعودية': '☕',
        'الشاي العدني': '🍵', 'الفلافل': '🧆', 'المطبق': '🫓', 'العريكة': '🧈',
        'الجريش': '🥣', 'السليق': '🍲', 'اللقيمات': '🍩', 'الحنيذ': '🍗',
        'الكشري': '🍝', 'السوشي': '🍣',

        // الحيوانات
        'الأسد': '🦁', 'الفيل': '🐘', 'الدلفين': '🐬', 'البطريق': '🐧',
        'الصقر': '🦅', 'الجمل': '🐪', 'الزرافة': '🦒', 'الأخطبوط': '🐙',
        'الباندا': '🐼', 'التمساح': '🐊', 'الكنغر': '🦘', 'النمر': '🐅',
        'الغزال': '🦌', 'الببغاء': '🦜', 'الذئب': '🐺', 'السلحفاة': '🐢',
        'الحوت': '🐋', 'القط': '🐱',

        // المهن
        'الطيار': '🧑‍✈️', 'الطبيب': '🧑‍⚕️', 'المهندس': '👷', 'الشيف': '🧑‍🍳',
        'المحامي': '⚖️', 'رجل الإطفاء': '🧑‍🚒', 'رائد الفضاء': '🧑‍🚀', 'المصور': '📸',
        'المعلم': '🧑‍🏫', 'المبرمج': '🧑‍💻', 'النجار': '🪚', 'الصياد': '🎣',
        'المذيع': '🎙️', 'المزارع': '🧑‍🌾', 'الممرض': '🩺', 'الميكانيكي': '🔧',

        // أدوات يومية
        'الغسالة': '🧺', 'المصعد': '🛗', 'المكيف': '❄️', 'النظارة الشمسية': '🕶️',
        'جواز السفر': '🛂', 'البطارية': '🔋', 'الساعة الذكية': '⌚', 'الميكروفون': '🎤',
        'التلسكوب': '🔭', 'المظلة': '☂️', 'الشاحن المتنقل': '🔌', 'الفرن': '🔥',
        'الكاميرا': '📷', 'الخريطة': '🗺️', 'الحقيبة': '🎒', 'المرآة': '🪞',

        // كلمات جيزانية
        'أمبغش': '🌅', 'بشبشانة': '🕷️', 'مصنف': '🧣', 'زبير': '⛰️',
        'ملكد': '🫙', 'قلاعب': '🧩', 'مغش': '🍲', 'حيسية': '🥣',
        'ملحَّة': '🫕', 'محش': '🔪', 'هيجة': '🌳', 'عشية': '⛈️',
        'دنقور': '👤', 'مِهرة': '🔁', 'حاملة': '🫏', 'زلط': '💰',
        'خذيلة': '😈',
        'مصبنة': '🪣', 'مدعة': '💨', 'مردم': '🚪', 'فصية': '🌴', 'امقبل': '🏡', 'هِتر': '🧵', 'طُرَّاحة': '◻️', 'هوش': '🐑', 'هرشة': '🍛', 'قعموص': '🐜', 'قحم': '👴', 'دُخش': '🤏', 'حصم': '🧊',
        'مقعر': '🛌', 'مقمبر': '🧘', 'مبحجر': '👀', 'مبهوز': '😱', 'يتغاوش': '😋', 'مصفري': '🤤', 'خبعة': '🤪', 'عُتلي': '💪', 'سامج': '😝', 'مرق': '🍜'
      };

      const WORD_IMAGES = {
        'هِتر': 'hitr.svg',
        'مردم': 'mardam.svg',
        'امقبل': 'amqbal.svg',
        'مدعة': 'madaa.svg',
        'فصية': 'fasya.svg',
        'طُرَّاحة': 'turraha.svg',
        'دُخش': 'dukhsh.svg',

        'مصنف': 'masnaf.webp'
      };

      Object.entries(window.SPY_ART || {}).forEach(([w, svg]) => { WORD_IMAGES[w] = 'data:image/svg+xml,' + encodeURIComponent(svg); });

      function getWordEmoji(word, cat) {
        return WORD_EMOJIS[word] || (cat ? cat.emoji : '🎯');
      }

      function renderWordIconHTML(word, cat, imgClass) {
        if (WORD_IMAGES[word]) {
          return `<img src="${WORD_IMAGES[word]}" alt="${word}" class="${imgClass}" />`;
        }
        return `<span>${getWordEmoji(word, cat)}</span>`;
      }

      const SMART_QUESTIONS = [
        'هل تحتاج فلوس عشان تستفيد منه أو تروح له؟',
        'متى آخر مرة جربته أو زرته تقريباً؟',
        'يناسب الأطفال ولا للكبار فقط؟',
        'ممكن تلقاه في كل مدينة أو له أماكن معينة؟',
        'يفضّل تروح له لحالك أو مع مجموعة؟',
        'هل له رائحة أو صوت مميز؟',
        'لو أخذت صورة هناك، إيش أول شي يبان في الخلفية؟',
        'في أي وقت من اليوم يكون الأفضل؟',
        'هل يستخدمه الناس يومياً أو في مناسبات معينة؟',
        'لو اختفى فجأة من العالم، إيش أكثر شي راح ينقص الناس؟',
        'أقرب له تكون لابس رسمي ولا ملابس مريحة؟',
        'تحس إنه شي قديم ومألوف ولا حديث وعصري؟'
      ];

      const DURATIONS = [2, 3, 4, 5, 7, 10];
      const STORAGE_KEY = 'spy_game_ar_v1';

      // ---------- State ----------
      const state = {
        playerCount: 5,
        spyCount: 1,
        durationMin: 4,
        selectedCategories: CATEGORIES.map(c => c.id),
        spyGetsCategoryHint: true,
        muted: false,
        names: Array.from({ length: 12 }, (_, i) => `لاعب ${i + 1}`),
        scores: Array(12).fill(0),
        roundNumber: 0,

        // Current round data
        currentCategory: null,
        secretWord: '',
        usedWords: new Set(),
        spyIndices: [],
        starterIndex: 0,
        revealIndex: 0,
        isCardFlipped: false,
        timerRemaining: 240,
        timerTotal: 240,
        timerPaused: false,
        timerInterval: null,
        questionIndex: 0,
        selectedSuspects: [],
        activeScreen: 'setup'
      };

      // Load saved preferences safely
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        if (saved && typeof saved === 'object') {
          if (saved.playerCount >= 3 && saved.playerCount <= 12) state.playerCount = saved.playerCount;
          if (saved.spyCount >= 1 && saved.spyCount <= 2) state.spyCount = saved.spyCount;
          if (DURATIONS.includes(saved.durationMin)) state.durationMin = saved.durationMin;
          if (Array.isArray(saved.selectedCategories) && saved.selectedCategories.length) {
            const valid = saved.selectedCategories.filter(id => CATEGORIES.some(c => c.id === id));
            if (valid.length) state.selectedCategories = valid;
            if (!saved.knownJizan && !state.selectedCategories.includes('jizan')) {
              state.selectedCategories.push('jizan');
            }
          }
          if (typeof saved.spyGetsCategoryHint === 'boolean') state.spyGetsCategoryHint = saved.spyGetsCategoryHint;
          if (typeof saved.muted === 'boolean') state.muted = saved.muted;
          if (Array.isArray(saved.names) && saved.names.length === 12) state.names = saved.names;
          if (Array.isArray(saved.scores) && saved.scores.length === 12) state.scores = saved.scores;
          if (typeof saved.roundNumber === 'number') state.roundNumber = saved.roundNumber;
        }
      } catch (_) {}

      function persist() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({
            playerCount: state.playerCount,
            spyCount: state.spyCount,
            durationMin: state.durationMin,
            selectedCategories: state.selectedCategories,
            spyGetsCategoryHint: state.spyGetsCategoryHint,
            muted: state.muted,
            names: state.names,
            scores: state.scores,
            roundNumber: state.roundNumber,
            knownJizan: true
          }));
        } catch (_) {}
      }

      // ---------- Web Audio SFX ----------
      let audioCtx = null;
      function getAudio() {
        if (state.muted) return null;
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function tone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
        const ctx = getAudio();
        if (!ctx) return;
        const t = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(gainVal, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + duration + 0.03);
      }

      const sfx = {
        tap() { tone(520, 0.06, 'triangle', 0.05); },
        flip() { tone(360, 0.09, 'sine', 0.06); tone(620, 0.12, 'triangle', 0.05, 0.06); },
        spy() { tone(180, 0.28, 'sawtooth', 0.06); tone(135, 0.36, 'sawtooth', 0.06, 0.14); },
        safe() { tone(523.25, 0.14, 'triangle', 0.07); tone(659.25, 0.22, 'triangle', 0.07, 0.09); },
        tick() { tone(880, 0.05, 'sine', 0.04); },
        alarm() { [0, 0.18, 0.36].forEach(d => tone(740, 0.14, 'square', 0.06, d)); },
        win() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.22, 'triangle', 0.08, i * 0.09)); },
        lose() { [330, 293.66, 220].forEach((f, i) => tone(f, 0.26, 'sawtooth', 0.05, i * 0.12)); }
      };

      // ---------- Toast ----------
      let toastTimer = null;
      function showToast(msg) {
        const el = document.getElementById('toast');
        el.textContent = msg;
        el.style.opacity = '1';
        el.style.transform = 'translate(-50%, 6px)';
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          el.style.opacity = '0';
          el.style.transform = 'translate(-50%, 0)';
        }, 2300);
      }

      // ---------- Confetti Canvas ----------
      let confettiRAF = null;
      function fireConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const colors = ['#f59e0b', '#10b981', '#38bdf8', '#fb7185', '#fef08a'];
        const particles = Array.from({ length: 90 }, () => ({
          x: Math.random() * canvas.width,
          y: -20 - Math.random() * canvas.height * 0.35,
          vx: (Math.random() - 0.5) * 4,
          vy: 2.5 + Math.random() * 4.5,
          size: 5 + Math.random() * 7,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.16,
          color: colors[Math.floor(Math.random() * colors.length)]
        }));

        let frames = 0;
        if (confettiRAF) cancelAnimationFrame(confettiRAF);
        function step() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          frames++;
          particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vrot;
            p.vy += 0.04;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
            ctx.restore();
          });
          if (frames < 170) {
            confettiRAF = requestAnimationFrame(step);
          } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          }
        }
        confettiRAF = requestAnimationFrame(step);
      }

      // ---------- Screen Routing ----------
      const SCREENS = ['setup', 'reveal', 'discuss', 'vote', 'guess', 'result'];
      function showScreen(name) {
        state.activeScreen = name;
        SCREENS.forEach(s => {
          const el = document.getElementById(`screen-${s}`);
          if (s === name) {
            el.classList.remove('hidden-screen');
          } else {
            el.classList.add('hidden-screen');
          }
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // ---------- Helpers ----------
      function maxSpiesFor(players) {
        return players >= 6 ? 2 : 1;
      }

      function playerName(i) {
        const n = (state.names[i] || '').trim();
        return n || `لاعب ${i + 1}`;
      }

      function formatTime(sec) {
        const s = Math.max(0, Math.floor(sec));
        const m = Math.floor(s / 60);
        const r = s % 60;
        return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
      }

      // ---------- Render Setup ----------
      function renderSetup() {
        const maxS = maxSpiesFor(state.playerCount);
        if (state.spyCount > maxS) state.spyCount = maxS;

        document.getElementById('setup-players-count').textContent = state.playerCount;
        document.getElementById('setup-spies-count').textContent = state.spyCount;
        document.getElementById('spy-cap-hint').textContent = maxS === 1 ? 'لـ 6+ لاعبين يتاح جاسوسان' : 'الحد الأقصى 2';
        document.getElementById('setup-duration-label').textContent = `${state.durationMin} ${state.durationMin === 2 ? 'دقيقتان' : 'دقائق'}`;
        document.getElementById('header-round-badge').textContent = `ج ${state.roundNumber}`;
        document.getElementById('btn-mute').textContent = state.muted ? '🔇' : '🔊';

        // Hint switch
        const switchBtn = document.getElementById('btn-toggle-hint');
        const knob = document.getElementById('hint-knob');
        switchBtn.setAttribute('aria-checked', String(state.spyGetsCategoryHint));
        switchBtn.classList.toggle('bg-amber-500', state.spyGetsCategoryHint);
        switchBtn.classList.toggle('bg-slate-600', !state.spyGetsCategoryHint);
        knob.classList.toggle('translate-x-5', state.spyGetsCategoryHint);
        knob.classList.toggle('translate-x-0', !state.spyGetsCategoryHint);

        // Duration chips
        const durWrap = document.getElementById('duration-chips');
        durWrap.innerHTML = '';
        DURATIONS.forEach(d => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `btn-ghost py-2 rounded-xl text-xs font-bold ${state.durationMin === d ? 'chip-active' : ''}`;
          btn.textContent = `${d} د`;
          btn.addEventListener('click', () => {
            sfx.tap();
            state.durationMin = d;
            persist();
            renderSetup();
          });
          durWrap.appendChild(btn);
        });

        // Category chips
        const catWrap = document.getElementById('category-chips');
        catWrap.innerHTML = '';
        CATEGORIES.forEach(cat => {
          const active = state.selectedCategories.includes(cat.id);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `btn-ghost px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 ${active ? 'chip-active' : 'opacity-65'}`;
          btn.innerHTML = `<span>${cat.emoji}</span><span>${cat.name}</span>`;
          btn.addEventListener('click', () => {
            sfx.tap();
            if (active) {
              if (state.selectedCategories.length === 1) {
                showToast('اختر فئة واحدة على الأقل');
                return;
              }
              state.selectedCategories = state.selectedCategories.filter(id => id !== cat.id);
            } else {
              state.selectedCategories.push(cat.id);
            }
            persist();
            renderSetup();
          });
          catWrap.appendChild(btn);
        });

        document.getElementById('btn-toggle-all-cats').textContent =
          state.selectedCategories.length === CATEGORIES.length ? 'إلغاء الكل عدا واحدة' : 'تحديد الكل';

        // Player names inputs
        const namesGrid = document.getElementById('player-names-grid');
        namesGrid.innerHTML = '';
        for (let i = 0; i < state.playerCount; i++) {
          const input = document.createElement('input');
          input.type = 'text';
          input.maxLength = 18;
          input.value = state.names[i];
          input.placeholder = `لاعب ${i + 1}`;
          input.className = 'w-full bg-slate-950/70 border border-slate-700 focus:border-amber-400 rounded-xl px-3 py-2 text-xs font-bold text-white outline-none transition-colors';
          input.addEventListener('input', (e) => {
            state.names[i] = e.target.value;
            persist();
          });
          namesGrid.appendChild(input);
        }
      }

      // ---------- Start Round ----------
      function startNewRound() {
        stopTimer();
        const pool = CATEGORIES.filter(c => state.selectedCategories.includes(c.id));
        let availablePool = pool
          .map(c => ({ cat: c, words: c.words.filter(w => !state.usedWords.has(w)) }))
          .filter(item => item.words.length > 0);

        if (availablePool.length === 0) {
          pool.forEach(c => c.words.forEach(w => state.usedWords.delete(w)));
          availablePool = pool.map(c => ({ cat: c, words: c.words }));
          showToast('تم استهلاك جميع كلمات الفئات المختارة — أُعيدت القائمة من جديد');
        }

        const picked = availablePool[Math.floor(Math.random() * availablePool.length)];
        const cat = picked.cat;
        const word = picked.words[Math.floor(Math.random() * picked.words.length)];
        state.usedWords.add(word);

        // Pick spies uniformly
        const indices = Array.from({ length: state.playerCount }, (_, i) => i);
        for (let i = indices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        state.spyIndices = indices.slice(0, state.spyCount).sort((a, b) => a - b);
        state.currentCategory = cat;
        state.secretWord = word;
        state.starterIndex = Math.floor(Math.random() * state.playerCount);
        state.revealIndex = 0;
        state.isCardFlipped = false;
        state.selectedSuspects = [];
        state.questionIndex = Math.floor(Math.random() * SMART_QUESTIONS.length);
        state.timerTotal = state.durationMin * 60;
        state.timerRemaining = state.timerTotal;
        state.timerPaused = false;
        state.roundNumber += 1;
        persist();
        document.getElementById('header-round-badge').textContent = `ج ${state.roundNumber}`;

        sfx.tap();
        renderReveal();
        showScreen('reveal');
      }

      // ---------- Reveal Phase ----------
      function renderReveal() {
        const idx = state.revealIndex;
        const pct = ((idx + 1) / state.playerCount) * 100;
        document.getElementById('reveal-progress-text').textContent = `لاعب ${idx + 1} من ${state.playerCount}`;
        document.getElementById('reveal-progress-bar').style.width = `${pct}%`;
        document.getElementById('reveal-player-name').textContent = playerName(idx);

        const card = document.getElementById('role-flip-card');
        card.classList.toggle('is-flipped', state.isCardFlipped);

        const backFace = document.getElementById('role-back-face');
        const isSpy = state.spyIndices.includes(idx);

        if (isSpy) {
          backFace.className = 'flip-face flip-back border bg-gradient-to-br from-rose-950/95 via-slate-900 to-red-950/90 border-rose-500/50';
          document.getElementById('role-icon').innerHTML = '🕵️';
          const badge = document.getElementById('role-badge');
          badge.className = 'px-3 py-1 rounded-full text-xs font-black tracking-wide mb-3 bg-rose-500/20 text-rose-300 border border-rose-400/40';
          badge.textContent = 'مهمة سرية';
          document.getElementById('role-main-text').textContent = 'أنت الجاسوس!';
          document.getElementById('role-sub-text').className = 'text-sm font-bold mb-2 text-amber-300';
          document.getElementById('role-sub-text').textContent = state.spyGetsCategoryHint
            ? `الفئة: ${state.currentCategory.emoji} ${state.currentCategory.name}`
            : 'الفئة مخفية — اصغِ للجميع بتركيز!';
          document.getElementById('role-tip-text').textContent =
            'تظاهر بأنك تعرف الكلمة السرية، واطرح أسئلة ذكية لتكتشفها قبل التصويت.';
        } else {
          backFace.className = 'flip-face flip-back border bg-gradient-to-br from-emerald-950/95 via-slate-900 to-teal-950/90 border-emerald-500/50';
          document.getElementById('role-icon').innerHTML = renderWordIconHTML(state.secretWord, state.currentCategory, 'w-24 h-24 rounded-2xl object-cover shadow-lg border border-emerald-400/35 mx-auto');
          const badge = document.getElementById('role-badge');
          badge.className = 'px-3 py-1 rounded-full text-xs font-black tracking-wide mb-3 bg-emerald-500/20 text-emerald-300 border border-emerald-400/40';
          badge.textContent = `الفئة: ${state.currentCategory.name}`;
          document.getElementById('role-main-text').textContent = state.secretWord;
          document.getElementById('role-sub-text').className = 'text-sm font-bold mb-2 text-emerald-300';
          document.getElementById('role-sub-text').textContent = 'أنت تعرف الكلمة السرية';
          document.getElementById('role-tip-text').textContent =
            'حاول كشف الجاسوس بالأسئلة دون أن تفضح الكلمة السرية مباشرةً.';
        }

        const btn = document.getElementById('btn-reveal-action');
        if (!state.isCardFlipped) {
          btn.textContent = 'اكشف دوري السري 👁️';
          btn.className = 'btn-primary w-full py-4 rounded-2xl text-base font-extrabold';
        } else {
          const isLast = idx === state.playerCount - 1;
          btn.textContent = isLast ? 'تم — ابدأ وقت النقاش ⏱️' : 'أخفيت الدور — اللاعب التالي ➡️';
          btn.className = 'w-full py-4 rounded-2xl text-base font-extrabold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/25 transition-colors';
        }
      }

      // ---------- Discussion & Timer ----------
      const RING_CIRCUMFERENCE = 2 * Math.PI * 80;

      function startDiscussion() {
        document.getElementById('discuss-starter-name').textContent = playerName(state.starterIndex);
        document.getElementById('discuss-spy-count').textContent = state.spyCount;
        document.getElementById('discuss-cat-hint').textContent = state.spyGetsCategoryHint
          ? `${state.currentCategory.emoji} ${state.currentCategory.name}`
          : 'مخفية';
        document.getElementById('smart-question-text').textContent = SMART_QUESTIONS[state.questionIndex];

        // Fill collapsible word grid
        const grid = document.getElementById('discuss-word-grid');
        grid.innerHTML = '';
        state.currentCategory.words.forEach(w => {
          const pill = document.createElement('div');
          pill.className = 'bg-slate-900/75 border border-slate-700/60 rounded-xl px-3 py-2 text-xs font-bold text-slate-200 text-center';
          pill.className += ' flex items-center justify-center gap-1.5';
          pill.innerHTML = `${renderWordIconHTML(w, state.currentCategory, 'w-5 h-5 rounded-md object-cover shrink-0')}<span>${w}</span>`;
          grid.appendChild(pill);
        });

        showScreen('discuss');
        updateTimerUI();
        startTimerInterval();
      }

      function stopTimer() {
        if (state.timerInterval) {
          clearInterval(state.timerInterval);
          state.timerInterval = null;
        }
      }

      function startTimerInterval() {
        stopTimer();
        state.timerInterval = setInterval(() => {
          if (state.timerPaused || state.activeScreen !== 'discuss') return;
          state.timerRemaining -= 1;
          if (state.timerRemaining <= 15 && state.timerRemaining > 0) {
            sfx.tick();
          }
          if (state.timerRemaining <= 0) {
            state.timerRemaining = 0;
            updateTimerUI();
            stopTimer();
            sfx.alarm();
            showToast('انتهى الوقت! حان وقت التصويت');
            return;
          }
          updateTimerUI();
        }, 1000);
      }

      function updateTimerUI() {
        const display = document.getElementById('timer-display');
        const status = document.getElementById('timer-status');
        const ring = document.getElementById('timer-ring');
        const wrapper = document.getElementById('timer-wrapper');
        const toggleBtn = document.getElementById('btn-timer-toggle');

        display.textContent = formatTime(state.timerRemaining);
        const ratio = state.timerTotal > 0 ? Math.max(0, state.timerRemaining / state.timerTotal) : 0;
        ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));

        const isDanger = state.timerRemaining <= 30;
        ring.style.stroke = isDanger ? '#ef4444' : '#f59e0b';
        wrapper.classList.toggle('danger-pulse', isDanger && state.timerRemaining > 0 && !state.timerPaused);

        if (state.timerRemaining === 0) {
          status.textContent = 'انتهى الوقت!';
          status.className = 'text-xs font-black text-rose-400 mt-1';
        } else if (state.timerPaused) {
          status.textContent = 'متوقف مؤقتاً';
          status.className = 'text-xs font-bold text-amber-300 mt-1';
        } else {
          status.textContent = 'الوقت المتبقي';
          status.className = 'text-xs font-bold text-slate-400 mt-1';
        }

        toggleBtn.textContent = state.timerPaused ? '▶️ استكمال' : '⏸️ إيقاف مؤقت';
      }

      // ---------- Voting Phase ----------
      function openVoting() {
        stopTimer();
        state.selectedSuspects = [];
        document.getElementById('vote-title').textContent = state.spyCount > 1 ? 'من هما الجاسوسان؟' : 'من هو الجاسوس؟';
        document.getElementById('vote-subtitle').textContent = state.spyCount > 1
          ? `اختر ${state.spyCount} مشتبهين اتفقت عليهما المجموعة`
          : 'اختر اللاعب الذي اتفقت عليه المجموعة';

        renderVoteGrid();
        showScreen('vote');
      }

      function renderVoteGrid() {
        const grid = document.getElementById('vote-grid');
        grid.innerHTML = '';
        for (let i = 0; i < state.playerCount; i++) {
          const selected = state.selectedSuspects.includes(i);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `rounded-2xl p-4 border text-center transition-all font-bold ${
            selected
              ? 'bg-rose-500/20 border-rose-400 text-white shadow-lg shadow-rose-500/20 scale-[1.02]'
              : 'bg-slate-900/65 border-slate-700/60 text-slate-200 hover:border-slate-500'
          }`;
          btn.innerHTML = `
            <div class="text-2xl mb-1.5">${selected ? '🎯' : '👤'}</div>
            <div class="text-sm font-black truncate">${playerName(i)}</div>
          `;
          btn.addEventListener('click', () => {
            sfx.tap();
            if (selected) {
              state.selectedSuspects = state.selectedSuspects.filter(x => x !== i);
            } else if (state.selectedSuspects.length < state.spyCount) {
              state.selectedSuspects.push(i);
            } else {
              state.selectedSuspects.shift();
              state.selectedSuspects.push(i);
            }
            renderVoteGrid();
          });
          grid.appendChild(btn);
        }

        const confirmBtn = document.getElementById('btn-vote-confirm');
        confirmBtn.disabled = state.selectedSuspects.length !== state.spyCount;
      }

      function handleVoteConfirm() {
        const caughtAll = state.spyIndices.every(s => state.selectedSuspects.includes(s));
        if (caughtAll) {
          // Give spy last chance to guess the word
          sfx.flip();
          document.getElementById('guess-spy-names').textContent = state.spyIndices.map(playerName).join(' و ');
          const words = state.currentCategory.words;
          const grid = document.getElementById('guess-words-grid');
          grid.innerHTML = '';
          words.forEach(w => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-ghost py-3 px-2.5 rounded-xl text-xs sm:text-sm font-bold text-center hover:border-amber-400 hover:text-amber-300';
            btn.className += ' flex items-center justify-center gap-1.5';
            btn.innerHTML = `${renderWordIconHTML(w, state.currentCategory, 'w-5 h-5 rounded-md object-cover shrink-0')}<span>${w}</span>`;
            btn.addEventListener('click', () => {
              if (w === state.secretWord) {
                finalizeRound('spy-guess', w);
              } else {
                finalizeRound('citizens', w);
              }
            });
            grid.appendChild(btn);
          });
          showScreen('guess');
        } else {
          finalizeRound('spy-escape', null);
        }
      }

      // ---------- Result & Scoring ----------
      function finalizeRound(outcome, guessedWord) {
        stopTimer();
        const spiesText = state.spyIndices.map(playerName).join(' و ');
        const accusedText = state.selectedSuspects.map(playerName).join(' و ');

        const badge = document.getElementById('result-badge');
        const title = document.getElementById('result-title');
        const subtitle = document.getElementById('result-subtitle');
        const emoji = document.getElementById('result-emoji');

        if (outcome === 'citizens') {
          for (let i = 0; i < state.playerCount; i++) {
            if (!state.spyIndices.includes(i)) state.scores[i] += 1;
          }
          sfx.win();
          fireConfetti();
          emoji.textContent = '🎉';
          badge.className = 'inline-block px-3.5 py-1 rounded-full text-xs font-black mb-2 bg-emerald-500/20 text-emerald-300 border border-emerald-400/40';
          badge.textContent = 'فوز المواطنين';
          title.textContent = 'كشفتم الجاسوس!';
          subtitle.textContent = guessedWord
            ? `الجاسوس خمّن «${guessedWord}» وكانت إجابة خاطئة! (+1 لكل مواطن)`
            : 'الجاسوس لم يخمّن الكلمة السرية. (+1 لكل مواطن)';
        } else if (outcome === 'spy-guess') {
          state.spyIndices.forEach(i => state.scores[i] += 2);
          sfx.lose();
          emoji.textContent = '🤯';
          badge.className = 'inline-block px-3.5 py-1 rounded-full text-xs font-black mb-2 bg-amber-500/20 text-amber-300 border border-amber-400/40';
          badge.textContent = 'خطف الفوز!';
          title.textContent = 'الجاسوس خمّن الكلمة!';
          subtitle.textContent = `رغم كشفه، نجح ${spiesText} في تخمين «${state.secretWord}» وخطف النقاط (+2)`;
        } else {
          state.spyIndices.forEach(i => state.scores[i] += 2);
          sfx.lose();
          emoji.textContent = '🕵️';
          badge.className = 'inline-block px-3.5 py-1 rounded-full text-xs font-black mb-2 bg-rose-500/20 text-rose-300 border border-rose-400/40';
          badge.textContent = 'فوز الجاسوس';
          title.textContent = 'نجا الجاسوس!';
          subtitle.textContent = `التصويت كان على «${accusedText}» بينما الجاسوس الحقيقي أفلت بفوز مستحق (+2)`;
        }

        document.getElementById('result-word').textContent = state.secretWord;
        document.getElementById('result-cat').textContent = `${state.currentCategory.emoji} ${state.currentCategory.name}`;
        document.getElementById('result-spies').textContent = spiesText;
        document.getElementById('result-accused').textContent = `التصويت: ${accusedText}`;

        persist();
        renderMiniScoreboard();
        showScreen('result');
      }

      function getRankedPlayers() {
        return Array.from({ length: state.playerCount }, (_, i) => ({
          idx: i,
          name: playerName(i),
          score: state.scores[i] || 0
        })).sort((a, b) => b.score - a.score);
      }

      function renderMiniScoreboard() {
        const wrap = document.getElementById('result-scoreboard');
        wrap.innerHTML = '';
        const ranked = getRankedPlayers();
        ranked.slice(0, 6).forEach((p, rank) => {
          const row = document.createElement('div');
          row.className = 'flex items-center justify-between text-xs sm:text-sm py-1.5 px-2.5 rounded-lg bg-slate-800/50';
          const medal = rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : `${rank + 1}.`;
          row.innerHTML = `<span class="font-bold text-slate-200">${medal} ${p.name}</span><span class="font-black text-amber-300 tabular-nums">${p.score} ن</span>`;
          wrap.appendChild(row);
        });
      }

      function renderScoresModal() {
        const list = document.getElementById('modal-scores-list');
        list.innerHTML = '';
        getRankedPlayers().forEach((p, rank) => {
          const row = document.createElement('div');
          row.className = 'flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-900/70 border border-slate-700/50';
          const medal = rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : `${rank + 1}.`;
          row.innerHTML = `<span class="text-sm font-bold text-white">${medal} ${p.name}</span><span class="text-sm font-black text-amber-300 tabular-nums">${p.score} نقطة</span>`;
          list.appendChild(row);
        });
      }

      // ---------- Wire Events ----------
      document.getElementById('btn-home-logo').addEventListener('click', () => {
        sfx.tap();
        stopTimer();
        renderSetup();
        showScreen('setup');
      });

      document.getElementById('btn-mute').addEventListener('click', () => {
        state.muted = !state.muted;
        persist();
        document.getElementById('btn-mute').textContent = state.muted ? '🔇' : '🔊';
        if (!state.muted) sfx.tap();
      });

      // Modals
      const modalRules = document.getElementById('modal-rules');
      const modalScores = document.getElementById('modal-scores');
      document.getElementById('btn-rules-open').addEventListener('click', () => {
        sfx.tap();
        modalRules.classList.remove('hidden');
        modalRules.classList.add('flex');
      });
      document.getElementById('btn-rules-close').addEventListener('click', () => {
        modalRules.classList.add('hidden');
        modalRules.classList.remove('flex');
      });
      modalRules.addEventListener('click', (e) => {
        if (e.target === modalRules) {
          modalRules.classList.add('hidden');
          modalRules.classList.remove('flex');
        }
      });

      document.getElementById('btn-scores-open').addEventListener('click', () => {
        sfx.tap();
        renderScoresModal();
        modalScores.classList.remove('hidden');
        modalScores.classList.add('flex');
      });
      function closeScoresModal() {
        modalScores.classList.add('hidden');
        modalScores.classList.remove('flex');
      }
      document.getElementById('btn-scores-close').addEventListener('click', closeScoresModal);
      document.getElementById('btn-scores-ok').addEventListener('click', closeScoresModal);
      modalScores.addEventListener('click', (e) => {
        if (e.target === modalScores) closeScoresModal();
      });
      document.getElementById('btn-reset-scores').addEventListener('click', () => {
        state.scores = Array(12).fill(0);
        state.roundNumber = 0;
        persist();
        document.getElementById('header-round-badge').textContent = 'ج 0';
        renderScoresModal();
        if (state.activeScreen === 'result') renderMiniScoreboard();
        showToast('تم تصفير النقاط');
      });

      // Setup controls
      document.getElementById('btn-players-minus').addEventListener('click', () => {
        if (state.playerCount > 3) {
          sfx.tap();
          state.playerCount -= 1;
          persist();
          renderSetup();
        }
      });
      document.getElementById('btn-players-plus').addEventListener('click', () => {
        if (state.playerCount < 12) {
          sfx.tap();
          state.playerCount += 1;
          persist();
          renderSetup();
        }
      });
      document.getElementById('btn-spies-minus').addEventListener('click', () => {
        if (state.spyCount > 1) {
          sfx.tap();
          state.spyCount -= 1;
          persist();
          renderSetup();
        }
      });
      document.getElementById('btn-spies-plus').addEventListener('click', () => {
        if (state.spyCount < maxSpiesFor(state.playerCount)) {
          sfx.tap();
          state.spyCount += 1;
          persist();
          renderSetup();
        } else {
          showToast('يمكن إضافة جاسوس ثانٍ عند 6 لاعبين أو أكثر');
        }
      });

      document.getElementById('btn-toggle-all-cats').addEventListener('click', () => {
        sfx.tap();
        if (state.selectedCategories.length === CATEGORIES.length) {
          state.selectedCategories = [CATEGORIES[0].id];
        } else {
          state.selectedCategories = CATEGORIES.map(c => c.id);
        }
        persist();
        renderSetup();
      });

      document.getElementById('btn-toggle-hint').addEventListener('click', () => {
        sfx.tap();
        state.spyGetsCategoryHint = !state.spyGetsCategoryHint;
        persist();
        renderSetup();
      });

      document.getElementById('btn-toggle-names').addEventListener('click', () => {
        sfx.tap();
        const panel = document.getElementById('names-panel');
        const chev = document.getElementById('names-chevron');
        const open = panel.classList.toggle('hidden');
        chev.style.transform = open ? 'rotate(0deg)' : 'rotate(180deg)';
      });

      document.getElementById('btn-start-round').addEventListener('click', startNewRound);

      // Reveal controls
      document.getElementById('btn-reveal-action').addEventListener('click', () => {
        if (!state.isCardFlipped) {
          state.isCardFlipped = true;
          const isSpy = state.spyIndices.includes(state.revealIndex);
          if (isSpy) sfx.spy(); else sfx.safe();
          renderReveal();
        } else {
          sfx.tap();
          if (state.revealIndex < state.playerCount - 1) {
            // أخفِ البطاقة أولاً، ولا تكتب دور اللاعب التالي حتى يكتمل دورانها
            const btn = document.getElementById('btn-reveal-action');
            const roundAtTap = state.roundNumber;
            btn.disabled = true;
            document.getElementById('role-flip-card').classList.remove('is-flipped');
            setTimeout(() => {
              btn.disabled = false;
              if (state.activeScreen !== 'reveal' || state.roundNumber !== roundAtTap) return;
              state.isCardFlipped = false;
              state.revealIndex += 1;
              renderReveal();
            }, 620);
          } else {
            startDiscussion();
          }
        }
      });

      document.getElementById('btn-reveal-cancel').addEventListener('click', () => {
        sfx.tap();
        stopTimer();
        renderSetup();
        showScreen('setup');
      });

      // Discuss controls
      document.getElementById('btn-timer-toggle').addEventListener('click', () => {
        sfx.tap();
        state.timerPaused = !state.timerPaused;
        updateTimerUI();
      });

      document.getElementById('btn-timer-add').addEventListener('click', () => {
        sfx.tap();
        state.timerRemaining += 30;
        if (state.timerRemaining > state.timerTotal) state.timerTotal = state.timerRemaining;
        updateTimerUI();
        if (!state.timerInterval) startTimerInterval();
      });

      document.getElementById('btn-start-vote').addEventListener('click', () => {
        sfx.tap();
        openVoting();
      });

      document.getElementById('btn-next-question').addEventListener('click', () => {
        sfx.tap();
        state.questionIndex = (state.questionIndex + 1) % SMART_QUESTIONS.length;
        document.getElementById('smart-question-text').textContent = SMART_QUESTIONS[state.questionIndex];
      });

      document.getElementById('btn-toggle-wordgrid').addEventListener('click', () => {
        sfx.tap();
        const panel = document.getElementById('wordgrid-panel');
        const chev = document.getElementById('wordgrid-chevron');
        const isHidden = panel.classList.toggle('hidden');
        chev.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
      });

      // Vote controls
      document.getElementById('btn-vote-confirm').addEventListener('click', handleVoteConfirm);
      document.getElementById('btn-vote-back').addEventListener('click', () => {
        sfx.tap();
        showScreen('discuss');
        if (state.timerRemaining > 0) startTimerInterval();
      });

      // Guess skip
      document.getElementById('btn-guess-skip').addEventListener('click', () => {
        finalizeRound('citizens', null);
      });

      // Result controls
      document.getElementById('btn-next-round').addEventListener('click', startNewRound);
      document.getElementById('btn-back-setup').addEventListener('click', () => {
        sfx.tap();
        renderSetup();
        showScreen('setup');
      });

      // إبقاء الشاشة مضاءة أثناء الجولة
      let wakeLock = null;
      async function syncWakeLock() {
        try {
          const need = state.activeScreen !== 'setup' && document.visibilityState === 'visible';
          if (need && !wakeLock && navigator.wakeLock) {
            wakeLock = await navigator.wakeLock.request('screen');
            wakeLock.addEventListener('release', () => { wakeLock = null; });
          } else if (!need && wakeLock) { await wakeLock.release(); }
        } catch (_) {}
      }
      document.addEventListener('visibilitychange', syncWakeLock);
      document.addEventListener('click', () => setTimeout(syncWakeLock, 0));

      // Initial render
      renderSetup();
      showScreen('setup');
    })();
  