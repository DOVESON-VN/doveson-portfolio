import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const ROOT = process.env.DOVESON_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const STATE = process.env.DOVESON_STATE || path.join(ROOT, 'admin', 'state');
export const ensure = (d) => fs.mkdirSync(d, { recursive: true });
ensure(STATE);

export function readJson(p, dflt) {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return dflt; }
}
export function writeJson(p, obj) {
  ensure(path.dirname(p));
  const tmp = p + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2));
  fs.renameSync(tmp, p);
}

/* nạp data/*.js của website (không chạy trình duyệt) */
export function loadData() {
  const sb = {};
  sb.window = sb;
  for (const f of ['profile', 'photo', 'video', 'projects', 'clients', 'design']) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data', f + '.js'), 'utf8'), sb, { filename: f + '.js' });
  }
  return sb.DOVESON;
}

export const slug = (s) =>
  String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

export function sha256(file) {
  return new Promise((resolve, reject) => {
    const h = crypto.createHash('sha256');
    fs.createReadStream(file).on('data', (d) => h.update(d)).on('end', () => resolve(h.digest('hex'))).on('error', reject);
  });
}

export const kb = (n) => Math.round(n / 1024);

/* ghi lại một mảng dữ liệu vào data/<file>.js, giữ nguyên phần chú thích ở đầu file */
export function writeDataArray(file, varName, arr) {
  const p = path.join(ROOT, 'data', file);
  const src = fs.readFileSync(p, 'utf8');
  const marker = `DOVESON.${varName} = `;
  const i = src.indexOf(marker);
  if (i < 0) throw new Error(`Không tìm thấy "${marker}" trong ${file}`);
  const body = JSON.stringify(arr, null, 2);
  fs.writeFileSync(p, src.slice(0, i) + marker + body + ';\n');
}
