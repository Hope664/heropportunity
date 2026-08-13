const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DIR = 'C:/Users/HP/Downloads/HerOpportunity_SVG_UI_With_Pictures';
const OUT = path.join(__dirname, 'public', 'assets');
fs.mkdirSync(OUT, { recursive: true });

const seen = new Map();
let n = 0;
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.svg'))) {
  const svg = fs.readFileSync(path.join(DIR, f), 'utf8');
  const re = /data:image\/(jpeg|jpg|png);base64,([A-Za-z0-9+/=]+)/g;
  let m;
  while ((m = re.exec(svg))) {
    const buf = Buffer.from(m[2], 'base64');
    const hash = crypto.createHash('md5').update(buf).digest('hex');
    if (seen.has(hash)) continue;
    n++;
    const ext = m[1] === 'png' ? 'png' : 'jpg';
    const name = `photo${n}.${ext}`;
    seen.set(hash, name);
    fs.writeFileSync(path.join(OUT, name), buf);
    console.log(`${name}  ${(buf.length / 1024).toFixed(0)}KB  (first seen in ${f})`);
  }
}
console.log('done, unique images:', n);
