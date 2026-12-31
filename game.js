// Stillpoint — 4 Worlds x 10 Levels (40 Levels), Registration, UZ/EN/RU, & 5s Rewarded Ad Continue
(() => {
  const { Engine, World, Bodies, Body, Events, Vector } = Matter;

  const VW = 420;
  const VH = 746;
  const WATER_Y = 552;
  const SPAWN_Y = 178;
  const BALANCE_REQUIRED_MS = 3000;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 26;

  // World 1: 10 Progressive Boat Balance Levels!
  const BOAT_LEVELS = [
    { code: '1-1', wind: 0, items: ['book', 'teapot', 'teacup', 'cat'] },
    { code: '1-2', wind: 0, items: ['book', 'lantern', 'teapot', 'pear', 'cat'] },
    { code: '1-3', wind: 0, items: ['book', 'watch', 'teapot', 'teacup', 'cat'] },
    { code: '1-4', wind: 0.00012, items: ['book', 'book', 'lantern', 'teapot', 'pear', 'cat'] },
    { code: '1-5', wind: 0.00015, items: ['book', 'watch', 'lantern', 'teapot', 'teacup', 'cat'] },
    { code: '1-6', wind: 0.00017, items: ['book', 'pear', 'teapot', 'book', 'lantern', 'teacup', 'cat'] },
    { code: '1-7', wind: 0.00019, items: ['book', 'watch', 'teapot', 'lantern', 'pear', 'teacup', 'cat'] },
    { code: '1-8', wind: 0.00021, items: ['book', 'book', 'watch', 'teapot', 'lantern', 'pear', 'teacup', 'cat'] },
    { code: '1-9', wind: 0.00023, items: ['book', 'watch', 'teapot', 'lantern', 'book', 'pear', 'watch', 'cat'] },
    { code: '1-10', wind: 0.00025, items: ['book', 'book', 'watch', 'teapot', 'lantern', 'pear', 'teacup', 'watch', 'cat'] },
  ];
  const ENDLESS_POOL = ['book', 'teapot', 'lantern', 'cat', 'teacup', 'watch', 'pear'];

  // DOM refs
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const phoneFrame = document.getElementById('phoneFrame');

  const ringWrap = document.getElementById('balanceRingWrap');
  const ringProgress = document.getElementById('ringProgress');
  const ringLabel = document.getElementById('ringLabel');
  const chapterPill = document.getElementById('chapterPill');
  const traySlots = document.getElementById('traySlots');
  const trayLabel = document.getElementById('trayLabel');
  const toastEl = document.getElementById('toast');

  const overlayRegister = document.getElementById('overlayRegister');
  const overlayStart = document.getElementById('overlayStart');
  const overlayWin = document.getElementById('overlayWin');
  const overlayFail = document.getElementById('overlayFail');
  const overlayAd = document.getElementById('overlayAd');
  const overlayMenu = document.getElementById('overlayMenu');

  const inputPlayerName = document.getElementById('inputPlayerName');
  const btnRegisterGo = document.getElementById('btnRegisterGo');
  const startWelcome = document.getElementById('startWelcome');
  const startSub = document.getElementById('startSub');
  const startBadge = document.getElementById('startBadge');
  const regBadge = document.getElementById('regBadge');
  const regSub = document.getElementById('regSub');

  const winTitle = document.getElementById('winTitle');
  const winDesc = document.getElementById('winDesc');
  const winStars = document.getElementById('winStars');
  const failIcon = document.getElementById('failIcon');
  const failTitle = document.getElementById('failTitle');
  const failDesc = document.getElementById('failDesc');

  const adTitle = document.getElementById('adTitle');
  const adSub = document.getElementById('adSub');
  const adProgressBar = document.getElementById('adProgressBar');
  const btnAdClaim = document.getElementById('btnAdClaim');

  const menuTitle = document.getElementById('menuTitle');
  const menuSub = document.getElementById('menuSub');
  const btnDemoUnlock = document.getElementById('btnDemoUnlock');

  const btnEndless = document.getElementById('btnEndless');
  const btnMenuEndless = document.getElementById('btnMenuEndless');
  const btnRotate = document.getElementById('btnRotate');
  const btnUndo = document.getElementById('btnUndo');
  const btnRestart = document.getElementById('btnRestart');
  const lblRotate = document.getElementById('lblRotate');
  const lblUndo = document.getElementById('lblUndo');
  const lblRestart = document.getElementById('lblRestart');

  const btnSound = document.getElementById('btnSound');
  const iconSoundOn = document.getElementById('iconSoundOn');
  const iconSoundOff = document.getElementById('iconSoundOff');
  const btnMenu = document.getElementById('btnMenu');
  const btnResume = document.getElementById('btnResume');
  const btnNextLevel = document.getElementById('btnNextLevel');
  const btnReplayWin = document.getElementById('btnReplayWin');
  const btnWatchAd = document.getElementById('btnWatchAd');
  const btnRetryFail = document.getElementById('btnRetryFail');

  let toastTimeout = null;
  function showToast(msg, duration = 2500) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.add('hidden'), duration);
  }

  function setRingProgress(ratio) {
    const clamped = Math.max(0, Math.min(1, ratio));
    ringProgress.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - clamped);
  }

  function setHUD(opts) {
    if (opts.chapter !== undefined) chapterPill.textContent = opts.chapter;
    if (opts.ringLabel !== undefined) ringLabel.textContent = opts.ringLabel;
    if (opts.ringProgress !== undefined) setRingProgress(opts.ringProgress);
    if (opts.counting !== undefined) ringWrap.classList.toggle('counting', opts.counting);
    if (opts.trayLabel !== undefined) trayLabel.textContent = opts.trayLabel;
    if (opts.undoDisabled !== undefined) btnUndo.disabled = opts.undoDisabled;
    if (opts.actions) {
      btnRotate.classList.toggle('hidden', !opts.actions.rotate);
      btnUndo.classList.toggle('hidden', !opts.actions.undo);
      btnRestart.classList.toggle('hidden', !opts.actions.restart);
    }
  }

  function setTrayItems(items) {
    traySlots.innerHTML = '';
    items.forEach((slot) => {
      const el = document.createElement('div');
      el.className = 'tray-slot' + (slot.active ? ' active' : '');
      el.appendChild(createItemThumbnail(slot.key, slot.badge || null));
      traySlots.appendChild(el);
    });
  }

  // Apply active language across all static & dynamic UI elements
  function applyLanguageUI() {
    const lang = I18N.getLang();
    const prof = I18N.getProfile();

    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });

    regBadge.textContent = I18N.t('brandBadge');
    startBadge.textContent = I18N.t('brandBadge');
    regSub.textContent = I18N.t('regSub');
    inputPlayerName.placeholder = I18N.t('namePlaceholder');
    btnRegisterGo.textContent = I18N.t('startAdventure');

    startWelcome.textContent = I18N.t('welcomePlayer', { name: prof.name || 'Player' });
    startSub.textContent = I18N.t('selectWorldSub');
    btnEndless.textContent = I18N.t('endlessBtn');
    btnMenuEndless.textContent = I18N.t('endlessBtn');

    menuTitle.textContent = I18N.t('menuTitle');
    menuSub.textContent = I18N.t('menuSub', { progress: I18N.getTotalCompleted() });
    btnDemoUnlock.textContent = prof.demoUnlockAll ? I18N.t('demoUnlockOn') : I18N.t('demoUnlockOff');
    btnResume.textContent = I18N.t('resumeBtn');

    lblRotate.textContent = I18N.t('rotateBtn');
    lblUndo.textContent = I18N.t('undoBtn');
    lblRestart.textContent = I18N.t('restartBtn');

    failTitle.textContent = I18N.t('failTitle');
    btnWatchAd.textContent = I18N.t('watchAdBtn');
    btnRetryFail.textContent = I18N.t('restartFreeBtn');
    btnReplayWin.textContent = I18N.t('replayBtn');

    adTitle.textContent = I18N.t('adTitle');
    adSub.textContent = I18N.t('adSub');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = I18N.t(el.getAttribute('data-i18n'));
    });

    refreshWorldLockVisuals();
  }

  function refreshWorldLockVisuals() {
    document.querySelectorAll('.world-card').forEach((card) => {
      const wIdx = Number(card.getAttribute('data-world'));
      const unlocked = I18N.isWorldUnlocked(wIdx);
      card.classList.toggle('locked', !unlocked);
      const descEl = card.querySelector('.w-desc');
      if (descEl) {
        descEl.textContent = unlocked
          ? I18N.t(`w${wIdx + 1}Desc`)
          : I18N.t('lockedHint');
      }
    });
  }

  // Active Controller State
  let activeWorldIdx = 0;
  let activeMode = 'boat'; // 'boat' | 'endless' | 'light' | 'flyer' | 'vault'
  let gameState = 'menu'; // 'menu' | 'playing' | 'paused' | 'won' | 'lost' | 'ad'
  let lastWinInfo = null;
  let pendingFailContext = null;

  const modeCallbacks = {
    setHUD,
    setTrayItems,
    showToast,
    onLevelWin(info) {
      gameState = 'won';
      lastWinInfo = info;
      I18N.markLevelDone(info.worldIdx, info.levelIdx);
      refreshWorldLockVisuals();
      winStars.textContent = '★ ★ ★';

      if (info.hasMoreInWorld) {
        winTitle.textContent = I18N.t('winTitle');
        winDesc.textContent = I18N.t('winDesc', { code: info.code, num: info.levelIdx + 1 });
        btnNextLevel.textContent = I18N.t('nextLevelBtn');
      } else {
        const nextWorldName = I18N.t(`w${info.nextWorldIdx + 1}Title`);
        winTitle.textContent = I18N.t('worldUnlockTitle');
        winDesc.textContent = I18N.t('worldUnlockDesc', { world: nextWorldName });
        btnNextLevel.textContent = I18N.t('nextWorldBtn');
      }

      setTimeout(() => {
        if (gameState === 'won') overlayWin.classList.remove('hidden');
      }, 620);
    },
    onLevelFail(ctxInfo) {
      gameState = 'lost';
      pendingFailContext = ctxInfo;
      if (ctxInfo.mode === 'flyer') {
        failIcon.textContent = '🦋';
        failDesc.textContent = I18N.t('failFlyerDesc', { score: ctxInfo.score, goal: ctxInfo.goal });
      }
      overlayFail.classList.remove('hidden');
    },
  };

  const lightMode = StillpointModes.createLightMode(modeCallbacks);
  const flyerMode = StillpointModes.createFlyerMode(modeCallbacks);
  const vaultMode = StillpointModes.createVaultMode(modeCallbacks);

  // =========================================================================
  // 5-SECOND SHORT REWARDED AD FLOW (Continue right where you left off!)
  // =========================================================================
  let adInterval = null;
  function startShortRewardedAd() {
    gameState = 'ad';
    overlayFail.classList.add('hidden');
    overlayAd.classList.remove('hidden');
    btnAdClaim.disabled = true;
    adProgressBar.style.width = '0%';

    const totalMs = 5000;
    const startMs = performance.now();

    clearInterval(adInterval);
    adInterval = setInterval(() => {
      const elapsed = performance.now() - startMs;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      adProgressBar.style.width = `${pct}%`;
      const secLeft = Math.max(0, Math.ceil((totalMs - elapsed) / 1000));

      if (elapsed >= totalMs) {
        clearInterval(adInterval);
        btnAdClaim.disabled = false;
        btnAdClaim.textContent = I18N.t('adReady');
        SoundFX.playTick(2);
      } else {
        btnAdClaim.textContent = I18N.t('adCounting', { sec: secLeft });
      }
    }, 80);
  }

  btnAdClaim.addEventListener('click', () => {
    if (btnAdClaim.disabled) return;
    overlayAd.classList.add('hidden');
    gameState = 'playing';

    if (activeMode === 'boat' || activeMode === 'endless') {
      undoBoat(true);
    } else if (activeMode === 'flyer') {
      flyerMode.continueAfterAd();
    }
  });

  // =========================================================================
  // WORLD 1: BOAT BALANCE & ENDLESS MODE
  // =========================================================================
  let engine = null;
  let world = null;
  let boatBody = null;
  let droppedBodies = [];
  let boatLevelIdx = 0;
  let itemQueue = [];
  let currentItemKey = null;
  let aimX = VW / 2;
  let aimAngle = 0;
  let isDragging = false;
  let dropCooldown = 0;
  let balanceMs = 0;
  let lastTickSecond = -1;
  let cameraY = 0;
  let targetCameraY = 0;
  let bestEndless = Number(localStorage.getItem('stillpoint_best_endless') || 0);

  const dustMotes = Array.from({ length: 26 }, () => ({
    x: Math.random() * VW,
    y: Math.random() * (WATER_Y - 40),
    r: 0.9 + Math.random() * 1.8,
    vx: (Math.random() - 0.5) * 0.16,
    vy: -0.06 - Math.random() * 0.14,
    alpha: 0.25 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
  }));

  const windLeaves = Array.from({ length: 10 }, () => ({
    x: Math.random() * VW,
    y: 120 + Math.random() * 380,
    vx: 1.1 + Math.random() * 0.9,
    vy: 0.25 + Math.random() * 0.35,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.06,
  }));

  let ripples = [];
  let sparkles = [];

  function resizeCanvas() {
    const rect = phoneFrame.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function hideAllOverlays() {
    overlayRegister.classList.add('hidden');
    overlayStart.classList.add('hidden');
    overlayWin.classList.add('hidden');
    overlayFail.classList.add('hidden');
    overlayAd.classList.add('hidden');
    overlayMenu.classList.add('hidden');
  }

  function initBoatPhysics() {
    if (engine) {
      World.clear(engine.world, false);
      Engine.clear(engine);
    }
    engine = Engine.create({
      gravity: { x: 0, y: 1.05 },
      positionIterations: 10,
      velocityIterations: 8,
    });
    world = engine.world;
    droppedBodies = [];

    const deck = Bodies.rectangle(VW / 2, WATER_Y - 6, 170, 22, { chamfer: { radius: 6 } });
    const leftLip = Bodies.rectangle(VW / 2 - 84, WATER_Y - 19, 14, 18, { angle: -0.25, chamfer: { radius: 3 } });
    const rightLip = Bodies.rectangle(VW / 2 + 84, WATER_Y - 19, 14, 18, { angle: 0.25, chamfer: { radius: 3 } });

    boatBody = Body.create({
      parts: [deck, leftLip, rightLip],
      density: 0.0065,
      friction: 0.9,
      frictionAir: 0.06,
      restitution: 0.04,
      label: 'boat',
    });
    World.add(world, boatBody);

    Events.on(engine, 'collisionStart', (event) => {
      if (gameState !== 'playing') return;
      for (const pair of event.pairs) {
        const speed = Vector.magnitude(Vector.sub(pair.bodyA.velocity, pair.bodyB.velocity));
        if (speed < 0.75) continue;
        const itemBody = pair.bodyA.itemKey ? pair.bodyA : pair.bodyB.itemKey ? pair.bodyB : null;
        if (itemBody) {
          SoundFX.playMaterialImpact(MINIATURE_ITEMS[itemBody.itemKey].material, Math.min(1, speed / 9));
        }
      }
    });
  }

  function startWorld(worldIdx, levelIdx = 0) {
    if (!I18N.isWorldUnlocked(worldIdx)) {
      SoundFX.playFailSoft();
      showToast(I18N.t('toastLocked'), 3000);
      return;
    }
    SoundFX.ensureContext();
    activeWorldIdx = worldIdx;
    hideAllOverlays();
    gameState = 'playing';

    if (worldIdx === 0) {
      activeMode = 'boat';
      startBoatLevel(levelIdx);
    } else if (worldIdx === 1) {
      activeMode = 'light';
      lightMode.start(levelIdx);
    } else if (worldIdx === 2) {
      activeMode = 'flyer';
      flyerMode.start(levelIdx);
    } else if (worldIdx === 3) {
      activeMode = 'vault';
      vaultMode.start(levelIdx);
    }
  }

  function startBoatLevel(idx) {
    boatLevelIdx = Math.max(0, Math.min(BOAT_LEVELS.length - 1, idx));
    const lvl = BOAT_LEVELS[boatLevelIdx];
    initBoatPhysics();

    itemQueue = [...lvl.items];
    currentItemKey = itemQueue.shift() || null;
    aimX = VW / 2;
    aimAngle = 0;
    balanceMs = 0;
    lastTickSecond = -1;
    cameraY = 0;
    targetCameraY = 0;
    ripples = [];
    sparkles = [];

    setHUD({
      chapter: lvl.wind > 0 ? I18N.t('chBoatWind') : I18N.t('chBoat'),
      ringLabel: lvl.code,
      ringProgress: 0,
      counting: false,
      actions: { rotate: true, undo: true, restart: true },
      undoDisabled: true,
    });
    updateBoatTray();
    if (lvl.wind > 0) showToast(I18N.t('toastWind'));
  }

  function startEndless() {
    SoundFX.ensureContext();
    activeWorldIdx = 0;
    activeMode = 'endless';
    gameState = 'playing';
    hideAllOverlays();
    initBoatPhysics();

    itemQueue = Array.from({ length: 5 }, () => ENDLESS_POOL[Math.floor(Math.random() * ENDLESS_POOL.length)]);
    currentItemKey = itemQueue.shift();
    aimX = VW / 2;
    aimAngle = 0;
    balanceMs = 0;
    cameraY = 0;
    targetCameraY = 0;
    ripples = [];
    sparkles = [];

    setHUD({
      chapter: I18N.t('chEndless', { best: bestEndless }),
      ringLabel: '0',
      ringProgress: 0,
      counting: false,
      actions: { rotate: true, undo: true, restart: true },
      undoDisabled: true,
    });
    updateBoatTray();
  }

  function updateBoatTray() {
    const list = [];
    if (currentItemKey) list.push({ key: currentItemKey, active: true });
    for (let i = 0; i < Math.min(3, itemQueue.length); i++) {
      list.push({ key: itemQueue[i], active: false });
    }
    setTrayItems(list);
    if (list.length === 0) {
      setHUD({ trayLabel: I18N.t('trayBoatHold') });
    } else {
      const remaining = 1 + itemQueue.length;
      setHUD({
        trayLabel: I18N.t('trayBoatCurrent', { item: I18N.itemName(list[0].key), left: remaining }),
      });
    }
  }

  function dropBoatItem() {
    if (gameState !== 'playing' || !currentItemKey || dropCooldown > 0) return;
    const def = MINIATURE_ITEMS[currentItemKey];
    const spawnYWorld = SPAWN_Y + cameraY;
    const commonOpts = {
      density: def.density,
      friction: def.friction,
      frictionStatic: def.friction + 0.15,
      frictionAir: 0.015,
      restitution: def.restitution,
      angle: aimAngle,
    };

    let body;
    if (def.shape === 'circle') {
      body = Bodies.circle(aimX, spawnYWorld, def.w / 2 - 2, commonOpts);
    } else if (def.shape === 'chamferRect') {
      body = Bodies.rectangle(aimX, spawnYWorld, def.w - 4, def.h - 4, {
        ...commonOpts,
        chamfer: { radius: Math.min(def.w, def.h) * 0.28 },
      });
    } else {
      body = Bodies.rectangle(aimX, spawnYWorld, def.w, def.h, { ...commonOpts, chamfer: { radius: 4 } });
    }

    body.itemKey = currentItemKey;
    World.add(world, body);
    droppedBodies.push({ body, itemKey: currentItemKey, fallen: false });

    SoundFX.playDrop();
    dropCooldown = 420;

    if (activeMode === 'endless') {
      itemQueue.push(ENDLESS_POOL[Math.floor(Math.random() * ENDLESS_POOL.length)]);
      ringLabel.textContent = String(droppedBodies.length);
      if (droppedBodies.length > bestEndless) {
        bestEndless = droppedBodies.length;
        localStorage.setItem('stillpoint_best_endless', String(bestEndless));
        chapterPill.textContent = I18N.t('chEndless', { best: bestEndless });
      }
    }

    currentItemKey = itemQueue.shift() || null;
    aimAngle = 0;
    balanceMs = 0;
    lastTickSecond = -1;
    updateBoatTray();
    btnUndo.disabled = droppedBodies.length === 0;
  }

  function undoBoat(fromAd = false) {
    if (droppedBodies.length === 0) return;
    // Remove any fallen items (or last dropped item)
    let removedKey = null;
    for (let i = droppedBodies.length - 1; i >= 0; i--) {
      if (droppedBodies[i].fallen || i === droppedBodies.length - 1) {
        const rem = droppedBodies.splice(i, 1)[0];
        World.remove(world, rem.body);
        removedKey = rem.itemKey;
        break;
      }
    }
    if (removedKey) {
      if (currentItemKey) itemQueue.unshift(currentItemKey);
      currentItemKey = removedKey;
    }

    aimX = VW / 2;
    aimAngle = 0;
    balanceMs = 0;
    lastTickSecond = -1;

    Body.setAngularVelocity(boatBody, 0);
    Body.setAngle(boatBody, boatBody.angle * 0.3);
    Body.setVelocity(boatBody, { x: 0, y: 0 });
    droppedBodies.forEach((d) => {
      d.fallen = false;
      Body.setVelocity(d.body, { x: 0, y: 0 });
      Body.setAngularVelocity(d.body, 0);
    });

    if (activeMode === 'endless') ringLabel.textContent = String(droppedBodies.length);
    SoundFX.playRotate();
    updateBoatTray();
    btnUndo.disabled = droppedBodies.length === 0;
    showToast(I18N.t(fromAd ? 'toastContinued' : 'toastContinued'));
  }

  function updateBoat(dt, now) {
    if (dropCooldown > 0) dropCooldown -= dt;

    if (gameState === 'playing') {
      const waveOffset = Math.sin(now * 0.0018) * 3.5;
      const dx = VW / 2 - boatBody.position.x;
      const dy = WATER_Y - 8 + waveOffset - boatBody.position.y;
      Body.applyForce(boatBody, boatBody.position, {
        x: dx * 0.00085 - boatBody.velocity.x * 0.015,
        y: dy * 0.0042 - boatBody.velocity.y * 0.028,
      });
      const angleErr = Math.sin(now * 0.0013) * 0.025 - boatBody.angle;
      boatBody.torque += angleErr * 2.2 - boatBody.angularVelocity * 18;
      if (boatBody.angle > 0.72) Body.setAngle(boatBody, 0.72);
      if (boatBody.angle < -0.72) Body.setAngle(boatBody, -0.72);

      if (activeMode === 'boat' && BOAT_LEVELS[boatLevelIdx]?.wind > 0) {
        const gust = Math.max(0, Math.sin(now * 0.0009)) * BOAT_LEVELS[boatLevelIdx].wind;
        if (gust > 0.00001) {
          droppedBodies.forEach((d) => {
            if (d.body.position.y < WATER_Y - 25) Body.applyForce(d.body, d.body.position, { x: gust, y: 0 });
          });
        }
      }

      Engine.update(engine, dt);

      let highestY = WATER_Y - 80;
      let totalMotion = 0;
      for (const d of droppedBodies) {
        if (d.body.position.y < highestY) highestY = d.body.position.y;
        totalMotion += Vector.magnitude(d.body.velocity) + Math.abs(d.body.angularVelocity) * 14;
        if (!d.fallen && d.body.position.y > WATER_Y + 28) {
          d.fallen = true;
          SoundFX.playSplash();
          ripples.push({ x: d.body.position.x, y: WATER_Y + 4, r: 8, maxR: 88, alpha: 0.85 });
          gameState = 'lost';
          setRingProgress(0);
          ringWrap.classList.remove('counting');
          failIcon.textContent = '🌊';
          failDesc.textContent = I18N.t('failBoatDesc', { item: I18N.itemName(d.itemKey) });
          setTimeout(() => {
            if (gameState === 'lost') overlayFail.classList.remove('hidden');
          }, 480);
          break;
        }
      }

      targetCameraY = Math.min(0, highestY - 290);
      cameraY += (targetCameraY - cameraY) * 0.05;

      if (activeMode === 'boat' && !currentItemKey && gameState === 'playing') {
        const settled = totalMotion < 2.2 && Math.abs(boatBody.angularVelocity) < 0.035;
        if (settled || balanceMs > 0) {
          balanceMs += dt;
          setRingProgress(balanceMs / BALANCE_REQUIRED_MS);
          ringWrap.classList.add('counting');
          const secLeft = Math.ceil((BALANCE_REQUIRED_MS - balanceMs) / 1000);
          ringLabel.textContent = secLeft > 0 ? `${secLeft}` : '✓';
          const secPassed = Math.floor(balanceMs / 1000);
          if (secPassed > lastTickSecond && secPassed < 3) {
            lastTickSecond = secPassed;
            SoundFX.playTick(secPassed);
          }
          if (balanceMs >= BALANCE_REQUIRED_MS) {
            SoundFX.playWin();
            for (let i = 0; i < 32; i++) {
              sparkles.push({
                x: VW / 2 + (Math.random() - 0.5) * 160,
                y: WATER_Y - 80 - Math.random() * 140,
                vx: (Math.random() - 0.5) * 2.4,
                vy: -1.4 - Math.random() * 2.6,
                r: 2 + Math.random() * 3,
                alpha: 1,
              });
            }
            modeCallbacks.onLevelWin({
              worldIdx: 0,
              levelIdx: boatLevelIdx,
              code: BOAT_LEVELS[boatLevelIdx].code,
              hasMoreInWorld: boatLevelIdx < BOAT_LEVELS.length - 1,
              nextWorldIdx: 1,
            });
          }
        }
      }
    }

    for (const m of dustMotes) {
      m.x += m.vx + Math.sin(now * 0.001 + m.phase) * 0.08;
      m.y += m.vy;
      if (m.y < 20) { m.y = WATER_Y - 40; m.x = Math.random() * VW; }
      if (m.x < 0) m.x = VW;
      if (m.x > VW) m.x = 0;
    }
    if (activeMode === 'boat' && BOAT_LEVELS[boatLevelIdx]?.wind > 0) {
      for (const leaf of windLeaves) {
        leaf.x += leaf.vx;
        leaf.y += leaf.vy + Math.sin(now * 0.003 + leaf.rot) * 0.35;
        leaf.rot += leaf.vrot;
        if (leaf.x > VW + 20) { leaf.x = -20; leaf.y = 100 + Math.random() * 360; }
      }
    }
    for (let i = ripples.length - 1; i >= 0; i--) {
      ripples[i].r += 1.6;
      ripples[i].alpha *= 0.965;
      if (ripples[i].alpha < 0.02) ripples.splice(i, 1);
    }
    for (let i = sparkles.length - 1; i >= 0; i--) {
      sparkles[i].x += sparkles[i].vx;
      sparkles[i].y += sparkles[i].vy;
      sparkles[i].vy += 0.03;
      sparkles[i].alpha *= 0.978;
      if (sparkles[i].alpha < 0.03) sparkles.splice(i, 1);
    }
  }

  function renderBoat(now) {
    const sky = ctx.createLinearGradient(0, 0, 0, WATER_Y + 40);
    sky.addColorStop(0, '#1e2742');
    sky.addColorStop(0.38, '#3d4566');
    sky.addColorStop(0.72, '#9e6d64');
    sky.addColorStop(1, '#e6b07a');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, VW, VH);

    const sunGlow = ctx.createRadialGradient(VW * 0.72, WATER_Y - 120, 10, VW * 0.72, WATER_Y - 120, 210);
    sunGlow.addColorStop(0, 'rgba(255, 232, 180, 0.55)');
    sunGlow.addColorStop(0.45, 'rgba(255, 190, 120, 0.18)');
    sunGlow.addColorStop(1, 'rgba(255, 180, 110, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, VW, WATER_Y + 60);

    drawMountain(WATER_Y - 10, 125, '#3a415e', 0.45, 0.2);
    drawMountain(WATER_Y - 5, 82, '#2d354f', 0.68, 1.8);

    for (const m of dustMotes) {
      ctx.fillStyle = `rgba(255, 232, 182, ${m.alpha * (0.65 + Math.sin(now * 0.002 + m.phase) * 0.35)})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(0, -cameraY);

    const waterGrad = ctx.createLinearGradient(0, WATER_Y - 12, 0, VH + 80);
    waterGrad.addColorStop(0, '#3e536d');
    waterGrad.addColorStop(0.28, '#23344d');
    waterGrad.addColorStop(1, '#101929');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, WATER_Y - 8, VW, VH - WATER_Y + 140);

    if (boatBody) drawWoodenBoat(boatBody);

    for (const d of droppedBodies) {
      const def = MINIATURE_ITEMS[d.itemKey];
      ctx.save();
      ctx.translate(d.body.position.x, d.body.position.y);
      ctx.rotate(d.body.angle);
      ctx.shadowColor = 'rgba(15, 18, 28, 0.36)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 5;
      def.draw(ctx, def.w, def.h, now);
      ctx.restore();
    }

    if (gameState === 'playing' && currentItemKey && dropCooldown <= 0) {
      const def = MINIATURE_ITEMS[currentItemKey];
      const hoverY = SPAWN_Y + cameraY + Math.sin(now * 0.004) * 3;
      ctx.save();
      ctx.setLineDash([4, 7]);
      ctx.strokeStyle = 'rgba(248, 212, 139, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(aimX, hoverY + def.h / 2 + 6);
      ctx.lineTo(aimX, WATER_Y - 22);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(aimX, hoverY);
      ctx.rotate(aimAngle);
      ctx.shadowColor = 'rgba(248, 212, 139, 0.45)';
      ctx.shadowBlur = 16;
      def.draw(ctx, def.w, def.h, now);
      ctx.restore();
    }

    ctx.strokeStyle = 'rgba(255, 232, 195, 0.32)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let x = 0; x <= VW; x += 14) {
      const y = WATER_Y + 6 + Math.sin(x * 0.032 + now * 0.0024) * 3.2;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    for (const rp of ripples) {
      ctx.strokeStyle = `rgba(255, 236, 200, ${rp.alpha})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.24, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (const sp of sparkles) {
      ctx.fillStyle = `rgba(255, 224, 140, ${sp.alpha})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    if (activeMode === 'boat' && BOAT_LEVELS[boatLevelIdx]?.wind > 0) {
      for (const leaf of windLeaves) {
        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.rot);
        ctx.fillStyle = 'rgba(232, 174, 98, 0.72)';
        ctx.beginPath();
        ctx.ellipse(0, 0, 6, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function drawMountain(baseY, height, color, alpha, seed) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= VW; x += 28) {
      const n = Math.sin(x * 0.012 + seed) * 0.55 + Math.sin(x * 0.027 + seed * 2.1) * 0.3;
      ctx.lineTo(x, baseY - height * (0.45 + n * 0.45));
    }
    ctx.lineTo(VW, baseY + 60);
    ctx.lineTo(0, baseY + 60);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawWoodenBoat(body) {
    ctx.save();
    ctx.translate(body.position.x, body.position.y);
    ctx.rotate(body.angle);
    ctx.fillStyle = 'rgba(10, 16, 28, 0.38)';
    ctx.beginPath();
    ctx.ellipse(0, 22, 92, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    const hullGrad = ctx.createLinearGradient(0, -18, 0, 22);
    hullGrad.addColorStop(0, '#b57b4a');
    hullGrad.addColorStop(0.45, '#8c5830');
    hullGrad.addColorStop(1, '#543218');
    ctx.beginPath();
    ctx.moveTo(-98, -14);
    ctx.lineTo(98, -14);
    ctx.quadraticCurveTo(88, 22, 54, 22);
    ctx.lineTo(-54, 22);
    ctx.quadraticCurveTo(-88, 22, -98, -14);
    ctx.closePath();
    ctx.fillStyle = hullGrad;
    ctx.fill();

    const rimGrad = ctx.createLinearGradient(-98, 0, 98, 0);
    rimGrad.addColorStop(0, '#d8a675');
    rimGrad.addColorStop(0.5, '#f0c898');
    rimGrad.addColorStop(1, '#c48f5c');
    roundRect(ctx, -98, -17, 196, 6.5, 3);
    ctx.fillStyle = rimGrad;
    ctx.fill();
    ctx.restore();
  }

  // =========================================================================
  // UNIFIED LOOP & INPUT ROUTING
  // =========================================================================
  let lastTime = performance.now();

  function tick(now) {
    const dt = Math.min(32, now - lastTime);
    lastTime = now;

    if (activeMode === 'boat' || activeMode === 'endless') {
      updateBoat(dt, now);
    } else if (gameState === 'playing') {
      if (activeMode === 'light') lightMode.update(dt, now);
      else if (activeMode === 'flyer') flyerMode.update(dt, now);
      else if (activeMode === 'vault') vaultMode.update(dt, now);
    }

    ctx.save();
    ctx.scale(canvas.width / VW, canvas.height / VH);
    if (activeMode === 'boat' || activeMode === 'endless') renderBoat(now);
    else if (activeMode === 'light') lightMode.render(ctx, now);
    else if (activeMode === 'flyer') flyerMode.render(ctx, now);
    else if (activeMode === 'vault') vaultMode.render(ctx, now);
    ctx.restore();

    requestAnimationFrame(tick);
  }

  function clientToVirtual(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * VW,
      y: ((clientY - rect.top) / rect.height) * VH,
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    SoundFX.ensureContext();
    if (gameState !== 'playing') return;
    const pt = clientToVirtual(e.clientX, e.clientY);
    if (activeMode === 'boat' || activeMode === 'endless') {
      if (e.button === 2) {
        aimAngle += Math.PI / 12;
        SoundFX.playRotate();
        return;
      }
      isDragging = true;
      aimX = Math.max(58, Math.min(VW - 58, pt.x));
      canvas.setPointerCapture(e.pointerId);
    } else if (activeMode === 'light') {
      lightMode.onPointerDown(pt.x, pt.y);
    } else if (activeMode === 'flyer') {
      flyerMode.onPointerDown(pt.x, pt.y);
      canvas.setPointerCapture(e.pointerId);
    } else if (activeMode === 'vault') {
      vaultMode.onPointerDown(pt.x, pt.y);
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (gameState !== 'playing') return;
    const pt = clientToVirtual(e.clientX, e.clientY);
    if (activeMode === 'boat' || activeMode === 'endless') {
      if (isDragging || e.pointerType === 'mouse') aimX = Math.max(58, Math.min(VW - 58, pt.x));
    } else if (activeMode === 'flyer') {
      flyerMode.onPointerMove(pt.x, pt.y);
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (gameState !== 'playing') return;
    const pt = clientToVirtual(e.clientX, e.clientY);
    if (activeMode === 'boat' || activeMode === 'endless') {
      if (!isDragging) return;
      isDragging = false;
      aimX = Math.max(58, Math.min(VW - 58, pt.x));
      dropBoatItem();
    }
  });

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('keydown', (e) => {
    if (gameState !== 'playing') return;
    if (e.key === 'r' || e.key === 'R' || e.key === ' ') {
      if (activeMode === 'boat' || activeMode === 'endless') {
        e.preventDefault();
        aimAngle += Math.PI / 12;
        SoundFX.playRotate();
      }
    } else if (e.key === 'z' || e.key === 'Z') {
      if (activeMode === 'boat' || activeMode === 'endless') undoBoat(false);
    }
  });

  // Language Switcher Buttons (Registration + Menu)
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      I18N.setLang(btn.getAttribute('data-lang'));
      applyLanguageUI();
      // Refresh active game HUD texts if playing
      if (activeMode === 'boat') updateBoatTray();
      else if (activeMode === 'light') setHUD({ chapter: I18N.t('chLight'), trayLabel: I18N.t('trayLight') });
      else if (activeMode === 'flyer') setHUD({ chapter: I18N.t('chFlyer'), trayLabel: I18N.t('trayFlyer') });
      else if (activeMode === 'vault') setHUD({ chapter: I18N.t('chVault'), trayLabel: I18N.t('trayVault') });
    });
  });

  // Registration Submit
  btnRegisterGo.addEventListener('click', () => {
    SoundFX.ensureContext();
    I18N.registerPlayer(inputPlayerName.value, I18N.getLang());
    applyLanguageUI();
    overlayRegister.classList.add('hidden');
    overlayStart.classList.remove('hidden');
  });

  // World Selector Cards
  document.querySelectorAll('.world-card').forEach((card) => {
    card.addEventListener('click', () => {
      startWorld(Number(card.getAttribute('data-world')), 0);
    });
  });

  btnDemoUnlock.addEventListener('click', () => {
    I18N.toggleDemoUnlock();
    applyLanguageUI();
  });

  btnEndless.addEventListener('click', startEndless);
  btnMenuEndless.addEventListener('click', startEndless);

  btnRotate.addEventListener('click', () => {
    if (gameState !== 'playing') return;
    if (activeMode === 'boat' || activeMode === 'endless') {
      aimAngle += Math.PI / 12;
      SoundFX.playRotate();
    }
  });

  btnUndo.addEventListener('click', () => {
    if (activeMode === 'boat' || activeMode === 'endless') undoBoat(false);
  });

  btnWatchAd.addEventListener('click', () => {
    if (window.MonetizationBridge) {
      window.MonetizationBridge.showRewardedContinue(
        () => {
          overlayFail.classList.add('hidden');
          gameState = 'playing';
          if (activeMode === 'boat' || activeMode === 'endless') undoBoat(true);
          else if (activeMode === 'flyer') flyerMode.continueAfterAd();
        },
        startShortRewardedAd
      );
    } else {
      startShortRewardedAd();
    }
  });

  btnRetryFail.addEventListener('click', () => {
    hideAllOverlays();
    gameState = 'playing';
    if (activeMode === 'endless') startEndless();
    else if (activeMode === 'boat') startBoatLevel(boatLevelIdx);
    else if (activeMode === 'flyer') flyerMode.start(flyerMode.getLevelIdx());
  });

  btnRestart.addEventListener('click', () => {
    if (activeMode === 'endless') startEndless();
    else if (activeMode === 'boat') startBoatLevel(boatLevelIdx);
    else if (activeMode === 'light') lightMode.start(lightMode.getLevelIdx());
    else if (activeMode === 'flyer') flyerMode.start(flyerMode.getLevelIdx());
    else if (activeMode === 'vault') vaultMode.start(vaultMode.getLevelIdx());
  });

  btnNextLevel.addEventListener('click', () => {
    if (!lastWinInfo) return;
    if (lastWinInfo.hasMoreInWorld) {
      if (activeMode === 'boat') startWorld(0, boatLevelIdx + 1);
      else if (activeMode === 'light') startWorld(1, lightMode.getLevelIdx() + 1);
      else if (activeMode === 'flyer') startWorld(2, flyerMode.getLevelIdx() + 1);
      else if (activeMode === 'vault') startWorld(3, vaultMode.getLevelIdx() + 1);
    } else {
      startWorld(lastWinInfo.nextWorldIdx, 0);
    }
  });

  btnReplayWin.addEventListener('click', () => {
    if (activeMode === 'boat') startWorld(0, boatLevelIdx);
    else if (activeMode === 'light') startWorld(1, lightMode.getLevelIdx());
    else if (activeMode === 'flyer') startWorld(2, flyerMode.getLevelIdx());
    else if (activeMode === 'vault') startWorld(3, vaultMode.getLevelIdx());
  });

  btnSound.addEventListener('click', () => {
    const nextMuted = !SoundFX.isMuted();
    SoundFX.setMuted(nextMuted);
    iconSoundOn.classList.toggle('hidden', nextMuted);
    iconSoundOff.classList.toggle('hidden', !nextMuted);
  });

  btnMenu.addEventListener('click', () => {
    if (gameState === 'menu' || gameState === 'ad') return;
    gameState = 'paused';
    applyLanguageUI();
    overlayMenu.classList.remove('hidden');
  });

  btnResume.addEventListener('click', () => {
    overlayMenu.classList.add('hidden');
    gameState = 'playing';
  });

  // Boot! Show Registration screen if not registered yet, otherwise World Hub
  initBoatPhysics();
  applyLanguageUI();
  if (I18N.getProfile().registered) {
    overlayRegister.classList.add('hidden');
    overlayStart.classList.remove('hidden');
  } else {
    overlayRegister.classList.remove('hidden');
    overlayStart.classList.add('hidden');
  }
  requestAnimationFrame(tick);
})();
