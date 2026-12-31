import type { APIRoute } from 'astro';
import { getPosts } from '../../lib/posts';

const escape = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  // Post ids stay unencoded, as readers have already seen them.
  const link = (path: string) => escape(new URL(site!).origin + path);
  const entries = posts.slice(0, 30).map(p => `
  <entry>
    <title>${escape(p.title)}</title>
    <link href="${link(p.url)}"/>
    <id>${link(p.url)}</id>
    <updated>${p.day}T00:00:00Z</updated>
    <summary>${escape(p.description || p.title)}</summary>
  </entry>`);
  return new Response(`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Zijian Zhang · Blog</title>
  <link href="${link('/blog/')}"/>
  <link rel="self" href="${link('/blog/atom.xml')}"/>
  <id>${link('/blog/')}</id>
  <updated>${posts[0].day}T00:00:00Z</updated>
  <author><name>Zijian Zhang</name></author>${entries.join('')}
</feed>
`);
};
