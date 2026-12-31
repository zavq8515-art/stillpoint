// Copies only clean production game files into www/ before Capacitor sync
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const WWW = path.join(ROOT, 'www');

const FILES = [
  'index.html',
  'style.css',
  'i18n.js',
  'ads_iap_bridge.js',
  'audio.js',
  'items.js',
  'modes.js',
  'game.js',
  'manifest.json',
  'privacy-policy.html',
];

fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(path.join(WWW, 'assets'), { recursive: true });

for (const file of FILES) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(WWW, file));
  }
}

const iconSrc = path.join(ROOT, 'assets', 'icon.jpg');
if (fs.existsSync(iconSrc)) {
  fs.copyFileSync(iconSrc, path.join(WWW, 'assets', 'icon.jpg'));
}

console.log('Prepared clean production bundle in www/ (' + FILES.length + ' files + assets/icon.jpg)');
