// Şifrəli müraciətləri komandaya verir və silir. HARBOR_QUTU_TOKEN tələb olunur.
import { getStore } from '@netlify/blobs';
import { createHash, timingSafeEqual } from 'node:crypto';

const ID = /^\d{4}-\d{2}-\d{2}_[0-9a-f-]{36}$/;
const sha = (s) => createHash('sha256').update(s).digest();

function allowed(req) {
  const expected = process.env.HARBOR_QUTU_TOKEN;
  if (!expected || expected.length < 32) return false;
  const given = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
  return timingSafeEqual(sha(given), sha(expected));
}

export default async (req) => {
  if (!allowed(req)) return new Response(null, { status: 401 });
  const store = getStore({ name: 'muracietler', consistency: 'strong' });

  if (req.method === 'GET') {
    const { blobs } = await store.list();
    const items = await Promise.all(blobs.map(async ({ key }) => {
      const data = await store.get(key, { type: 'json' });
      return data && { id: key, ...data };
    }));
    return Response.json(items.filter(Boolean), { headers: { 'Cache-Control': 'no-store' } });
  }
  if (req.method === 'DELETE') {
    const id = new URL(req.url).searchParams.get('id') || '';
    if (!ID.test(id)) return new Response(null, { status: 400 });
    await store.delete(id);
    return new Response(null, { status: 204 });
  }
  return new Response(null, { status: 405 });
};

export const config = {
  path: '/api/qutu',
  rateLimit: { windowSize: 60, windowLimit: 60, aggregateBy: ['ip', 'domain'] },
};
