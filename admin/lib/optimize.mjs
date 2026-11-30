import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { STATE, ensure, kb } from './util.mjs';

/* Thông số theo yêu cầu: cover 2400px, gallery 2000px, thumbnail 800px, WebP quality 82.
   Giữ tỷ lệ gốc, không crop, không ghi đè ảnh gốc. File tối ưu nằm ở admin/state/staging/ cho tới khi được duyệt. */
export const SPEC = { cover: 2400, gallery: 2000, thumb: 800, quality: 82 };

/* Cắt theo tỷ lệ CHỈ khi dự án được duyệt cắt: project.meta[id].crop = { ratio: 0.8, x: 0.5, y: 0.5 }
   (x, y = vị trí khung cắt, 0 = sát trái/trên, 1 = sát phải/dưới). Không bao giờ cắt khi không có crop. */
function cropBox(w, h, crop) {
  const r = crop.ratio;
  if (w / h > r) { const nw = Math.round(h * r); return { left: Math.round((w - nw) * (crop.x ?? 0.5)), top: 0, width: nw, height: h }; }
  const nh = Math.round(w / r); return { left: 0, top: Math.round((h - nh) * (crop.y ?? 0.5)), width: w, height: nh };
}

export async function buildStaging(project, files) {
  const dir = path.join(STATE, 'staging', project.id);
  fs.rmSync(dir, { recursive: true, force: true });
  ensure(dir);
  const order = [project.cover, ...project.photos.filter((id) => id !== project.cover)];
  const items = [];
  let before = 0, after = 0;
  for (let i = 0; i < order.length; i++) {
    const id = order[i];
    const src = files[id];
    if (!src) throw new Error('Không tìm thấy ảnh ' + id + ' trong kết quả quét');
    const nn = String(i + 1).padStart(2, '0');
    const long = i === 0 ? SPEC.cover : SPEC.gallery;
    const full = path.join(dir, nn + '.webp');
    const meta = (project.meta && project.meta[id]) || {};
    const box = meta.crop ? cropBox(src.w, src.h, meta.crop) : null;
    const base = () => { const p = sharp(src.path, { failOn: 'none' }).rotate(); return box ? p.extract(box) : p; };
    const info = await base()
      .resize({ width: long, height: long, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: SPEC.quality }).toFile(full);
    const th = path.join(dir, nn + '-t.webp');
    await base()
      .resize({ width: SPEC.thumb, height: SPEC.thumb, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: SPEC.quality }).toFile(th);
    items.push({
      id, name: src.name, file: nn + '.webp', thumb: nn + '-t.webp', w: info.width, h: info.height,
      alt: meta.alt || '', caption: meta.caption || '', cropped: !!box, bytesBefore: src.bytes, bytesAfter: info.size,
    });
    before += src.bytes; after += info.size;
  }
  return { dir, items, report: { files: items.length, beforeKB: kb(before), afterKB: kb(after), savedPct: before ? Math.round(100 - (after * 100) / before) : 0 } };
}

/* ảnh chia sẻ 1200x630 từ ảnh bìa: đặt nguyên ảnh (không cắt) giữa nền tối */
export async function ogImage(coverFile, out) {
  const meta = await sharp(coverFile).metadata();
  const h = 630, w = Math.round((meta.width * h) / meta.height);
  const cover = await sharp(coverFile).resize(w, h, { fit: 'fill' }).jpeg({ quality: 85 }).toBuffer();
  ensure(path.dirname(out));
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#101010' } })
    .composite([{ input: cover, left: Math.max(0, Math.round((1200 - w) / 2)), top: 0 }]).jpeg({ quality: 85 }).toFile(out);
}
