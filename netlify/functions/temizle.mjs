// Hər gün işləyir: 30 gündən köhnə müraciətləri silir.
import { getStore } from '@netlify/blobs';

export default async () => {
  const limit = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  const store = getStore({ name: 'muracietler', consistency: 'strong' });
  const { blobs } = await store.list();
  await Promise.all(blobs.filter((b) => b.key.slice(0, 10) <= limit).map((b) => store.delete(b.key)));
};

export const config = { schedule: '@daily' };
