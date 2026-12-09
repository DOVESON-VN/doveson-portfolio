import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { ROOT, STATE, ensure, loadData, readJson, writeJson, writeDataArray, slug } from './util.mjs';
import { ogImage } from './optimize.mjs';

const git = (args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const logPath = path.join(STATE, 'publishLog.json');

function backup(label) {
  const dir = path.join(STATE, 'backups', new Date().toISOString().replace(/[:.]/g, '-') + '_' + label);
  ensure(dir);
  for (const f of fs.readdirSync(path.join(ROOT, 'data'))) fs.copyFileSync(path.join(ROOT, 'data', f), path.join(dir, f));
  return dir;
}

function runBuild() {
  return execFileSync(process.execPath, [path.join(ROOT, 'tools', 'build.mjs')], { cwd: ROOT, encoding: 'utf8' });
}

function commitAndPush(paths, message) {
  const out = { committed: false, pushed: false, sha: '', note: '' };
  git(['add', '--', ...paths]);
  if (!git(['status', '--porcelain', '--', ...paths])) { out.note = 'Không có thay đổi để commit'; return out; }
  git(['commit', '-q', '-m', message]);
  out.committed = true;
  out.sha = git(['rev-parse', 'HEAD']);
  if (process.env.DOVESON_NO_PUSH) { out.note = 'Đã commit trên máy (chế độ thử, không push).'; return out; }
  try { git(['push', 'origin', 'HEAD']); out.pushed = true; }
  catch (e) { out.note = 'Đã commit trên máy nhưng CHƯA push được: ' + String(e.stderr || e.message).split('\n')[0]; }
  return out;
}

const addLog = (e) => { const l = readJson(logPath, []); l.push(e); writeJson(logPath, l); };

export function conflicts(project) {
  const D = loadData();
  const pub = D.projects || [];
  const dup = pub.find((p) => p.id === project.id || slug(p.title) === slug(project.title));
  return dup ? `Đã có project "${dup.title}" (${dup.id}). Không tạo trùng.` : '';
}

export async function publishProject(project, staged) {
  const bad = conflicts(project);
  if (bad) throw new Error(bad);
  const target = path.join(ROOT, 'assets', 'photo', project.id);
  if (fs.existsSync(target)) throw new Error('Thư mục assets/photo/' + project.id + ' đã tồn tại, không ghi đè.');
  const bk = backup('truoc-khi-dang-' + project.id);

  const base = 'assets/photo/' + project.id + '/';
  ensure(target);
  for (const it of staged.items) {
    fs.copyFileSync(path.join(staged.dir, it.file), path.join(target, it.file));
    fs.copyFileSync(path.join(staged.dir, it.thumb), path.join(target, it.thumb));
  }
  const [cover, ...rest] = staged.items;
  const entry = {
    id: project.id, title: project.title, client: project.client || '', category: project.category || '',
    year: project.year || '', location: project.location || '', description: project.description || '',
    featured: !!project.featured, status: 'published',
    ...(project.design ? { design: project.design } : {}), ...(project.tile === false ? { tile: false } : {}),
    cover: base + cover.file, thumb: base + cover.thumb, w: cover.w, h: cover.h,
    gallery: rest.map((it) => ({ src: base + it.file, thumb: base + it.thumb, w: it.w, h: it.h, alt: it.alt || project.title, ...(it.caption ? { caption: it.caption } : {}) })),
  };
  const D = loadData();
  writeDataArray('projects.js', 'projects', [...(D.projects || []), entry]);
  await ogImage(path.join(target, cover.file), path.join(ROOT, 'assets', 'og', project.id + '.jpg'));
  runBuild();
  const g = commitAndPush(['assets/photo/' + project.id, 'assets/og/' + project.id + '.jpg', 'data/projects.js', 'p', 'sitemap.xml', 'robots.txt'], 'Add project: ' + project.title);
  addLog({ ts: new Date().toISOString(), kind: 'project', id: project.id, title: project.title, files: staged.items.length * 2 + 2, backup: bk, ...g });
  return { entry, backup: bk, git: g, added: staged.items.length * 2 + 2 };
}

/* ---------- video ---------- */
export async function publishVideo(v) {
  const D = loadData();
  const list = D.videos || [];
  const dup = list.find((x) => (v.vimeoId && x.vimeoId === v.vimeoId) || x.url === v.url);
  if (dup) throw new Error('Video đã có trên website: ' + dup.title);
  const bk = backup('truoc-khi-dang-video');
  let thumb = '';
  if (v.thumbUrl) {
    const r = await fetch(v.thumbUrl);
    if (!r.ok) throw new Error('Không tải được thumbnail (' + r.status + ')');
    ensure(path.join(ROOT, 'assets', 'video'));
    const name = 'assets/video/' + (v.vimeoId || slug(v.title)) + '.webp';
    await sharp(Buffer.from(await r.arrayBuffer())).resize({ width: 1280, height: 1280, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(ROOT, name));
    thumb = name;
  }
  const entry = {
    title: v.title, category: v.category || '', url: v.url, thumb, orientation: v.orientation || 'landscape',
    ...(v.duration ? { duration: v.duration } : {}), ...(v.vimeoId ? { vimeoId: v.vimeoId } : {}),
    ...(v.project ? { project: v.project } : {}), status: 'published',
  };
  writeDataArray('video.js', 'videos', [...list, entry]);
  const g = commitAndPush(['assets/video', 'data/video.js'], 'Add video: ' + v.title);
  addLog({ ts: new Date().toISOString(), kind: 'video', id: v.vimeoId || v.url, title: v.title, backup: bk, ...g });
  return { entry, backup: bk, git: g };
}

/* ---------- rollback: hoàn tác lần đăng gần nhất bằng git revert (không xóa lịch sử) ---------- */
export function rollbackLast() {
  const log = readJson(logPath, []).filter((e) => e.committed && !e.rolledBack);
  const last = log[log.length - 1];
  if (!last) throw new Error('Không có lần đăng nào để hoàn tác.');
  git(['revert', '--no-edit', last.sha]);
  let pushed = false;
  if (!process.env.DOVESON_NO_PUSH) { try { git(['push', 'origin', 'HEAD']); pushed = true; } catch { /* báo bên dưới */ } }
  const all = readJson(logPath, []);
  const hit = all.find((e) => e.sha === last.sha); hit.rolledBack = true; writeJson(logPath, all);
  return { reverted: last.title, sha: last.sha, pushed };
}

export const history = () => readJson(logPath, []);
