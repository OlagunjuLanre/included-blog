import { getCollection, type CollectionEntry } from 'astro:content';
import { kinds, kindOfCollection, type CollectionName } from './kinds';
import { readingTime } from './format';

export type Post = CollectionEntry<CollectionName>;
export type PostOf<C extends CollectionName> = CollectionEntry<C>;

const newestFirst = (a: Post, b: Post) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf();

/** Published posts of one kind, newest first. Drafts show only in `npm run dev`. */
export async function getPosts<C extends CollectionName>(collection: C): Promise<PostOf<C>[]> {
  const all = (await getCollection(collection, (p: Post) => import.meta.env.DEV || !p.data.draft)) as PostOf<C>[];
  return all.sort(newestFirst);
}

/** Every kind together, newest first: the home page's "Latest posts" and the RSS feed. */
export async function getAllPosts(): Promise<Post[]> {
  const lists = await Promise.all(kinds.map((k) => getPosts(k.collection)));
  return (lists.flat() as Post[]).sort(newestFirst);
}

export function postUrl(post: Post) {
  return `/${kindOfCollection(post.collection).slug}/${post.id}/`;
}

/** Reading time, counting the text kept in front matter fields as well as the body. */
export function postMinutes(post: Post) {
  const d = post.data as Record<string, unknown>;
  const extra = [d.lede, d.opening, d.intro, d.pullQuote, d.takeaway, d.tryInClass, ...((d.inShort as string[]) ?? []), ...((d.learned as string[]) ?? [])]
    .filter((x) => typeof x === 'string')
    .join(' ');
  return readingTime(`${extra} ${post.body ?? ''}`);
}
