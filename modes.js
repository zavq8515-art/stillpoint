// Stillpoint — 10 Progressive Levels Each for Worlds 2, 3, and 4 (Localized UZ/EN/RU)
window.StillpointModes = (() => {
  const VW = 420;
  const VH = 746;

  // =========================================================================
  // WORLD 2: "NUR LABIRINTI" — 10 Verified Solvable Optical Mirror Levels
  // =========================================================================
  function createLightMode(callbacks) {
    // DIRS: 0=Right, 1=Down, 2=Left, 3=Up
    // Mirror type 0 ('/'): Right->Up, Up->Right, Left->Down, Down->Left
    // Mirror type 1 ('\'): Right->Down, Down->Right, Left->Up, Up->Left
    const DIRS = [
      { dx: 1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 },
      { dx: 0, dy: -1 },
    ];

    const LEVELS = [
      // 2-1: Simple 3-mirror bend
      {
        code: '2-1',
        emitter: { c: 0, r: 1, dir: 0 },
        targets: [{ c: 4, r: 4 }],
        walls: [{ c: 2, r: 1 }, { c: 2, r: 2 }],
        mirrors: [
          { c: 1, r: 1, type: 0 }, // -> 1 (\) Down
          { c: 1, r: 3, type: 0 }, // -> 1 (\) Right
          { c: 4, r: 3, type: 0 }, // -> 1 (\) Down to (4,4)
        ],
      },
      // 2-2: First Prism Splitter (2 targets!)
      {
        code: '2-2',
        emitter: { c: 0, r: 0, dir: 0 },
        targets: [{ c: 4, r: 2 }, { c: 0, r: 5 }],
        walls: [{ c: 1, r: 2 }, { c: 1, r: 3 }],
        mirrors: [
          { c: 3, r: 0, type: 0 }, // -> 1 (\) Down
          { c: 3, r: 2, type: 0, splitter: true }, // -> 1 (\) Right to (4,2) & Down to (3,5)
          { c: 3, r: 5, type: 1 }, // -> 0 (/) Left to (0,5)
        ],
      },
      // 2-3: Zig-zag down the temple
      {
        code: '2-3',
        emitter: { c: 0, r: 0, dir: 1 }, // Down
        targets: [{ c: 4, r: 5 }],
        walls: [{ c: 2, r: 1 }, { c: 2, r: 3 }],
        mirrors: [
          { c: 0, r: 2, type: 0 }, // -> 1 (\) Right
          { c: 4, r: 2, type: 0 }, // -> 1 (\) Down
          { c: 4, r: 4, type: 1 }, // -> 0 (/) Left
          { c: 1, r: 4, type: 1 }, // -> 0 (/) Down? No: Left->(0 '/')->Down to (1,5)
          { c: 1, r: 5, type: 0 }, // -> 1 (\) Right to (4,5)
        ],
      },
      // 2-4: Upward reflection & splitter
      {
        code: '2-4',
        emitter: { c: 0, r: 5, dir: 0 }, // Right
        targets: [{ c: 2, r: 0 }, { c: 4, r: 2 }],
        walls: [{ c: 1, r: 2 }, { c: 3, r: 4 }],
        mirrors: [
          { c: 2, r: 5, type: 1 }, // -> 0 (/) Up
          { c: 2, r: 2, type: 1, splitter: true }, // -> 0 (/) Right to (4,2) & Up to (2,0)
        ],
      },
      // 2-5: Perimeter sweep
      {
        code: '2-5',
        emitter: { c: 4, r: 0, dir: 2 }, // Left
        targets: [{ c: 3, r: 3 }],
        walls: [{ c: 2, r: 1 }, { c: 2, r: 2 }, { c: 2, r: 3 }],
        mirrors: [
          { c: 0, r: 0, type: 1 }, // -> 0 (/) Down
          { c: 0, r: 5, type: 0 }, // -> 1 (\) Right
          { c: 4, r: 5, type: 1 }, // -> 0 (/) Up
          { c: 4, r: 3, type: 0 }, // -> 1 (\) Left to (3,3)
        ],
      },
      // 2-6: Twin splitter chamber
      {
        code: '2-6',
        emitter: { c: 2, r: 0, dir: 1 }, // Down
        targets: [{ c: 0, r: 2 }, { c: 4, r: 4 }],
        walls: [{ c: 0, r: 4 }, { c: 4, r: 2 }],
        mirrors: [
          { c: 2, r: 2, type: 1, splitter: true }, // -> 0 (/) Left to (0,2) & Down to (2,4)
          { c: 2, r: 4, type: 0 }, // -> 1 (\) Right to (4,4)
        ],
      },
      // 2-7: Three-crystal cathedral
      {
        code: '2-7',
        emitter: { c: 0, r: 2, dir: 0 }, // Right
        targets: [{ c: 2, r: 0 }, { c: 4, r: 2 }, { c: 2, r: 5 }],
        walls: [{ c: 1, r: 1 }, { c: 3, r: 1 }, { c: 1, r: 4 }],
        mirrors: [
          { c: 2, r: 2, type: 1, splitter: true }, // -> 0 (/) Up to (2,0) & Right to (4,2)? Wait: let's add second splitter!
          { c: 3, r: 2, type: 0, splitter: true }, // -> 1 (\) Down to (3,5) & Right to (4,2)
          { c: 3, r: 5, type: 1 }, // -> 0 (/) Left to (2,5)
        ],
      },
      // 2-8: Deep maze reflection
      {
        code: '2-8',
        emitter: { c: 0, r: 0, dir: 0 },
        targets: [{ c: 2, r: 3 }],
        walls: [{ c: 1, r: 2 }, { c: 3, r: 2 }, { c: 2, r: 4 }],
        mirrors: [
          { c: 4, r: 0, type: 0 }, // -> 1 (\) Down
          { c: 4, r: 5, type: 1 }, // -> 0 (/) Left
          { c: 0, r: 5, type: 0 }, // -> 1 (\) Up
          { c: 0, r: 3, type: 1 }, // -> 0 (/) Right to (2,3)
        ],
      },
      // 2-9: Cross-beam sanctuary
      {
        code: '2-9',
        emitter: { c: 4, r: 5, dir: 3 }, // Up
        targets: [{ c: 0, r: 1 }, { c: 0, r: 4 }],
        walls: [{ c: 2, r: 2 }, { c: 2, r: 3 }],
        mirrors: [
          { c: 4, r: 4, type: 0, splitter: true }, // -> 1 (\) Left to (0,4) & Up to (4,1)
          { c: 4, r: 1, type: 0 }, // -> 1 (\) Left to (0,1)
        ],
      },
      // 2-10: Grand Crystal Finale (3 targets!)
      {
        code: '2-10',
        emitter: { c: 0, r: 0, dir: 0 },
        targets: [{ c: 4, r: 0 }, { c: 0, r: 3 }, { c: 4, r: 5 }],
        walls: [{ c: 1, r: 1 }, { c: 3, r: 2 }, { c: 1, r: 4 }],
        mirrors: [
          { c: 2, r: 0, type: 0, splitter: true }, // -> 1 (\) Down to (2,3) & Right to (4,0)
          { c: 2, r: 3, type: 1, splitter: true }, // -> 0 (/) Left to (0,3) & Down to (2,5)
          { c: 2, r: 5, type: 0 }, // -> 1 (\) Right to (4,5)
        ],
      },
    ];

    const CELL = 66;
    const GRID_X = (VW - 5 * CELL) / 2;
    const GRID_Y = 176;

    let levelIdx = 0;
    let mirrors = [];
    let beamSegments = [];
    let litTargets = new Set();
    let state = 'playing';
    let winTimer = 0;

    function start(idx = 0) {
      levelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
      const lvl = LEVELS[levelIdx];
      mirrors = lvl.mirrors.map((m) => ({ ...m, animAngle: m.type === 0 ? -Math.PI / 4 : Math.PI / 4 }));
      state = 'playing';
      winTimer = 0;
      traceBeams();

      callbacks.setHUD({
        chapter: I18N.t('chLight'),
        ringLabel: lvl.code,
        ringProgress: 0,
        counting: false,
        trayLabel: I18N.t('trayLight'),
        actions: { rotate: false, launch: false, undo: false, restart: true },
        undoDisabled: true,
      });
      callbacks.setTrayItems([]);
    }

    function cellCenter(c, r) {
      return { x: GRID_X + c * CELL + CELL / 2, y: GRID_Y + r * CELL + CELL / 2 };
    }

    function reflect(dir, mirrorType) {
      if (mirrorType === 0) return [3, 2, 1, 0][dir];
      return [1, 0, 3, 2][dir];
    }

    function traceBeams() {
      const lvl = LEVELS[levelIdx];
      beamSegments = [];
      litTargets = new Set();

      const queue = [{ c: lvl.emitter.c, r: lvl.emitter.r, dir: lvl.emitter.dir }];
      const visited = new Set();
      let safety = 0;

      while (queue.length > 0 && safety++ < 70) {
        let { c, r, dir } = queue.shift();
        const key = `${c},${r},${dir}`;
        if (visited.has(key)) continue;
        visited.add(key);

        let curC = c, curR = r;
        const startPt = cellCenter(curC, curR);

        for (let step = 0; step < 12; step++) {
          const nc = curC + DIRS[dir].dx;
          const nr = curR + DIRS[dir].dy;

          if (nc < 0 || nc >= 5 || nr < 0 || nr >= 6) {
            const endPt = cellCenter(curC, curR);
            beamSegments.push({
              x1: startPt.x,
              y1: startPt.y,
              x2: endPt.x + DIRS[dir].dx * (CELL * 0.48),
              y2: endPt.y + DIRS[dir].dy * (CELL * 0.48),
            });
            break;
          }

          curC = nc;
          curR = nr;

          if (lvl.walls.some((w) => w.c === curC && w.r === curR)) {
            const wallPt = cellCenter(curC, curR);
            beamSegments.push({
              x1: startPt.x,
              y1: startPt.y,
              x2: wallPt.x - DIRS[dir].dx * (CELL * 0.35),
              y2: wallPt.y - DIRS[dir].dy * (CELL * 0.35),
            });
            break;
          }

          const tIdx = lvl.targets.findIndex((t) => t.c === curC && t.r === curR);
          if (tIdx !== -1) {
            litTargets.add(tIdx);
            const tPt = cellCenter(curC, curR);
            beamSegments.push({ x1: startPt.x, y1: startPt.y, x2: tPt.x, y2: tPt.y });
            break;
          }

          const m = mirrors.find((mi) => mi.c === curC && mi.r === curR);
          if (m) {
            const mPt = cellCenter(curC, curR);
            beamSegments.push({ x1: startPt.x, y1: startPt.y, x2: mPt.x, y2: mPt.y });
            queue.push({ c: curC, r: curR, dir: reflect(dir, m.type) });
            if (m.splitter) queue.push({ c: curC, r: curR, dir });
            break;
          }
        }
      }

      callbacks.setHUD({ ringProgress: litTargets.size / lvl.targets.length });
      if (litTargets.size === lvl.targets.length && state === 'playing') {
        state = 'winning';
        winTimer = 0;
        SoundFX.playLanternLight();
      }
    }

    function onPointerDown(vx, vy) {
      if (state !== 'playing') return;
      for (const m of mirrors) {
        const pt = cellCenter(m.c, m.r);
        if (Math.hypot(vx - pt.x, vy - pt.y) < CELL * 0.48) {
          m.type = m.type === 0 ? 1 : 0;
          SoundFX.playMaterialImpact('glass', 0.65);
          traceBeams();
          return;
        }
      }
    }

    function update(dt) {
      for (const m of mirrors) {
        const target = m.type === 0 ? -Math.PI / 4 : Math.PI / 4;
        m.animAngle += (target - m.animAngle) * 0.22;
      }
      if (state === 'winning') {
        winTimer += dt;
        if (winTimer > 680) {
          state = 'won';
          SoundFX.playWin();
          callbacks.setHUD({ counting: true, ringLabel: '✓' });
          callbacks.onLevelWin({
            worldIdx: 1,
            levelIdx,
            code: LEVELS[levelIdx].code,
            hasMoreInWorld: levelIdx < LEVELS.length - 1,
            nextWorldIdx: 2,
          });
        }
      }
    }

    function render(ctx, now) {
      const lvl = LEVELS[levelIdx];
      const bg = ctx.createRadialGradient(VW / 2, 340, 20, VW / 2, 340, 440);
      bg.addColorStop(0, '#0e2c2f');
      bg.addColorStop(0.65, '#07181b');
      bg.addColorStop(1, '#030b0d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, VW, VH);

      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 5; c++) {
          const x = GRID_X + c * CELL;
          const y = GRID_Y + r * CELL;
          roundRect(ctx, x + 3, y + 3, CELL - 6, CELL - 6, 10);
          ctx.fillStyle = 'rgba(22, 62, 66, 0.35)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(116, 224, 212, 0.14)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      for (const w of lvl.walls) {
        const pt = cellCenter(w.c, w.r);
        const grad = ctx.createLinearGradient(pt.x - 24, pt.y - 24, pt.x + 24, pt.y + 24);
        grad.addColorStop(0, '#364d52');
        grad.addColorStop(1, '#1a272a');
        roundRect(ctx, pt.x - 24, pt.y - 24, 48, 48, 9);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(140, 195, 190, 0.25)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      ctx.save();
      ctx.lineCap = 'round';
      const pulse = 0.88 + Math.sin(now * 0.008) * 0.12;
      for (const seg of beamSegments) {
        ctx.strokeStyle = `rgba(255, 200, 80, ${0.26 * pulse})`;
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(seg.x1, seg.y1); ctx.lineTo(seg.x2, seg.y2); ctx.stroke();

        ctx.strokeStyle = `rgba(255, 225, 130, ${0.75 * pulse})`;
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(seg.x1, seg.y1); ctx.lineTo(seg.x2, seg.y2); ctx.stroke();

        ctx.strokeStyle = '#fffdf0';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(seg.x1, seg.y1); ctx.lineTo(seg.x2, seg.y2); ctx.stroke();
      }
      ctx.restore();

      const em = cellCenter(lvl.emitter.c, lvl.emitter.r);
      const emGlow = ctx.createRadialGradient(em.x, em.y, 4, em.x, em.y, 32);
      emGlow.addColorStop(0, 'rgba(255, 238, 165, 0.95)');
      emGlow.addColorStop(1, 'rgba(255, 190, 70, 0)');
      ctx.fillStyle = emGlow;
      ctx.beginPath(); ctx.arc(em.x, em.y, 32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8d48b';
      ctx.beginPath(); ctx.arc(em.x, em.y, 13, 0, Math.PI * 2); ctx.fill();

      lvl.targets.forEach((t, idx) => {
        const pt = cellCenter(t.c, t.r);
        const isLit = litTargets.has(idx);
        ctx.save();
        ctx.translate(pt.x, pt.y);
        if (isLit) {
          const tg = ctx.createRadialGradient(0, 0, 4, 0, 0, 36);
          tg.addColorStop(0, 'rgba(130, 255, 230, 0.85)');
          tg.addColorStop(1, 'rgba(80, 220, 200, 0)');
          ctx.fillStyle = tg;
          ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fill();
        }
        for (let p = 0; p < 6; p++) {
          ctx.rotate(Math.PI / 3);
          ctx.fillStyle = isLit ? '#a8fff0' : 'rgba(100, 165, 165, 0.45)';
          ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(5, -16); ctx.lineTo(0, -22); ctx.lineTo(-5, -16); ctx.closePath(); ctx.fill();
        }
        ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fillStyle = isLit ? '#fff9d6' : '#355c60';
        ctx.fill();
        ctx.restore();
      });

      for (const m of mirrors) {
        const pt = cellCenter(m.c, m.r);
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.strokeStyle = m.splitter ? 'rgba(140, 235, 255, 0.35)' : 'rgba(248, 212, 139, 0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.stroke();
        ctx.rotate(m.animAngle);
        if (m.splitter) {
          roundRect(ctx, -23, -5, 46, 10, 4);
          ctx.fillStyle = 'rgba(130, 240, 255, 0.72)'; ctx.fill();
          ctx.strokeStyle = '#e0fbff'; ctx.lineWidth = 1.6; ctx.stroke();
        } else {
          roundRect(ctx, -24, -4.5, 48, 9, 4);
          ctx.fillStyle = '#d9a952'; ctx.fill();
          roundRect(ctx, -22, -2, 44, 4, 2);
          ctx.fillStyle = '#e8fbff'; ctx.fill();
        }
        ctx.restore();
      }
    }

    return {
      id: 'light',
      levelCount: LEVELS.length,
      start,
      update,
      render,
      continueAfterAd: () => {},
      onPointerDown,
      onPointerMove: () => {},
      onPointerUp: () => {},
      getLevelIdx: () => levelIdx,
    };
  }

  // =========================================================================
  // WORLD 3: "UCHQUN PARVOZI" — 10 Progressive Action Levels + Ad Shield Continue
  // =========================================================================
  function createFlyerMode(callbacks) {
    const LEVELS = Array.from({ length: 10 }, (_, i) => ({
      code: `3-${i + 1}`,
      goal: 10 + i * 2, // 10 -> 28 sparks
      speed: 2.9 + i * 0.22,
      spawnMs: Math.max(760, 1200 - i * 44),
      gapW: Math.max(106, 134 - i * 3),
    }));

    let levelIdx = 0;
    let player = { x: VW / 2, y: 510, targetX: VW / 2, targetY: 510, trail: [] };
    let obstacles = [];
    let sparks = [];
    let bgBamboo = Array.from({ length: 8 }, (_, i) => ({
      x: i * 62 + 15,
      w: 10 + (i % 3) * 5,
      alpha: 0.12 + (i % 3) * 0.05,
    }));
    let score = 0;
    let spawnTimer = 0;
    let sparkTimer = 0;
    let shieldMs = 0;
    let state = 'playing';

    function start(idx = 0) {
      levelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
      const lvl = LEVELS[levelIdx];
      player = { x: VW / 2, y: 510, targetX: VW / 2, targetY: 510, trail: [] };
      obstacles = [];
      sparks = [];
      score = 0;
      spawnTimer = 350;
      sparkTimer = 200;
      shieldMs = 800;
      state = 'playing';

      callbacks.setHUD({
        chapter: I18N.t('chFlyer'),
        ringLabel: `0/${lvl.goal}`,
        ringProgress: 0,
        counting: false,
        trayLabel: I18N.t('trayFlyer'),
        actions: { rotate: false, launch: false, undo: false, restart: true },
        undoDisabled: true,
      });
      callbacks.setTrayItems([]);
    }

    function continueAfterAd() {
      // Clear nearby obstacles, keep score, activate 2s golden shield!
      obstacles = obstacles.filter((o) => Math.abs(o.y - player.y) > 130);
      shieldMs = 2200;
      state = 'playing';
      callbacks.showToast(I18N.t('toastShield'));
    }

    function onPointerDown(vx, vy) {
      if (state !== 'playing') return;
      player.targetX = Math.max(28, Math.min(VW - 28, vx));
      player.targetY = Math.max(150, Math.min(VH - 140, vy));
    }

    function onPointerMove(vx, vy) {
      if (state !== 'playing') return;
      player.targetX = Math.max(28, Math.min(VW - 28, vx));
      player.targetY = Math.max(150, Math.min(VH - 140, vy));
    }

    function update(dt) {
      if (state !== 'playing') return;
      const lvl = LEVELS[levelIdx];
      const stepScale = dt / 16.67;

      if (shieldMs > 0) shieldMs -= dt;

      player.x += (player.targetX - player.x) * 0.22;
      player.y += (player.targetY - player.y) * 0.22;
      player.trail.push({ x: player.x, y: player.y, alpha: 0.8 });
      if (player.trail.length > 22) player.trail.shift();
      player.trail.forEach((t) => {
        t.y += lvl.speed * 0.65 * stepScale;
        t.alpha *= 0.91;
      });

      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnTimer = lvl.spawnMs;
        const gapW = lvl.gapW;
        const gapX = 50 + Math.random() * (VW - 100 - gapW);
        if (gapX > 24) obstacles.push({ x: gapX / 2, y: -24, w: gapX, h: 24 });
        const rightW = VW - (gapX + gapW);
        if (rightW > 24) obstacles.push({ x: gapX + gapW + rightW / 2, y: -24, w: rightW, h: 24 });
        sparks.push({ x: gapX + gapW / 2, y: -24, r: 10 });
      }

      sparkTimer -= dt;
      if (sparkTimer <= 0) {
        sparkTimer = 1500;
        sparks.push({ x: 55 + Math.random() * (VW - 110), y: -60, r: 10 });
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.y += lvl.speed * stepScale;
        if (
          shieldMs <= 0 &&
          Math.abs(player.x - o.x) < o.w / 2 + 10 &&
          Math.abs(player.y - o.y) < o.h / 2 + 10
        ) {
          SoundFX.playFailSoft();
          state = 'lost';
          callbacks.onLevelFail({
            mode: 'flyer',
            score,
            goal: lvl.goal,
          });
          return;
        }
        if (o.y > VH + 40) obstacles.splice(i, 1);
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.y += lvl.speed * stepScale;
        if (Math.hypot(player.x - sp.x, player.y - sp.y) < 26) {
          sparks.splice(i, 1);
          score++;
          SoundFX.playTick(score);
          callbacks.setHUD({
            ringProgress: score / lvl.goal,
            ringLabel: `${score}/${lvl.goal}`,
          });
          if (score >= lvl.goal) {
            state = 'won';
            SoundFX.playWin();
            callbacks.setHUD({ counting: true, ringLabel: '✓' });
            callbacks.onLevelWin({
              worldIdx: 2,
              levelIdx,
              code: lvl.code,
              hasMoreInWorld: levelIdx < LEVELS.length - 1,
              nextWorldIdx: 3,
            });
            return;
          }
        } else if (sp.y > VH + 30) {
          sparks.splice(i, 1);
        }
      }
    }

    function render(ctx, now) {
      const bg = ctx.createLinearGradient(0, 0, 0, VH);
      bg.addColorStop(0, '#160c1f');
      bg.addColorStop(0.5, '#2b1530');
      bg.addColorStop(1, '#120a18');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, VW, VH);

      for (const b of bgBamboo) {
        ctx.fillStyle = `rgba(180, 110, 130, ${b.alpha})`;
        ctx.fillRect(b.x, 0, b.w, VH);
      }

      for (const o of obstacles) {
        const grad = ctx.createLinearGradient(o.x - o.w / 2, o.y - o.h / 2, o.x - o.w / 2, o.y + o.h / 2);
        grad.addColorStop(0, '#78323e');
        grad.addColorStop(0.5, '#4d1d29');
        grad.addColorStop(1, '#2b0f17');
        roundRect(ctx, o.x - o.w / 2, o.y - o.h / 2, o.w, o.h, 8);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 168, 150, 0.35)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      for (const sp of sparks) {
        const glow = ctx.createRadialGradient(sp.x, sp.y, 2, sp.x, sp.y, 20);
        glow.addColorStop(0, 'rgba(255, 244, 175, 0.95)');
        glow.addColorStop(0.5, 'rgba(255, 192, 85, 0.45)');
        glow.addColorStop(1, 'rgba(255, 170, 60, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(sp.x, sp.y, 20, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff9d6';
        ctx.beginPath(); ctx.arc(sp.x, sp.y, 5.5, 0, Math.PI * 2); ctx.fill();
      }

      for (const t of player.trail) {
        ctx.fillStyle = `rgba(255, 215, 130, ${t.alpha * 0.42})`;
        ctx.beginPath(); ctx.arc(t.x, t.y, 6, 0, Math.PI * 2); ctx.fill();
      }

      ctx.save();
      ctx.translate(player.x, player.y);
      if (shieldMs > 0) {
        ctx.strokeStyle = `rgba(255, 232, 150, ${0.55 + Math.sin(now * 0.02) * 0.3})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke();
      }
      const wing = Math.sin(now * 0.025) * 6;
      const pGlow = ctx.createRadialGradient(0, 0, 3, 0, 0, 32);
      pGlow.addColorStop(0, 'rgba(255, 240, 170, 0.95)');
      pGlow.addColorStop(0.5, 'rgba(255, 165, 100, 0.35)');
      pGlow.addColorStop(1, 'rgba(255, 140, 90, 0)');
      ctx.fillStyle = pGlow;
      ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = 'rgba(255, 232, 178, 0.85)';
      ctx.beginPath();
      ctx.ellipse(-10, -2, 10, 6 + wing * 0.35, -0.35, 0, Math.PI * 2);
      ctx.ellipse(10, -2, 10, 6 + wing * 0.35, 0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    return {
      id: 'flyer',
      levelCount: LEVELS.length,
      start,
      update,
      render,
      continueAfterAd,
      onPointerDown,
      onPointerMove,
      onPointerUp: () => {},
      getLevelIdx: () => levelIdx,
    };
  }

  // =========================================================================
  // WORLD 4: "QADIMIY QULF" — 10 Progressive Interlocking Astrolabe Locks
  // =========================================================================
  function createVaultMode(callbacks) {
    const LEVELS = [
      { code: '4-1', rings: [{ r: 58, step: 3, linked: [] }, { r: 100, step: 6, linked: [0] }, { r: 142, step: 2, linked: [1] }] },
      { code: '4-2', rings: [{ r: 58, step: 5, linked: [] }, { r: 100, step: 2, linked: [0] }, { r: 142, step: 7, linked: [0] }] },
      { code: '4-3', rings: [{ r: 58, step: 1, linked: [] }, { r: 100, step: 4, linked: [0] }, { r: 142, step: 5, linked: [0, 1] }] },
      { code: '4-4', rings: [{ r: 48, step: 4, linked: [] }, { r: 84, step: 2, linked: [0] }, { r: 120, step: 6, linked: [1] }, { r: 156, step: 3, linked: [2] }] },
      { code: '4-5', rings: [{ r: 48, step: 6, linked: [] }, { r: 84, step: 5, linked: [0] }, { r: 120, step: 2, linked: [0, 1] }, { r: 156, step: 7, linked: [2] }] },
      { code: '4-6', rings: [{ r: 48, step: 2, linked: [] }, { r: 84, step: 7, linked: [0] }, { r: 120, step: 3, linked: [1] }, { r: 156, step: 5, linked: [0, 2] }] },
      { code: '4-7', rings: [{ r: 48, step: 3, linked: [] }, { r: 84, step: 1, linked: [0] }, { r: 120, step: 5, linked: [0, 1] }, { r: 156, step: 6, linked: [1, 2] }] },
      { code: '4-8', rings: [{ r: 44, step: 5, linked: [] }, { r: 74, step: 3, linked: [0] }, { r: 104, step: 7, linked: [1] }, { r: 134, step: 2, linked: [2] }, { r: 164, step: 4, linked: [3] }] },
      { code: '4-9', rings: [{ r: 44, step: 2, linked: [] }, { r: 74, step: 6, linked: [0] }, { r: 104, step: 4, linked: [0, 1] }, { r: 134, step: 7, linked: [2] }, { r: 164, step: 3, linked: [1, 3] }] },
      { code: '4-10', rings: [{ r: 44, step: 7, linked: [] }, { r: 74, step: 4, linked: [0] }, { r: 104, step: 1, linked: [0, 1] }, { r: 134, step: 5, linked: [1, 2] }, { r: 164, step: 6, linked: [2, 3] }] },
    ];

    const CX = VW / 2;
    const CY = 360;
    let levelIdx = 0;
    let rings = [];
    let state = 'playing';
    let winTimer = 0;

    function start(idx = 0) {
      levelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
      const lvl = LEVELS[levelIdx];
      rings = lvl.rings.map((r) => ({ ...r, visualAngle: (r.step * Math.PI) / 4 }));
      state = 'playing';
      winTimer = 0;

      updateProgress();
      callbacks.setHUD({
        chapter: I18N.t('chVault'),
        ringLabel: lvl.code,
        counting: false,
        trayLabel: I18N.t('trayVault'),
        actions: { rotate: false, launch: false, undo: false, restart: true },
        undoDisabled: true,
      });
      callbacks.setTrayItems([]);
    }

    function updateProgress() {
      const aligned = rings.filter((r) => r.step % 8 === 0).length;
      callbacks.setHUD({ ringProgress: aligned / rings.length });
      if (aligned === rings.length && state === 'playing') {
        state = 'winning';
        winTimer = 0;
        SoundFX.playBell();
      }
    }

    function onPointerDown(vx, vy) {
      if (state !== 'playing') return;
      const dist = Math.hypot(vx - CX, vy - CY);
      let tappedIdx = -1;
      let bestDiff = 999;
      for (let i = 0; i < rings.length; i++) {
        const d = Math.abs(dist - rings[i].r);
        if (d < 18 && d < bestDiff) {
          bestDiff = d;
          tappedIdx = i;
        }
      }
      if (tappedIdx === -1) return;

      rings[tappedIdx].step = (rings[tappedIdx].step + 1) % 8;
      rings[tappedIdx].linked.forEach((li) => {
        rings[li].step = (rings[li].step + 1) % 8;
      });
      SoundFX.playMaterialImpact('metal', 0.7);
      updateProgress();
    }

    function update(dt) {
      for (const r of rings) {
        const target = (r.step * Math.PI) / 4;
        let diff = target - r.visualAngle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        r.visualAngle += diff * 0.22;
      }
      if (state === 'winning') {
        winTimer += dt;
        if (winTimer > 700) {
          state = 'won';
          SoundFX.playWin();
          callbacks.setHUD({ counting: true, ringLabel: '✓' });
          callbacks.onLevelWin({
            worldIdx: 3,
            levelIdx,
            code: LEVELS[levelIdx].code,
            hasMoreInWorld: levelIdx < LEVELS.length - 1,
            nextWorldIdx: 0,
          });
        }
      }
    }

    function render(ctx, now) {
      const bg = ctx.createRadialGradient(CX, CY, 15, CX, CY, 440);
      bg.addColorStop(0, '#17254d');
      bg.addColorStop(0.55, '#0b122b');
      bg.addColorStop(1, '#050814');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, VW, VH);

      const allAligned = rings.every((r) => r.step % 8 === 0);
      ctx.strokeStyle = allAligned ? '#fff2b3' : 'rgba(248, 212, 139, 0.45)';
      ctx.lineWidth = allAligned ? 4 : 2;
      ctx.beginPath(); ctx.moveTo(CX, CY - 196); ctx.lineTo(CX, CY - 16); ctx.stroke();

      ctx.save();
      ctx.translate(CX, CY - 192);
      ctx.fillStyle = allAligned ? '#fff4c2' : '#e6b85c';
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(8, 0); ctx.lineTo(0, 10); ctx.lineTo(-8, 0); ctx.closePath(); ctx.fill();
      ctx.restore();

      const ringWidth = rings.length >= 5 ? 20 : 24;
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        const aligned = r.step % 8 === 0;
        ctx.save();
        ctx.translate(CX, CY);
        ctx.rotate(r.visualAngle);

        ctx.beginPath(); ctx.arc(0, 0, r.r, 0, Math.PI * 2);
        ctx.strokeStyle = aligned ? 'rgba(248, 212, 139, 0.34)' : 'rgba(65, 102, 185, 0.28)';
        ctx.lineWidth = ringWidth;
        ctx.stroke();

        ctx.strokeStyle = aligned ? '#ffe399' : '#c99a49';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(0, 0, r.r + ringWidth / 2, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, r.r - ringWidth / 2, 0, Math.PI * 2); ctx.stroke();

        const gx = 0, gy = -r.r;
        const gHalo = ctx.createRadialGradient(gx, gy, 2, gx, gy, 16);
        gHalo.addColorStop(0, aligned ? 'rgba(255, 245, 185, 0.95)' : 'rgba(245, 195, 95, 0.65)');
        gHalo.addColorStop(1, 'rgba(245, 195, 95, 0)');
        ctx.fillStyle = gHalo;
        ctx.beginPath(); ctx.arc(gx, gy, 16, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = aligned ? '#ffffff' : '#f8d48b';
        ctx.beginPath(); ctx.arc(gx, gy, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      const cGlow = ctx.createRadialGradient(CX, CY, 4, CX, CY, 28);
      cGlow.addColorStop(0, allAligned ? 'rgba(255, 244, 180, 0.95)' : 'rgba(110, 175, 255, 0.55)');
      cGlow.addColorStop(1, 'rgba(80, 130, 255, 0)');
      ctx.fillStyle = cGlow;
      ctx.beginPath(); ctx.arc(CX, CY, 28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = allAligned ? '#fff4c2' : '#d9a952';
      ctx.beginPath(); ctx.arc(CX, CY, 13, 0, Math.PI * 2); ctx.fill();
    }

    return {
      id: 'vault',
      levelCount: LEVELS.length,
      start,
      update,
      render,
      continueAfterAd: () => {},
      onPointerDown,
      onPointerMove: () => {},
      onPointerUp: () => {},
      getLevelIdx: () => levelIdx,
    };
  }

  return {
    createLightMode,
    createFlyerMode,
    createVaultMode,
  };
})();
