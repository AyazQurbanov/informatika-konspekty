import type { APIRoute } from 'astro';
import { getAllTopics, stripHtmlServer } from '../lib/topics';
import { withBase } from '../lib/url';

export const GET: APIRoute = async () => {
  const topics = await getAllTopics();

  const index = topics.map((t) => ({
    id: t.id,
    title: t.title,
    category: t.category,
    url: withBase(`topics/${encodeURIComponent(t.id)}/`),
    text: [
      t.title,
      t.category,
      t.summary,
      stripHtmlServer(t.definitionHtml || ''),
      ...(t.tags || []),
      ...(t.sections || []).map((s) => `${s.title} ${stripHtmlServer(s.html)}`),
    ]
      .filter(Boolean)
      .join(' — '),
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
