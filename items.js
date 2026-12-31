// Stillpoint — 2.5D Studio Miniature Items (Shared Across All 4 Worlds)

const MINIATURE_ITEMS = {
  book: {
    id: 'book',
    name: 'Eski Kitob',
    material: 'leather',
    weightUnit: 3,
    w: 84,
    h: 26,
    shape: 'rect',
    density: 0.0024,
    friction: 0.85,
    restitution: 0.05,
    draw(ctx, w, h) {
      const hw = w / 2, hh = h / 2;
      ctx.save();
      const grad = ctx.createLinearGradient(-hw, -hh, hw, hh);
      grad.addColorStop(0, '#8b4332');
      grad.addColorStop(0.5, '#6a2e22');
      grad.addColorStop(1, '#481d15');
      roundRect(ctx, -hw, -hh, w, h, 5);
      ctx.fillStyle = grad;
      ctx.fill();

      roundRect(ctx, -hw + 12, -hh + 4, w - 16, h - 8, 2);
      const pageGrad = ctx.createLinearGradient(0, -hh + 4, 0, hh - 4);
      pageGrad.addColorStop(0, '#f7ebd4');
      pageGrad.addColorStop(0.5, '#e8d7b8');
      pageGrad.addColorStop(1, '#cbb592');
      ctx.fillStyle = pageGrad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(130, 102, 68, 0.35)';
      ctx.lineWidth = 0.8;
      for (let y = -hh + 7; y <= hh - 7; y += 3.5) {
        ctx.beginPath();
        ctx.moveTo(-hw + 14, y);
        ctx.lineTo(hw - 6, y);
        ctx.stroke();
      }

      ctx.fillStyle = '#e7bd6f';
      ctx.fillRect(-hw + 3, -hh + 2, 2.5, h - 4);
      ctx.fillRect(-hw + 8, -hh + 2, 1.5, h - 4);

      ctx.strokeStyle = 'rgba(255, 232, 198, 0.42)';
      ctx.lineWidth = 1.2;
      roundRect(ctx, -hw + 0.6, -hh + 0.6, w - 1.2, h - 1.2, 5);
      ctx.stroke();
      ctx.restore();
    },
  },

  teapot: {
    id: 'teapot',
    name: 'Chinni Choynak',
    material: 'ceramic',
    weightUnit: 4,
    w: 58,
    h: 48,
    shape: 'chamferRect',
    density: 0.0028,
    friction: 0.55,
    restitution: 0.08,
    draw(ctx, w, h) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-16, 4);
      ctx.quadraticCurveTo(-29, 0, -28, -12);
      ctx.lineTo(-22, -13);
      ctx.quadraticCurveTo(-22, -3, -14, -3);
      ctx.closePath();
      ctx.fillStyle = '#edf3f8';
      ctx.fill();
      ctx.strokeStyle = '#9bb2c9';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(17, 1, 10, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = '#dce6f0';
      ctx.stroke();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = '#5c81ad';
      ctx.stroke();

      roundRect(ctx, -13, 17, 26, 6, 3);
      ctx.fillStyle = '#cad8e6';
      ctx.fill();

      const grad = ctx.createRadialGradient(-7, -5, 3, 0, 2, 25);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.55, '#eaf1f8');
      grad.addColorStop(0.88, '#c2d3e5');
      grad.addColorStop(1, '#98b0c9');
      ctx.beginPath();
      ctx.ellipse(0, 3, 22, 18, 0, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = '#3b6ca8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 3, 10, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.fillStyle = '#3b6ca8';
      [-8, 0, 8].forEach((dx) => {
        ctx.beginPath();
        ctx.arc(dx, 2, 2.3, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.beginPath();
      ctx.ellipse(0, -14, 13, 4.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#f5f9fc';
      ctx.fill();
      ctx.strokeStyle = '#4776ad';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -20, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#e7bd6f';
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(-8, -4, 5, 3, -0.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.78)';
      ctx.fill();
      ctx.restore();
    },
  },

  lantern: {
    id: 'lantern',
    name: 'Shisha Fonar',
    material: 'glass',
    weightUnit: 2,
    w: 44,
    h: 56,
    shape: 'rect',
    density: 0.0017,
    friction: 0.28,
    restitution: 0.1,
    emitsGlow: true,
    draw(ctx, w, h, time) {
      ctx.save();
      const hw = w / 2, hh = h / 2;
      const pulse = 0.88 + Math.sin(time * 0.004) * 0.12;

      const halo = ctx.createRadialGradient(0, 2, 4, 0, 2, 54 * pulse);
      halo.addColorStop(0, 'rgba(255, 198, 92, 0.42)');
      halo.addColorStop(0.55, 'rgba(255, 165, 58, 0.12)');
      halo.addColorStop(1, 'rgba(255, 150, 40, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 2, 54 * pulse, 0, Math.PI * 2);
      ctx.fill();

      const glassGrad = ctx.createRadialGradient(-4, 0, 2, 0, 2, 24);
      glassGrad.addColorStop(0, '#fff5cc');
      glassGrad.addColorStop(0.45, '#f7b955');
      glassGrad.addColorStop(0.85, '#c97422');
      glassGrad.addColorStop(1, '#7c3f10');
      roundRect(ctx, -hw + 5, -hh + 10, w - 10, h - 18, 8);
      ctx.fillStyle = glassGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 3, 4.5 * pulse, 8 * pulse, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#fffbe6';
      ctx.fill();

      const brass = ctx.createLinearGradient(-hw, 0, hw, 0);
      brass.addColorStop(0, '#7a5724');
      brass.addColorStop(0.45, '#ebd08a');
      brass.addColorStop(1, '#634317');

      roundRect(ctx, -hw + 2, -hh + 5, w - 4, 8, 3);
      ctx.fillStyle = brass;
      ctx.fill();

      roundRect(ctx, -hw + 2, hh - 9, w - 4, 8, 3);
      ctx.fillStyle = brass;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, -hh + 4, 5, Math.PI, 0);
      ctx.strokeStyle = '#e5c678';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-hw + 10, -hh + 16);
      ctx.lineTo(-hw + 10, hh - 15);
      ctx.stroke();
      ctx.restore();
    },
  },

  cat: {
    id: 'cat',
    name: 'Mushukcha',
    material: 'cat',
    weightUnit: 3,
    w: 62,
    h: 40,
    shape: 'chamferRect',
    density: 0.0021,
    friction: 0.78,
    restitution: 0.04,
    breathes: true,
    draw(ctx, w, h, time) {
      ctx.save();
      const breathe = 1 + Math.sin(time * 0.0032) * 0.035;
      ctx.scale(1, breathe);

      const bodyGrad = ctx.createRadialGradient(-8, -8, 4, 0, 2, 34);
      bodyGrad.addColorStop(0, '#f9be78');
      bodyGrad.addColorStop(0.55, '#e28f44');
      bodyGrad.addColorStop(1, '#a95b22');

      ctx.beginPath();
      ctx.ellipse(0, 4, 29, 16, 0, 0, Math.PI * 2);
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(148, 72, 20, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      [-6, 1, 8].forEach((dx) => {
        ctx.beginPath();
        ctx.moveTo(dx, -9);
        ctx.quadraticCurveTo(dx + 2, -2, dx - 1, 4);
        ctx.stroke();
      });

      ctx.beginPath();
      ctx.arc(-14, 0, 12.5, 0, Math.PI * 2);
      ctx.fillStyle = '#f2a95c';
      ctx.fill();

      ctx.fillStyle = '#e59244';
      ctx.beginPath();
      ctx.moveTo(-23, -8);
      ctx.lineTo(-21, -18);
      ctx.lineTo(-14, -11);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-13, -11);
      ctx.lineTo(-7, -18);
      ctx.lineTo(-5, -8);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#4a2510';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-18, 0, 2.5, 0.15, Math.PI - 0.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-10, 0, 2.5, 0.15, Math.PI - 0.15);
      ctx.stroke();

      ctx.fillStyle = '#f28b82';
      ctx.beginPath();
      ctx.arc(-14, 3.2, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#d98136';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(12, 10, 11, -0.3, Math.PI * 0.65);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(-4, -8, 12, 3.5, -0.1, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 240, 214, 0.38)';
      ctx.fill();
      ctx.restore();
    },
  },

  teacup: {
    id: 'teacup',
    name: "Yog'och Piyola",
    material: 'wood',
    weightUnit: 1,
    w: 44,
    h: 30,
    shape: 'rect',
    density: 0.0014,
    friction: 0.72,
    restitution: 0.06,
    draw(ctx, w, h) {
      ctx.save();
      const hw = w / 2, hh = h / 2;

      ctx.beginPath();
      ctx.arc(hw - 4, -1, 7, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#9c683e';
      ctx.stroke();

      const grad = ctx.createLinearGradient(-hw, 0, hw - 4, 0);
      grad.addColorStop(0, '#c9935f');
      grad.addColorStop(0.45, '#a86e3e');
      grad.addColorStop(1, '#6b4120');

      ctx.beginPath();
      ctx.moveTo(-hw + 3, -hh + 3);
      ctx.lineTo(hw - 5, -hh + 3);
      ctx.quadraticCurveTo(hw - 6, hh, 0, hh);
      ctx.quadraticCurveTo(-hw + 4, hh, -hw + 3, -hh + 3);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(-1, -hh + 3, hw - 4, 4, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#e0b384';
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-1, -hh + 3.5, hw - 7, 2.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#5a361a';
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 236, 204, 0.4)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-hw + 8, -hh + 9);
      ctx.lineTo(-hw + 10, hh - 6);
      ctx.stroke();
      ctx.restore();
    },
  },

  watch: {
    id: 'watch',
    name: 'Mis Soat',
    material: 'metal',
    weightUnit: 5,
    w: 38,
    h: 38,
    shape: 'circle',
    density: 0.0042,
    friction: 0.48,
    restitution: 0.12,
    draw(ctx, w, h, time) {
      ctx.save();
      const r = w / 2 - 2;

      ctx.fillStyle = '#d4a650';
      roundRect(ctx, -3, -r - 5, 6, 6, 2);
      ctx.fill();

      const brass = ctx.createRadialGradient(-5, -5, 2, 0, 0, r + 2);
      brass.addColorStop(0, '#fae09e');
      brass.addColorStop(0.65, '#cfa049');
      brass.addColorStop(1, '#78541a');
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = brass;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, r - 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fcf6e8';
      ctx.fill();

      ctx.strokeStyle = '#5c4422';
      ctx.lineWidth = 1;
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (r - 6.5), Math.sin(a) * (r - 6.5));
        ctx.lineTo(Math.cos(a) * (r - 4.2), Math.sin(a) * (r - 4.2));
        ctx.stroke();
      }

      const secAngle = (time * 0.001) % (Math.PI * 2);
      ctx.strokeStyle = '#2c241b';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(-0.8) * 6, Math.sin(-0.8) * 6);
      ctx.stroke();

      ctx.strokeStyle = '#a83c2a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(secAngle) * 9, Math.sin(secAngle) * 9);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(-4, -4, 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fill();
      ctx.restore();
    },
  },

  pear: {
    id: 'pear',
    name: 'Yashil Nok',
    material: 'wood',
    weightUnit: 2,
    w: 36,
    h: 44,
    shape: 'chamferRect',
    density: 0.0018,
    friction: 0.62,
    restitution: 0.08,
    draw(ctx, w, h) {
      ctx.save();
      const grad = ctx.createRadialGradient(-5, -2, 3, 2, 4, 22);
      grad.addColorStop(0, '#d8e882');
      grad.addColorStop(0.55, '#9ab84b');
      grad.addColorStop(1, '#587224');

      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.bezierCurveTo(10, -16, 12, -4, 15, 5);
      ctx.bezierCurveTo(18, 15, 10, 21, 0, 21);
      ctx.bezierCurveTo(-10, 21, -18, 15, -15, 5);
      ctx.bezierCurveTo(-12, -4, -10, -16, 0, -18);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = '#5c3c1e';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -17);
      ctx.quadraticCurveTo(2, -22, 5, -23);
      ctx.stroke();

      ctx.fillStyle = '#739c36';
      ctx.beginPath();
      ctx.ellipse(7, -18, 5, 2.5, -0.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(-6, 4, 3.5, 6, -0.25, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 230, 0.42)';
      ctx.fill();
      ctx.restore();
    },
  },

  // World 2 antique mystery stone
  jade: {
    id: 'jade',
    name: 'Zumrad Tosh',
    material: 'stone',
    weightUnit: 6,
    w: 48,
    h: 42,
    shape: 'chamferRect',
    density: 0.005,
    friction: 0.7,
    restitution: 0.05,
    draw(ctx, w, h) {
      ctx.save();
      const grad = ctx.createRadialGradient(-8, -8, 4, 0, 2, 28);
      grad.addColorStop(0, '#8fe0b8');
      grad.addColorStop(0.55, '#3b9c74');
      grad.addColorStop(1, '#1c543e');
      ctx.beginPath();
      ctx.moveTo(-18, -14);
      ctx.lineTo(6, -19);
      ctx.lineTo(22, -4);
      ctx.lineTo(18, 17);
      ctx.lineTo(-14, 19);
      ctx.lineTo(-22, 4);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(215, 255, 235, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    },
  },

  // World 4 Lunar miniatures
  cottage: {
    id: 'cottage',
    name: 'Kichik Uycha',
    material: 'wood',
    weightUnit: 3,
    w: 42,
    h: 42,
    shape: 'rect',
    density: 0.002,
    friction: 0.7,
    restitution: 0.05,
    draw(ctx) {
      ctx.save();
      // Cream plaster house body
      roundRect(ctx, -14, -2, 28, 22, 3);
      ctx.fillStyle = '#f5e6cc';
      ctx.fill();
      // Terracotta roof
      ctx.beginPath();
      ctx.moveTo(-19, 0);
      ctx.lineTo(0, -19);
      ctx.lineTo(19, 0);
      ctx.closePath();
      ctx.fillStyle = '#c95e42';
      ctx.fill();
      // Glowing warm window
      roundRect(ctx, -5, 4, 10, 10, 2);
      ctx.fillStyle = '#ffd978';
      ctx.shadowColor = 'rgba(255, 210, 90, 0.85)';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.restore();
    },
  },

  pine: {
    id: 'pine',
    name: 'Archa',
    material: 'wood',
    weightUnit: 2,
    w: 34,
    h: 46,
    shape: 'rect',
    density: 0.0015,
    friction: 0.7,
    restitution: 0.05,
    draw(ctx) {
      ctx.save();
      // Trunk
      ctx.fillStyle = '#6e4526';
      ctx.fillRect(-3.5, 11, 7, 11);
      // 3 layered emerald-pine tiers
      const tiers = [
        { y: 13, w: 17, h: 14, c: '#2e6b54' },
        { y: 3, w: 14, h: 14, c: '#3f8c6c' },
        { y: -7, w: 10, h: 13, c: '#5cb089' },
      ];
      tiers.forEach((t) => {
        ctx.beginPath();
        ctx.moveTo(-t.w, t.y);
        ctx.lineTo(0, t.y - t.h);
        ctx.lineTo(t.w, t.y);
        ctx.closePath();
        ctx.fillStyle = t.c;
        ctx.fill();
      });
      ctx.restore();
    },
  },
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createItemThumbnail(itemKey, badgeText = null) {
  const def = MINIATURE_ITEMS[itemKey];
  const c = document.createElement('canvas');
  const size = 72;
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.translate(size / 2, size / 2);
  const scale = Math.min(48 / def.w, 48 / def.h);
  ctx.scale(scale, scale);
  def.draw(ctx, def.w, def.h, 0);
  if (badgeText) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(18,22,34,0.82)';
    roundRect(ctx, 42, 46, 26, 20, 6);
    ctx.fill();
    ctx.fillStyle = '#f8d48b';
    ctx.font = 'bold 13px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, 55, 56);
  }
  return c;
}
