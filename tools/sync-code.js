/* 從 RIIIIZE 更新程式（不動內容）：node tools/sync-code.js ../RiiiiZE ../SORT
 *   複製 SORT 短篇範本列的程式檔（js/data.js、js/story/、js/sort-data.js、sort.config.json、圖片內容不動）
 *   存檔的 key 從 riiiize 換成 lkami：兩個遊戲都在 1ndng.github.io 底下，同一個網站的存檔會互相蓋掉 */
const fs = require('fs'), path = require('path');
const SRC = path.resolve(process.argv[2] || '../RiiiiZE'), SORT = path.resolve(process.argv[3] || '../SORT');
const SH = require(path.join(SORT, 'js/shortgame.js'));
const OUT = path.resolve(__dirname, '..');
const KEEP = { 'images/wallpaper.jpg': 1, 'images/ui/title.jpg': 1 };
function rename(t) { return t.replace(/(['"])riiiize/g, '$1lkami'); }
let n = 0;
SH.COPY.forEach(function (p) {
  if (KEEP[p]) return;
  const from = path.join(SRC, p), to = path.join(OUT, p);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  if (SH.BINARY.test(p)) { fs.copyFileSync(from, to); n++; return; }
  let t = fs.readFileSync(from, 'utf8');
  if (p === 'index.html') { const cur = fs.existsSync(to) ? (fs.readFileSync(to, 'utf8').match(/<title>[^<]*<\/title>/) || [])[0] : null; if (cur) t = t.replace(/<title>[^<]*<\/title>/, cur); }
  if (/\.js$/.test(p)) t = rename(t);
  fs.writeFileSync(to, t); n++;
});
console.log('更新了 ' + n + ' 個檔案');
