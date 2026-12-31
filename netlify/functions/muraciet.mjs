// Şifrəli müraciəti saxlayır. Mətni aça bilmir; IP ünvanını saxlamır və loga yazmır.
import { getStore } from '@netlify/blobs';

const B64 = /^[A-Za-z0-9+/]+={0,2}$/;
const field = (v, min, max) => typeof v === 'string' && v.length >= min && v.length <= max && B64.test(v);

// 64 KB-lıq bərabər ölçü; 21868 köhnə səhifəsi açıq qalanlar üçündür.
const CT = [87404, 21868];

export default async (req) => {
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  let m;
  try {
    const raw = await req.text();
    if (raw.length > 90000) return new Response(null, { status: 413 });
    m = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!m || m.v !== 1 || !field(m.epk, 88, 88) || !field(m.iv, 16, 16) || !CT.includes(m.ct?.length) || !field(m.ct, 0, 90000)) {
    return new Response(null, { status: 400 });
  }
  // Yalnız gün saxlanılır, dəqiq saat yox.
  const id = `${new Date().toISOString().slice(0, 10)}_${crypto.randomUUID()}`;
  await getStore({ name: 'muracietler', consistency: 'strong' })
    .setJSON(id, { v: 1, epk: m.epk, iv: m.iv, ct: m.ct });
  return Response.json({ ok: true }, { status: 201 });
};

export const config = {
  path: '/api/muraciet',
  rateLimit: { windowSize: 60, windowLimit: 5, aggregateBy: ['ip', 'domain'] },
};
