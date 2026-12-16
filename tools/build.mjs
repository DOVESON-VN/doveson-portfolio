#!/usr/bin/env node
/* DOVESON portfolio: tạo trang tĩnh cho từng project, sitemap.xml và robots.txt.
   Chạy:  node tools/build.mjs      (cần Node.js 18 trở lên, không cần cài thêm gì)

   - Mỗi project công khai (không hidden) có trang riêng  p/<id>/index.html
     với tiêu đề, mô tả và ảnh chia sẻ riêng (Google, Facebook, Zalo đọc được).
   - Ảnh chia sẻ riêng: nếu có file assets/og/<id>.jpg thì dùng, không có thì dùng assets/og.jpg.
   - Không sửa dữ liệu trong data/, không xóa gì ngoài thư mục p/ do chính công cụ này tạo. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

/* nạp dữ liệu từ data/*.js */
const sandbox = {};
sandbox.window = sandbox;
for (const f of ['profile', 'photo', 'video', 'projects', 'clients', 'design']) {
  vm.runInNewContext(read(`data/${f}.js`), sandbox, { filename: `data/${f}.js` });
}
const D = sandbox.DOVESON;
const projects = (D.projects || []).filter((p) => p && !p.hidden && p.id);

const index = read('index.html');
const baseUrl = (index.match(/property="og:url" content="([^"]+)"/) || [])[1];
if (!baseUrl) throw new Error('Không tìm thấy og:url trong index.html');
const site = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setMeta = (html, re, value) => {
  if (!re.test(html)) throw new Error('Không tìm thấy thẻ cần thay: ' + re);
  return html.replace(re, value);
};

/* dọn thư mục p/ cũ (chỉ thư mục này) */
fs.rmSync(path.join(ROOT, 'p'), { recursive: true, force: true });

const urls = [site];
for (const p of projects) {
  const id = String(p.id);
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(id)) { console.warn(`Bỏ qua project "${id}": id chỉ được gồm chữ không dấu, số và dấu gạch ngang`); continue; }
  const title = `${p.title || id} | DOVESON`;
  const desc = p.description || `${p.title || id}${p.category ? ' · ' + p.category : ''}. Photography & videography by DOVESON.`;
  const pageUrl = `${site}p/${id}/`;
  const ogFile = `assets/og/${id}.jpg`;
  const img = site + (fs.existsSync(path.join(ROOT, ogFile)) ? ogFile : 'assets/og.jpg');

  let h = index;
  h = setMeta(h, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  h = setMeta(h, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`);
  h = setMeta(h, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${pageUrl}">`);
  h = setMeta(h, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`);
  h = setMeta(h, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`);
  h = setMeta(h, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${pageUrl}">`);
  h = setMeta(h, /<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${img}">`);
  /* đường dẫn tương đối của trang gốc vẫn chạy được nhờ <base> */
  h = setMeta(h, /<meta charset="utf-8">/, '<meta charset="utf-8">\n<base href="../../">');
  h = setMeta(h, /<script src="js\/app\.js(\?[^"]*)?"><\/script>/, (m) => `<script>window.DOVESON_OPEN_PROJECT=${JSON.stringify(id)};</script>\n${m}`);

  const dir = path.join(ROOT, 'p', id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), h);
  urls.push(pageUrl);
  console.log('trang project:', `p/${id}/`);
}

for (const pg of ['photo', 'video', 'design', 'about', 'contact']) urls.push(site + pg + '/');

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') + `\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
console.log(`xong: ${urls.length - 1} trang project, sitemap.xml, robots.txt`);
