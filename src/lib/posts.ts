import { getCollection, type CollectionEntry } from 'astro:content';

export const langs = { en: 'English', zh: '中文' } as const;
export type Lang = keyof typeof langs;

const toPost = (entry: CollectionEntry<'blog'>) => {
  const [lang, slug] = entry.id.split('/') as [Lang, string];
  return { entry, lang, slug, url: `/blog/${slug}/`, day: entry.data.date.toISOString().slice(0, 10), ...entry.data };
};
export type Post = ReturnType<typeof toPost>;

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).map(toPost);
  const key = (p: Post) => p.day + p.title;
  return posts.sort((a, b) => (key(a) < key(b) ? 1 : -1));
}
