// Stillpoint — Multilingual Localization (Uzbek, English, Russian) & Player Profile
const I18N = (() => {
  const STRINGS = {
    uz: {
      brandBadge: "4 DUNYO • 40 BOSQICH",
      regTitle: "Xush kelibsiz!",
      regSub: "Tilni tanlang va o'yinchi ismingizni kiriting:",
      namePlaceholder: "Ismingiz (masalan, Sardor)",
      startAdventure: "Ro'yxatdan o'tish va Boshlash",
      welcomePlayer: "Salom, {name}!",
      selectWorldSub: "Har bir dunyo 10 ta bosqichdan iborat. Keyingi dunyoni ochish uchun 10-bosqichni yakunlang.",
      w1Title: "1. Qayiq Muvozanati",
      w1Desc: "Fizika Balans • 1–10",
      w2Title: "2. Nur Labirinti",
      w2Desc: "Optik Oynalar • 11–20",
      w3Title: "3. Uchqun Parvozi",
      w3Desc: "Tezkor Arkada • 21–30",
      w4Title: "4. Qadimiy Qulf",
      w4Desc: "Mexanik Sir • 31–40",
      lockedHint: "🔒 Oldingi 10 bosqichni o'ting",
      endlessBtn: "∞ Cheksiz Minora rejimi",
      menuTitle: "Dunyolar va Sozlamalar",
      menuSub: "Bosqich: {progress}/40 • Tilni istalgan payt o'zgartiring",
      demoUnlockOn: "🔓 Test rejimi: Barcha dunyolar ochiq",
      demoUnlockOff: "🔒 Test rejimi: Barcha dunyolarni ochish",
      resumeBtn: "Davom etish",
      rotateBtn: "Burish",
      undoBtn: "Qaytarish",
      restartBtn: "Qayta",
      winTitle: "Mukammal!",
      winDesc: "{code} bosqich ({num}/10) muvaffaqiyatli yakunlandi!",
      worldUnlockTitle: "Yangi Dunyo Ochildi!",
      worldUnlockDesc: "Tabriklaymiz! Endi {world} o'yinini o'ynashingiz mumkin!",
      nextLevelBtn: "Keyingi bosqich",
      nextWorldBtn: "✨ Keyingi dunyoga o'tish",
      replayBtn: "Qayta o'ynash",
      failTitle: "O'yin to'xtadi",
      failBoatDesc: "{item} suvga tushib ketdi. Davom etish uchun qisqa reklama ko'ring yoki boshidan boshlang.",
      failFlyerDesc: "To'siqqa tegdingiz ({score}/{goal} uchqun). Reklama ko'rib shu joydan davom eting yoki boshidan boshlang.",
      watchAdBtn: "🎬 Qisqa reklama ko'rib davom etish (5s)",
      restartFreeBtn: "🔄 O'yinni boshidan boshlash (Bepul)",
      adTitle: "Qisqa Reklama",
      adSub: "Stillpoint • Halol va bepul o'yin (Reklamasiz: $0.99)",
      adCounting: "Mukofotga qoldi: {sec} soniya...",
      adReady: "✓ Tayyor! O'yinni davom ettirish",
      chBoat: "1-dunyo • Qayiq Muvozanati",
      chBoatWind: "1-dunyo • Shamolli Ko'l",
      chLight: "2-dunyo • Nur Labirinti",
      chFlyer: "3-dunyo • Uchqun Parvozi",
      chVault: "4-dunyo • Qadimiy Qulf",
      chEndless: "Cheksiz Rejim • Rekord: {best}",
      trayBoatCurrent: "Hozirgi: {item} ({left} ta qoldi)",
      trayBoatHold: "Muvozanatni 3 soniya saqlang...",
      trayLight: "Oynalarga tegib buring va oltin nurni kristallarga ulang!",
      trayFlyer: "Barmog'ingizni surib uchqunlarni yig'ing — to'siqlardan qoching!",
      trayVault: "Halqalarni bosib buring — barcha oltin nuqtalarni yuqoriga keltiring!",
      toastWind: "🍃 Diqqat: Shamol esmoqda!",
      toastContinued: "✨ O'yin shu joydan davom etmoqda!",
      toastShield: "🛡️ 2 soniyalik himoya qalqoni faol!",
      toastLocked: "🔒 Avval oldingi dunyoning 10 bosqichini yakunlang (yoki Menyudan Test rejimini yoqing).",
      items: {
        book: "Eski Kitob",
        teapot: "Chinni Choynak",
        lantern: "Shisha Fonar",
        cat: "Mushukcha",
        teacup: "Yog'och Piyola",
        watch: "Mis Soat",
        pear: "Yashil Nok",
      },
    },

    en: {
      brandBadge: "4 WORLDS • 40 LEVELS",
      regTitle: "Welcome!",
      regSub: "Choose your language and enter your player name:",
      namePlaceholder: "Your name (e.g., Alex)",
      startAdventure: "Register & Start",
      welcomePlayer: "Hello, {name}!",
      selectWorldSub: "Each world has 10 levels. Complete all 10 levels to unlock the next game genre.",
      w1Title: "1. Boat Balance",
      w1Desc: "Physics Stacking • 1–10",
      w2Title: "2. Light Labyrinth",
      w2Desc: "Optical Mirrors • 11–20",
      w3Title: "3. Spark Flight",
      w3Desc: "Action Arcade • 21–30",
      w4Title: "4. Ancient Vault",
      w4Desc: "Mechanical Lock • 31–40",
      lockedHint: "🔒 Complete previous 10 levels",
      endlessBtn: "∞ Endless Tower Mode",
      menuTitle: "Worlds & Settings",
      menuSub: "Progress: {progress}/40 • Change language anytime",
      demoUnlockOn: "🔓 Test Mode: All worlds unlocked",
      demoUnlockOff: "🔒 Test Mode: Unlock all worlds",
      resumeBtn: "Resume",
      rotateBtn: "Rotate",
      undoBtn: "Undo",
      restartBtn: "Restart",
      winTitle: "Perfect!",
      winDesc: "Level {code} ({num}/10) completed!",
      worldUnlockTitle: "New World Unlocked!",
      worldUnlockDesc: "Congratulations! You unlocked {world}!",
      nextLevelBtn: "Next Level",
      nextWorldBtn: "✨ Enter Next World",
      replayBtn: "Replay Level",
      failTitle: "Run Interrupted",
      failBoatDesc: "{item} fell into the lake. Watch a short ad to continue or restart from the beginning.",
      failFlyerDesc: "Hit an obstacle ({score}/{goal} sparks). Watch a short ad to continue with a shield or restart.",
      watchAdBtn: "🎬 Watch Short Ad to Continue (5s)",
      restartFreeBtn: "🔄 Restart From Beginning (Free)",
      adTitle: "Short Rewarded Ad",
      adSub: "Stillpoint • Fair Free-to-Play (Remove Ads: $0.99)",
      adCounting: "Reward ready in {sec}s...",
      adReady: "✓ Ready! Continue Game",
      chBoat: "World 1 • Boat Balance",
      chBoatWind: "World 1 • Windy Lake",
      chLight: "World 2 • Light Labyrinth",
      chFlyer: "World 3 • Spark Flight",
      chVault: "World 4 • Ancient Vault",
      chEndless: "Endless Mode • Best: {best}",
      trayBoatCurrent: "Current: {item} ({left} left)",
      trayBoatHold: "Hold steady balance for 3 seconds...",
      trayLight: "Tap mirrors to bounce the golden beam onto every crystal!",
      trayFlyer: "Drag to glide & collect golden sparks — dodge crimson gates!",
      trayVault: "Tap concentric rings to align all golden gems at the top!",
      toastWind: "🍃 Watch out: Wind breeze active!",
      toastContinued: "✨ Continuing right where you left off!",
      toastShield: "🛡️ 2-second golden shield active!",
      toastLocked: "🔒 Complete the previous 10 levels first (or enable Test Mode in Menu).",
      items: {
        book: "Vintage Book",
        teapot: "Porcelain Teapot",
        lantern: "Glass Lantern",
        cat: "Sleeping Cat",
        teacup: "Wooden Teacup",
        watch: "Brass Watch",
        pear: "Green Pear",
      },
    },

    ru: {
      brandBadge: "4 МИРА • 40 УРОВНЕЙ",
      regTitle: "Добро пожаловать!",
      regSub: "Выберите язык и введите имя игрока:",
      namePlaceholder: "Ваше имя (напр., Тимур)",
      startAdventure: "Регистрация и Старт",
      welcomePlayer: "Привет, {name}!",
      selectWorldSub: "В каждом мире 10 уровней. Пройдите все 10, чтобы открыть следующий жанр игры.",
      w1Title: "1. Баланс Лодки",
      w1Desc: "Физика • 1–10",
      w2Title: "2. Лабиринт Света",
      w2Desc: "Оптика и Зеркала • 11–20",
      w3Title: "3. Полёт Искры",
      w3Desc: "Экшн Аркада • 21–30",
      w4Title: "4. Древний Замок",
      w4Desc: "Механика Колец • 31–40",
      lockedHint: "🔒 Пройдите прошлые 10 уровней",
      endlessBtn: "∞ Бесконечная Башня",
      menuTitle: "Миры и Настройки",
      menuSub: "Прогресс: {progress}/40 • Язык можно менять всегда",
      demoUnlockOn: "🔓 Тест-режим: Все миры открыты",
      demoUnlockOff: "🔒 Тест-режим: Открыть все миры",
      resumeBtn: "Продолжить",
      rotateBtn: "Повернуть",
      undoBtn: "Отмена",
      restartBtn: "Заново",
      winTitle: "Идеально!",
      winDesc: "Уровень {code} ({num}/10) успешно пройден!",
      worldUnlockTitle: "Открыт Новый Мир!",
      worldUnlockDesc: "Поздравляем! Теперь доступен мир: {world}!",
      nextLevelBtn: "Следующий уровень",
      nextWorldBtn: "✨ Перейти в новый мир",
      replayBtn: "Переиграть",
      failTitle: "Игра прервана",
      failBoatDesc: "{item} упал в воду. Посмотрите короткую рекламу для продолжения или начните сначала.",
      failFlyerDesc: "Столкновение ({score}/{goal} искр). Посмотрите рекламу, чтобы продолжить со щитом, или начните сначала.",
      watchAdBtn: "🎬 Короткая реклама — Продолжить (5с)",
      restartFreeBtn: "🔄 Начать уровень сначала (Бесплатно)",
      adTitle: "Короткая Реклама",
      adSub: "Stillpoint • Честная игра (Без рекламы: $0.99)",
      adCounting: "Награда через {sec} сек...",
      adReady: "✓ Готово! Продолжить игру",
      chBoat: "Мир 1 • Баланс Лодки",
      chBoatWind: "Мир 1 • Ветреное Озеро",
      chLight: "Мир 2 • Лабиринт Света",
      chFlyer: "Мир 3 • Полёт Искры",
      chVault: "Мир 4 • Древний Замок",
      chEndless: "Бесконечный • Рекорд: {best}",
      trayBoatCurrent: "Сейчас: {item} (осталось {left})",
      trayBoatHold: "Удерживайте равновесие 3 секунды...",
      trayLight: "Нажимайте на зеркала, чтобы направить луч в кристаллы!",
      trayFlyer: "Ведите пальцем, собирайте искры и уклоняйтесь от преград!",
      trayVault: "Вращайте кольца, чтобы совместить все золотые точки наверху!",
      toastWind: "🍃 Внимание: Дует ветер!",
      toastContinued: "✨ Продолжаем с того же места!",
      toastShield: "🛡️ Золотой щит активен на 2 секунды!",
      toastLocked: "🔒 Сначала пройдите 10 уровней прошлого мира (или включите Тест-режим в Меню).",
      items: {
        book: "Старая Книга",
        teapot: "Фарфоровый Чайник",
        lantern: "Стеклянный Фонарь",
        cat: "Спящий Кот",
        teacup: "Деревянная Пиала",
        watch: "Медные Часы",
        pear: "Зелёная Груша",
      },
    },
  };

  let profile = loadProfile();

  function loadProfile() {
    try {
      const raw = localStorage.getItem('stillpoint_profile_v2');
      if (raw) return JSON.parse(raw);
    } catch {}
    return {
      registered: false,
      name: '',
      lang: 'uz',
      unlockedWorld: 0, // 0..3
      demoUnlockAll: false,
      completedLevels: {}, // e.g. "0-0": true
    };
  }

  function saveProfile() {
    try {
      localStorage.setItem('stillpoint_profile_v2', JSON.stringify(profile));
    } catch {}
  }

  function setLang(lang) {
    if (STRINGS[lang]) {
      profile.lang = lang;
      saveProfile();
    }
  }

  function getLang() {
    return profile.lang || 'uz';
  }

  function t(key, vars = {}) {
    const dict = STRINGS[profile.lang] || STRINGS.uz;
    let str = dict[key] || STRINGS.uz[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }

  function itemName(itemKey) {
    const dict = STRINGS[profile.lang] || STRINGS.uz;
    return (dict.items && dict.items[itemKey]) || itemKey;
  }

  function getProfile() {
    return profile;
  }

  function registerPlayer(name, lang) {
    profile.name = (name || '').trim() || (lang === 'en' ? 'Player' : lang === 'ru' ? 'Игрок' : "O'yinchi");
    profile.lang = lang || profile.lang;
    profile.registered = true;
    saveProfile();
  }

  function markLevelDone(worldIdx, levelIdx) {
    profile.completedLevels[`${worldIdx}-${levelIdx}`] = true;
    // Unlock next world when level 10 (index 9) is completed
    if (levelIdx >= 9 && worldIdx + 1 > profile.unlockedWorld && worldIdx < 3) {
      profile.unlockedWorld = worldIdx + 1;
    }
    saveProfile();
  }

  function getTotalCompleted() {
    return Object.keys(profile.completedLevels).length;
  }

  function isWorldUnlocked(worldIdx) {
    return profile.demoUnlockAll || worldIdx <= profile.unlockedWorld;
  }

  function toggleDemoUnlock() {
    profile.demoUnlockAll = !profile.demoUnlockAll;
    saveProfile();
    return profile.demoUnlockAll;
  }

  return {
    t,
    itemName,
    setLang,
    getLang,
    getProfile,
    registerPlayer,
    markLevelDone,
    getTotalCompleted,
    isWorldUnlocked,
    toggleDemoUnlock,
  };
})();
