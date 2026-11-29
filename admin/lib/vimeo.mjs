import path from 'node:path';
import { STATE, readJson, writeJson } from './util.mjs';

/* Token Vimeo chỉ lưu trên máy bạn (admin/state/secrets.json, đã nằm trong .gitignore). Không bao giờ đưa lên website hay GitHub. */
const secrets = path.join(STATE, 'secrets.json');
export const getToken = () => process.env.VIMEO_TOKEN || readJson(secrets, {}).vimeoToken || '';
export const setToken = (t) => writeJson(secrets, { ...readJson(secrets, {}), vimeoToken: String(t || '').trim() });

export function parseVimeoUrl(u) {
  const m = String(u || '').match(/vimeo\.com\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/|[^/]+\/)?(\d+)(?:\/([0-9a-f]+))?/i);
  return m ? { id: m[1], hash: m[2] || '' } : null;
}

const orient = (w, h) => (!w || !h ? 'landscape' : w === h ? 'square' : w < h ? 'portrait' : 'landscape');

/* oEmbed: chạy được với từng link video công khai/unlisted (cần link đầy đủ có mã nếu là unlisted). Không cần token. */
export async function oembed(url) {
  const p = parseVimeoUrl(url);
  if (!p) throw new Error('Link không phải link video Vimeo (dạng vimeo.com/123456789).');
  const r = await fetch('https://vimeo.com/api/oembed.json?width=1280&url=' + encodeURIComponent(url));
  if (!r.ok) throw new Error(`Vimeo trả lỗi ${r.status}: video riêng tư, không cho nhúng, hoặc thiếu mã unlisted trong link.`);
  const j = await r.json();
  return {
    vimeoId: String(j.video_id || p.id), title: j.title || '', description: j.description || '', duration: j.duration || 0,
    thumbUrl: j.thumbnail_url || '', orientation: orient(j.width, j.height), url: url.split('?')[0], embeddable: true, source: 'oembed',
  };
}

/* API chính thức: liệt kê toàn bộ video của kênh. Cần Personal Access Token (miễn phí, scope "public" và "private"). */
export async function syncChannel(token, user = 'doveson') {
  if (!token) throw new Error('Chưa có Vimeo token. Xem hướng dẫn trong HUONG-DAN-ADMIN.md (mục Vimeo).');
  const fields = 'uri,name,description,link,duration,width,height,pictures.sizes,privacy.view,privacy.embed';
  const out = [];
  let next = `/users/${encodeURIComponent(user)}/videos?per_page=50&sort=date&direction=desc&fields=${fields}`;
  while (next) {
    const r = await fetch('https://api.vimeo.com' + next, { headers: { Authorization: 'bearer ' + token, Accept: 'application/vnd.vimeo.*+json;version=3.4' } });
    if (r.status === 401 || r.status === 403) throw new Error('Vimeo từ chối token (' + r.status + '). Kiểm tra token và scope.');
    if (!r.ok) throw new Error('Vimeo API lỗi ' + r.status);
    const j = await r.json();
    for (const v of j.data || []) {
      const sizes = (v.pictures && v.pictures.sizes) || [];
      const pic = sizes.find((s) => s.width >= 1280) || sizes[sizes.length - 1];
      const embed = v.privacy && v.privacy.embed;
      out.push({
        vimeoId: String(v.uri || '').split('/').pop(), title: v.name || '', description: v.description || '', duration: v.duration || 0,
        thumbUrl: pic ? pic.link : '', orientation: orient(v.width, v.height), url: v.link,
        embeddable: embed === 'public', embedNote: embed === 'public' ? '' : 'Quyền nhúng: ' + (embed || 'không rõ'), view: v.privacy && v.privacy.view, source: 'api',
      });
    }
    next = j.paging && j.paging.next;
  }
  return out;
}
