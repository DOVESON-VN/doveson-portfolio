#!/usr/bin/env node
/* DOVESON local admin. Chỉ chạy trên máy của bạn (127.0.0.1), cần token ngẫu nhiên mỗi lần mở. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { ROOT, STATE, ensure, loadData, readJson, writeJson, slug } from './lib/util.mjs';
import { scanFolder, progress, thumbFor, contactSheet } from './lib/scan.mjs';
import { buildStaging } from './lib/optimize.mjs';
import { publishProject, publishVideo, rollbackLast, history, conflicts } from './lib/publish.mjs';
import * as vimeo from './lib/vimeo.mjs';

const PORT = +process.env.PORT || 4173;
const TOKEN = process.env.ADMIN_TOKEN || crypto.randomBytes(12).toString('hex');
const UI = path.join(path.dirname(fileURLToPath(import.meta.url)), 'ui');
const draftsPath = path.join(STATE, 'drafts.json');
const scanPath = path.join(STATE, 'scan.json');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };

const drafts = () => readJson(draftsPath, { projects: [], videos: [] });
const saveDrafts = (d) => writeJson(draftsPath, d);
const scan = () => readJson(scanPath, null);
const send = (res, code, body, type = 'application/json') => { res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
const body = (req) => new Promise((ok, no) => { let b = ''; req.on('data', (c) => { b += c; if (b.length > 5e6) no(new Error('Quá lớn')); }); req.on('end', () => { try { ok(b ? JSON.parse(b) : {}); } catch (e) { no(e); } }); });

const needs = (p) => {
  const n = [];
  if (!p.title || /needs review/i.test(p.title)) n.push('title');
  if (!p.description) n.push('description');
  if (!p.category) n.push('category');
  return n;
};
const stageSig = (p) => JSON.stringify([p.title, p.cover, p.photos, p.meta || {}]);

function previewEntry(p, items) {
  const base = 'assets/photo/' + p.id + '/';
  const [c, ...rest] = items;
  return { id: p.id, title: p.title, client: p.client || '', category: p.category || '', year: p.year || '', location: p.location || '', description: p.description || '', status: 'published', cover: base + c.file, thumb: base + c.thumb, w: c.w, h: c.h,
    gallery: rest.map((it) => ({ src: base + it.file, thumb: base + it.thumb, w: it.w, h: it.h, alt: it.alt || p.title, ...(it.caption ? { caption: it.caption } : {}) })) };
}
function previewProjectsJs() {
  const src = fs.readFileSync(path.join(ROOT, 'data', 'projects.js'), 'utf8');
  const i = src.indexOf('DOVESON.projects = ');
  const pub = loadData().projects || [];
  const extra = drafts().projects.map((p) => { const s = readJson(path.join(STATE, 'staging', p.id, 'staged.json'), null); return s ? previewEntry(p, s.items) : null; }).filter(Boolean);
  return src.slice(0, i) + 'DOVESON.projects = ' + JSON.stringify([...pub, ...extra]) + ';\n';
}

async function api(req, res, url) {
  const [, , a, b] = url.pathname.split('/');
  const route = a + (b ? '/' + b : '');
  if (req.method === 'GET') {
    if (route === 'state') {
      const D = loadData(); const s = scan(); const d = drafts();
      const files = s ? Object.fromEntries(Object.entries(s.files).map(([k, v]) => [k, { id: v.id, name: v.name, w: v.w, h: v.h, bytes: v.bytes, sharp: v.sharp, flags: v.flags }])) : {};
      d.projects.forEach((p) => { p.needsReview = needs(p); });
      const published = (D.projects || []);
      const photoCount = published.reduce((n, p) => n + 1 + (p.gallery || []).length, 0) + (D.photos || []).length;
      return send(res, 200, { scan: s && { folder: s.folder, scannedAt: s.scannedAt, groups: s.groups, unsupported: s.unsupported, failed: s.failed }, files, drafts: d,
        published: published.map((p) => ({ id: p.id, title: p.title, category: p.category, count: 1 + (p.gallery || []).length, status: p.status || 'published' })), videosPublished: D.videos || [],
        counts: { projects: published.length, photos: photoCount, videos: (D.videos || []).length, draft: d.projects.filter((p) => p.status === 'draft').length, pending: d.projects.filter((p) => p.status === 'pending').length, published: published.length, review: d.projects.filter((p) => needs(p).length).length },
        history: history().slice(-10).reverse(), hasVimeoToken: !!vimeo.getToken(), categories: { photo: D.photoCategories || [], video: D.videoCategories || [] } });
    }
    if (route === 'progress') return send(res, 200, progress);
    if (route === 'thumb') { const s = scan(); const it = s && s.files[url.searchParams.get('id')]; if (!it) return send(res, 404, { error: 'not found' }); const f = await thumbFor(it, +url.searchParams.get('size') || 420); return send(res, 200, fs.readFileSync(f), 'image/jpeg'); }
    if (route === 'sheet') { const s = scan(); const g = s && s.groups.find((x) => x.key === url.searchParams.get('key')); if (!g) return send(res, 404, { error: 'not found' }); const f = await contactSheet(g, s.files); return send(res, 200, fs.readFileSync(f), 'image/jpeg'); }
    return send(res, 404, { error: 'unknown' });
  }
  const j = await body(req);
  if (route === 'scan') { const r = await scanFolder(String(j.folder || '').trim()); return send(res, 200, { files: Object.keys(r.files).length, groups: r.groups.length }); }
  if (route === 'project/propose') {
    const s = scan(); const g = s && s.groups.find((x) => x.key === j.key);
    if (!g) return send(res, 400, { error: 'Chưa quét hoặc không thấy nhóm.' });
    const d = drafts();
    const ids = g.ids.filter((id) => !s.files[id].flags.length);
    if (!ids.length) return send(res, 400, { error: 'Nhóm này chỉ có ảnh trùng, không đề xuất project.' });
    if (d.projects.some((p) => p.groupKey === g.key)) return send(res, 400, { error: 'Đã có bản nháp cho nhóm này.' });
    const p = { id: 'draft-' + slug(g.key) + '-' + Date.now().toString(36).slice(-4), title: '', description: '', category: '', client: '', year: '', location: '', featured: false, status: 'draft', cover: ids.includes(g.suggestedCover) ? g.suggestedCover : ids[0], photos: ids, meta: {}, groupKey: g.key, createdAt: new Date().toISOString() };
    d.projects.push(p); saveDrafts(d); return send(res, 200, p);
  }
  if (route === 'project/save') {
    const d = drafts(); const p = j.project; const i = d.projects.findIndex((x) => x.id === p.id);
    if (i < 0) return send(res, 404, { error: 'Không thấy bản nháp.' });
    const old = d.projects[i];
    const next = { ...old, ...p, status: ['draft', 'pending'].includes(p.status) ? p.status : old.status };
    if (stageSig(old) !== stageSig(next)) { next.stagedOk = false; if (next.status === 'pending') next.status = 'draft'; }
    d.projects[i] = next; saveDrafts(d); return send(res, 200, next);
  }
  if (route === 'project/rename-id') { /* đổi id nháp thành id đẹp trước khi đăng */
    const d = drafts(); const p = d.projects.find((x) => x.id === j.id); const nid = slug(j.newId || p.title);
    if (!p || !nid) return send(res, 400, { error: 'id không hợp lệ' });
    if (d.projects.some((x) => x.id === nid)) return send(res, 400, { error: 'id đã tồn tại' });
    fs.rmSync(path.join(STATE, 'staging', p.id), { recursive: true, force: true }); p.id = nid; p.stagedOk = false; saveDrafts(d); return send(res, 200, p);
  }
  if (route === 'project/delete') { const d = drafts(); d.projects = d.projects.filter((x) => x.id !== j.id); saveDrafts(d); fs.rmSync(path.join(STATE, 'staging', j.id), { recursive: true, force: true }); return send(res, 200, { ok: true }); }
  if (route === 'project/preview') {
    const d = drafts(); const p = d.projects.find((x) => x.id === j.id); const s = scan();
    if (!p || !s) return send(res, 400, { error: 'Thiếu bản nháp hoặc dữ liệu quét.' });
    if (!p.title || !p.photos.length || !p.cover) return send(res, 400, { error: 'Cần có tên project, ít nhất 1 ảnh và ảnh bìa.' });
    if (p.id.startsWith('draft-')) { /* địa chỉ trang project lấy từ tên project */
      const nid = slug(p.title);
      if (!nid) return send(res, 400, { error: 'Tên project không tạo được địa chỉ hợp lệ.' });
      if (d.projects.some((x) => x !== p && x.id === nid) || (loadData().projects || []).some((x) => x.id === nid)) return send(res, 400, { error: 'Đã có project dùng địa chỉ "' + nid + '". Đổi tên project.' });
      fs.rmSync(path.join(STATE, 'staging', p.id), { recursive: true, force: true });
      p.id = nid;
    }
    const st = await buildStaging(p, s.files);
    writeJson(path.join(st.dir, 'staged.json'), { sig: stageSig(p), items: st.items, report: st.report });
    p.stagedOk = true; p.report = st.report; saveDrafts(d);
    return send(res, 200, { report: st.report, items: st.items, url: '/preview/#project/' + p.id });
  }
  if (route === 'project/publish') {
    const d = drafts(); const p = d.projects.find((x) => x.id === j.id);
    if (!p) return send(res, 404, { error: 'Không thấy bản nháp.' });
    if (j.confirm !== true) return send(res, 400, { error: 'Cần xác nhận duyệt (confirm).' });
    if (p.status !== 'pending') return send(res, 400, { error: 'Phải chuyển sang "Chờ duyệt" trước.' });
    const st = readJson(path.join(STATE, 'staging', p.id, 'staged.json'), null);
    if (!st || st.sig !== stageSig(p)) return send(res, 400, { error: 'Bản xem trước đã cũ. Bấm "Tạo xem trước" lại rồi duyệt.' });
    const bad = conflicts(p); if (bad) return send(res, 400, { error: bad });
    const r = await publishProject(p, { dir: path.join(STATE, 'staging', p.id), items: st.items });
    d.projects = d.projects.filter((x) => x.id !== p.id); saveDrafts(d);
    return send(res, 200, r);
  }
  if (route === 'rollback') return send(res, 200, rollbackLast());
  if (route === 'vimeo/token') { vimeo.setToken(j.token); return send(res, 200, { ok: true }); }
  if (route === 'vimeo/oembed') { const v = await vimeo.oembed(String(j.url || '').trim()); return send(res, 200, v); }
  if (route === 'vimeo/sync') { const list = await vimeo.syncChannel(vimeo.getToken(), j.user || 'doveson'); return send(res, 200, list); }
  if (route === 'video/publish') {
    if (j.confirm !== true) return send(res, 400, { error: 'Cần xác nhận duyệt (confirm).' });
    const v = j.video; if (!v || !v.title || !v.url) return send(res, 400, { error: 'Thiếu tên hoặc link video.' });
    return send(res, 200, await publishVideo(v));
  }
  return send(res, 404, { error: 'unknown' });
}

function serveFile(res, file) {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return false;
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
  return true;
}

http.createServer(async (req, res) => {
  try {
    const host = (req.headers.host || '').replace(/:\d+$/, '');
    if (host !== 'localhost' && host !== '127.0.0.1') return send(res, 403, 'Forbidden', 'text/plain');
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      const t = req.headers['x-token'] || url.searchParams.get('t');
      if (t !== TOKEN) return send(res, 401, { error: 'Sai token. Mở lại admin bằng link in ra trong Terminal.' });
      return await api(req, res, url);
    }
    if (url.pathname === '/' || url.pathname === '/admin') return send(res, 200, fs.readFileSync(path.join(UI, 'index.html')), 'text/html; charset=utf-8');
    if (url.pathname.startsWith('/preview/')) {
      let rel = decodeURIComponent(url.pathname.slice('/preview/'.length)) || 'index.html';
      if (rel.endsWith('/')) rel += 'index.html';
      if (rel.includes('..')) return send(res, 400, 'bad', 'text/plain');
      if (rel === 'data/projects.js') return send(res, 200, previewProjectsJs(), MIME['.js']);
      if (rel === 'sw.js') return send(res, 200, 'self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(self.registration.unregister()));', MIME['.js']);
      if (serveFile(res, path.join(ROOT, rel))) return;
      const m = rel.match(/^assets\/photo\/([^/]+)\/(.+)$/);
      if (m && serveFile(res, path.join(STATE, 'staging', m[1], m[2]))) return;
      return send(res, 404, 'not found', 'text/plain');
    }
    send(res, 404, 'not found', 'text/plain');
  } catch (e) { send(res, 500, { error: String(e.message || e) }); }
}).listen(PORT, '127.0.0.1', () => {
  const link = `http://localhost:${PORT}/?t=${TOKEN}`;
  console.log('\nDOVESON admin đang chạy.\nMở link này trên trình duyệt:\n\n  ' + link + '\n\nNhấn Ctrl+C để tắt.\n');
  if (process.env.OPEN_BROWSER) import('node:child_process').then((c) => c.execFile(process.platform === 'darwin' ? 'open' : 'xdg-open', [link]));
});
