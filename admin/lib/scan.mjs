import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { ROOT, STATE, ensure, sha256, writeJson } from './util.mjs';

const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff']);
/* ngưỡng (trên 64 bit): cùng ảnh khác định dạng ~10, ảnh khác nhau thường >= 28 */
const NEAR = 10, ON_SITE = 14;
export const progress = { phase: 'idle', done: 0, total: 0 };

/* chỉ ĐỌC thư mục nguồn. Không bao giờ ghi, xóa hay đổi tên ảnh gốc. */
export function listImages(dir) {
  const files = [];
  let unsupported = 0;
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.name.startsWith('.') || e.name.startsWith('._')) continue;
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (EXT.has(path.extname(e.name).toLowerCase())) files.push(full);
      else if (/\.(heic|heif|raw|cr2|cr3|nef|arw|dng|psd)$/i.test(e.name)) unsupported++;
    }
  })(dir);
  return { files: files.sort(), unsupported };
}

/* dHash 64-bit: so sánh độ giống nhau về hình ảnh */
async function dhash(input) {
  const buf = await sharp(input, { failOn: 'none' }).rotate().flatten({ background: '#000' }).resize(9, 8, { fit: 'fill' }).greyscale().normalise().raw().toBuffer();
  let hi = 0, lo = 0;
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const bit = buf[y * 9 + x] > buf[y * 9 + x + 1] ? 1 : 0;
    const idx = y * 8 + x;
    if (idx < 32) hi = ((hi << 1) | bit) >>> 0; else lo = ((lo << 1) | bit) >>> 0;
  }
  return [hi, lo];
}
const pop = (n) => { n -= (n >>> 1) & 0x55555555; n = (n & 0x33333333) + ((n >>> 2) & 0x33333333); return (((n + (n >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
export const hamming = (a, b) => pop((a[0] ^ b[0]) >>> 0) + pop((a[1] ^ b[1]) >>> 0);

async function sharpness(input, depth) {
  const st = await sharp(input, { failOn: 'none' }).rotate().flatten({ background: '#000' }).resize(512, 512, { fit: 'inside' }).greyscale()
    .convolve({ width: 3, height: 3, kernel: [0, 1, 0, 1, -4, 1, 0, 1, 0] }).stats();
  /* ảnh 16-bit có giá trị lớn gấp 257 lần ảnh 8-bit */
  return Math.round((st.channels[0].stdev / (depth === 'ushort' ? 257 : 1)) * 10) / 10;
}

export async function analyze(file) {
  const st = fs.statSync(file);
  const meta = await sharp(file, { failOn: 'none' }).metadata();
  const swap = meta.orientation && meta.orientation >= 5;
  return {
    path: file, name: path.basename(file), bytes: st.size, mtime: st.mtimeMs,
    w: swap ? meta.height : meta.width, h: swap ? meta.width : meta.height,
    hash: await dhash(file), sharp: await sharpness(file, meta.depth),
  };
}

async function pool(items, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) { const k = i++; await fn(items[k], k); }
  }));
}

/* ảnh đã có trên website (so sánh để tránh đưa lên trùng) */
export async function siteHashes() {
  const dir = path.join(ROOT, 'assets', 'photo');
  const out = [];
  if (!fs.existsSync(dir)) return out;
  const all = [];
  (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.webp$|\.jpe?g$/i.test(e.name) && !/-t\.webp$/.test(e.name)) all.push(f); } })(dir);
  await pool(all, 4, async (f) => { try { out.push({ file: path.relative(ROOT, f), hash: await dhash(f) }); } catch { /* bỏ qua file lỗi */ } });
  return out;
}

export async function scanFolder(folder) {
  const st = fs.existsSync(folder) && fs.statSync(folder);
  if (!st || !st.isDirectory()) throw new Error('Không tìm thấy thư mục: ' + folder);
  progress.phase = 'listing'; progress.done = 0; progress.total = 0;
  const { files, unsupported } = listImages(folder);
  progress.phase = 'analyzing'; progress.total = files.length;
  const items = [];
  const failed = [];
  await pool(files, 4, async (f) => {
    try {
      const a = await analyze(f);
      a.sha = await sha256(f);
      items.push(a);
    } catch (e) { failed.push({ path: f, error: String(e.message || e) }); }
    progress.done++;
  });
  /* khi trùng, giữ bản độ phân giải cao hơn (rồi theo tên) và đánh dấu các bản còn lại */
  items.sort((a, b) => b.w * b.h - a.w * a.h || a.path.localeCompare(b.path));

  progress.phase = 'comparing';
  const site = await siteHashes();
  const firstBySha = new Map();
  items.forEach((it) => {
    it.id = it.sha.slice(0, 12);
    it.flags = [];
    if (firstBySha.has(it.sha)) { it.flags.push({ type: 'exact', of: firstBySha.get(it.sha) }); } else firstBySha.set(it.sha, it.id);
  });
  const uniq = items.filter((i) => !i.flags.length);
  for (let i = 0; i < uniq.length; i++) for (let j = 0; j < i; j++) {
    if (hamming(uniq[i].hash, uniq[j].hash) <= NEAR) { uniq[i].flags.push({ type: 'near', of: uniq[j].id }); break; }
  }
  items.forEach((it) => {
    for (const s of site) if (hamming(it.hash, s.hash) <= ON_SITE) { it.flags.push({ type: 'on-site', of: s.file }); break; }
  });
  // id trùng sha (bản sao chính xác) cần id riêng để chọn được từng file
  const seen = new Set();
  items.forEach((it) => { let id = it.id, n = 1; while (seen.has(id)) id = it.id + '-' + (++n); it.id = id; seen.add(id); });

  /* đề xuất nhóm project: theo thư mục con, hoặc theo ngày chụp nếu cùng một thư mục */
  const groups = new Map();
  const rel = (f) => path.relative(folder, path.dirname(f)) || '.';
  const rootItems = [];
  items.sort((a, b) => a.path.localeCompare(b.path));
  items.forEach((it) => { const r = rel(it.path); if (r === '.') rootItems.push(it); else { if (!groups.has(r)) groups.set(r, []); groups.get(r).push(it); } });
  rootItems.sort((a, b) => a.mtime - b.mtime);
  let cluster = [], last = 0, idx = 0;
  const flush = () => { if (cluster.length) { groups.set('Ngày ' + new Date(cluster[0].mtime).toISOString().slice(0, 10) + (idx++ ? ' (' + idx + ')' : ''), cluster); cluster = []; } };
  rootItems.forEach((it) => { if (cluster.length && it.mtime - last > 8 * 3600e3) flush(); cluster.push(it); last = it.mtime; });
  flush();
  const groupList = [...groups.entries()].map(([key, arr]) => {
    const good = arr.filter((x) => !x.flags.length);
    const cover = (good.length ? good : arr).reduce((m, x) => (x.sharp > m.sharp ? x : m), (good.length ? good : arr)[0]);
    return { key, ids: arr.map((x) => x.id), suggestedCover: cover.id, count: arr.length, dupCount: arr.length - good.length };
  });

  const slim = {};
  items.forEach((it) => { slim[it.id] = { id: it.id, path: it.path, name: it.name, bytes: it.bytes, w: it.w, h: it.h, sharp: it.sharp, flags: it.flags, hash: it.hash }; });
  const result = { folder, scannedAt: new Date().toISOString(), files: slim, groups: groupList, unsupported, failed };
  writeJson(path.join(STATE, 'scan.json'), result);
  progress.phase = 'idle';
  return result;
}

/* ảnh xem nhanh (cache), tạo từ ảnh gốc mà không đụng tới ảnh gốc */
export async function thumbFor(item, size = 420) {
  const dir = path.join(STATE, 'thumbs'); ensure(dir);
  const out = path.join(dir, `${item.id}-${size}.jpg`);
  if (!fs.existsSync(out)) await sharp(item.path, { failOn: 'none' }).rotate().resize(size, size, { fit: 'inside' }).jpeg({ quality: 72 }).toFile(out);
  return out;
}

/* ảnh tổng hợp của một nhóm để gửi cho Claude đề xuất tên */
export async function contactSheet(group, files) {
  const cols = 6, cw = 220, ch = 280;
  const ids = group.ids.slice(0, 36);
  const rows = Math.ceil(ids.length / cols);
  const comps = [];
  for (let i = 0; i < ids.length; i++) {
    const it = files[ids[i]];
    const t = await sharp(it.path, { failOn: 'none' }).rotate().resize(cw - 8, ch - 28, { fit: 'inside' }).jpeg({ quality: 70 }).toBuffer();
    const x = (i % cols) * cw + 4, y = Math.floor(i / cols) * ch + 4;
    comps.push({ input: t, left: x, top: y });
    const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${cw - 8}" height="22"><text x="2" y="16" font-family="Arial" font-size="15" fill="#C5A46D">${i + 1}${it.flags.length ? '  (trùng)' : ''}</text></svg>`);
    comps.push({ input: label, left: x, top: y + ch - 26 });
  }
  const dir = path.join(STATE, 'sheets'); ensure(dir);
  const out = path.join(dir, group.key.replace(/[^a-z0-9]+/gi, '_') + '.jpg');
  await sharp({ create: { width: cols * cw, height: rows * ch, channels: 3, background: '#101010' } }).composite(comps).jpeg({ quality: 75 }).toFile(out);
  return out;
}
