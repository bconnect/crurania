const fs = require('fs');
const sharp = require('sharp');
const dl = '/root/.openclaw/workspace/downloads/';
const out = '/root/.openclaw/workspace/crurania/public/images/photography/';

// 保留的15张：序号 → [原图尾号, 新文件名keyword]
const keep = [
  ['349', '01-roof-corner'],
  ['351', '02-eave-corn'],
  ['368', '03-shaiqiu-sign'],
  ['382', '04-stepped-racks'],
  ['381', '05-rooftop-pans'],
  ['391', '06-feng-lantern'],
  ['443', '07-chili-woman'],
  ['355', '08-forest-platform'],
  ['394', '09-chili-terraces'],
  ['430', '10-maple-terrace'],
  ['385', '11-skyline'],
  ['433', '12-tree-frame'],
  ['435', '13-gable-wall'],
  ['446', '14-doorway'],
  ['386', '15-village-wide'],
];

(async () => {
  for (const [num, kw] of keep) {
    const f = fs.readdirSync(dl).find(x => x.startsWith('1a2346') && x.endsWith('_1000128' + num + '.jpg'));
    if (!f) { console.log('MISSING', num); continue; }
    const dst = out + 'wuyuan-shaiqiu-' + kw + '.webp';
    try {
      await sharp(dl + f, { failOn: 'none' }).webp({ quality: 84 }).toFile(dst);
      const m = await sharp(dst).metadata();
      console.log('OK', kw, m.width + 'x' + m.height, Math.round(fs.statSync(dst).size / 1024) + 'KB');
    } catch (e) { console.log('ERR', num, e.message.slice(0, 80)); }
  }
})();
