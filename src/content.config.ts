import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { sanitizeNewsHtml } from './lib/sanitize-news-html';

const newsResponse = z.object({
  totalCount: z.number().int().nonnegative(),
  contents: z.array(
    z.object({
      id: z.string().min(1),
      title: z.string(),
      body: z.string(),
      description: z.string().nullable().optional(),
      date: z.string().nullable().optional(),
      publishedAt: z.string().nullable().optional(),
      createdAt: z.string(),
    }),
  ),
});

const tokyoDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' });

function newsDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : tokyoDate.format(new Date(value));
}

export const collections = {
  news: defineCollection({
    loader: {
      name: 'microcms-news',
      async load({ store, logger, parseData }) {
        const domain = import.meta.env.MICROCMS_SERVICE_DOMAIN?.trim();
        const apiKey = import.meta.env.MICROCMS_API_KEY?.trim();
        if (!domain && !apiKey) {
          logger.warn('microCMS が未設定のため、新着情報は 0 件です。');
          store.clear();
          return;
        }
        if (!domain || !apiKey) {
          throw new Error('MICROCMS_SERVICE_DOMAIN と MICROCMS_API_KEY は両方設定してください。');
        }

        store.clear();
        const url = new URL(`https://${domain}.microcms.io/api/v1/news`);
        url.searchParams.set('limit', '100');
        let offset = 0;
        while (true) {
          url.searchParams.set('offset', String(offset));
          const response = await fetch(url, { headers: { 'X-MICROCMS-API-KEY': apiKey } });
          if (!response.ok) {
            throw new Error(
              `microCMS の新着情報を取得できませんでした（HTTP ${response.status}）。`,
            );
          }

          const { contents, totalCount } = newsResponse.parse(await response.json());
          for (const { id, title, body, description, date, publishedAt, createdAt } of contents) {
            const data = await parseData({
              id,
              data: {
                title,
                body: sanitizeNewsHtml(body),
                description: description?.trim() || undefined,
                date: newsDate(date || publishedAt || createdAt),
              },
            });
            store.set({ id, data });
          }

          offset += contents.length;
          if (offset >= totalCount) break;
          if (!contents.length) {
            throw new Error(
              `microCMS の新着情報が途中で途切れました（${offset}/${totalCount} 件）。`,
            );
          }
        }
      },
    },
    schema: z.object({
      title: z.string().trim().min(1),
      date: z.iso.date(),
      description: z.string().trim().min(1).optional(),
      body: z.string().trim().min(1),
    }),
  }),
};
